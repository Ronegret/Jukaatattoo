// Trae las últimas publicaciones de @jukaatattoo y las guarda en el propio sitio.
// Fuente: BEHOLD_FEED_URL (Behold.so, gratis, 6 posts) o IG_TOKEN (API oficial de Meta).
// Si algo falla, sale con error sin tocar nada: la web sigue con la última versión buena.
import { writeFile, readFile, access, mkdir } from 'node:fs/promises';

const OUT = 'data/instagram.json', IMG = 'img/ig';
const clean = (t = '') => t.replace(/#[\p{L}\d_]+/gu, '').replace(/\s+/g, ' ').trim();

async function fromBehold(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(`Behold ${r.status}`);
  const j = await r.json();
  return (j.posts || []).map((p) => {
    const s = p.sizes?.large || p.sizes?.medium || {};
    return { id: p.id, url: s.mediaUrl || p.mediaUrl, width: s.width, height: s.height, caption: clean(p.prunedCaption || p.caption), alt: p.altText, permalink: p.permalink, type: p.mediaType, date: p.timestamp };
  });
}

async function fromMeta(token) {
  const f = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url}';
  const r = await fetch(`https://graph.instagram.com/me/media?fields=${f}&limit=12&access_token=${token}`);
  if (!r.ok) throw new Error(`Meta ${r.status}`);
  return (await r.json()).data.map((p) => ({
    id: p.id, url: p.media_type === 'VIDEO' ? p.thumbnail_url : (p.children?.data?.[0]?.media_url || p.media_url),
    caption: clean(p.caption), permalink: p.permalink, type: p.media_type, date: p.timestamp,
  }));
}

const raw = process.env.BEHOLD_FEED_URL ? await fromBehold(process.env.BEHOLD_FEED_URL)
  : process.env.IG_TOKEN ? await fromMeta(process.env.IG_TOKEN)
  : (console.log('Sin BEHOLD_FEED_URL ni IG_TOKEN: no hay nada que hacer.'), process.exit(0));
const hide = (await readFile('data/instagram-ocultar.txt', 'utf8').catch(() => '')).split('\n').map((l) => l.trim()).filter((l) => l.startsWith('http'));
const posts = raw.filter((p) => p.url && p.permalink && !hide.some((h) => p.permalink.startsWith(h)));
if (!posts.length) throw new Error('El feed vino vacío: no toco nada.');

await mkdir(IMG, { recursive: true }); await mkdir('data', { recursive: true });
for (const p of posts) {
  const ext = /\.webp(\?|$)/.test(p.url) ? 'webp' : 'jpg', file = `${IMG}/${p.id}.${ext}`;
  try { await access(file); } catch {
    const r = await fetch(p.url); if (!r.ok) throw new Error(`Foto ${p.id}: ${r.status}`);
    await writeFile(file, Buffer.from(await r.arrayBuffer()));
  }
  p.src = '/' + file; delete p.url;
  p.alt ||= p.caption ? `Tatuaje de Jukaa: ${p.caption.slice(0, 90)}` : 'Tatuaje a color de Jukaa';
}
const next = { profile: 'https://www.instagram.com/jukaatattoo/', posts };
const prev = await readFile(OUT, 'utf8').catch(() => '{}');
if (JSON.stringify(JSON.parse(prev).posts) === JSON.stringify(posts)) { console.log('Sin cambios.'); process.exit(0); }
await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), ...next }, null, 1) + '\n');
console.log(`Guardadas ${posts.length} publicaciones.`);
