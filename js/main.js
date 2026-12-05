// Jukaa Tattoo · sin librerías.
// WhatsApp sacado de la web vieja (wa.me/56930851709): confirmar con Jukaa antes de publicar.
const WHATSAPP = "56930851709";
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = id => document.getElementById(id);

/* ---------- Galería: filtros + aviso aparte para lectores de pantalla ---------- */
const botones = document.querySelectorAll(".filtros button");
const obras = document.querySelectorAll(".galeria > li");
// En el móvil, la galería empieza con 8 obras (CSS) para que el cotizador no quede al final de todo
const galeria = document.querySelector(".galeria"), verTodas = $("ver-todas");
const abrirGaleria = () => galeria.classList.remove("galeria--corta");
if (galeria && verTodas) {
  galeria.classList.add("galeria--corta");
  verTodas.addEventListener("click", () => {
    abrirGaleria();
    galeria.querySelector("li:nth-child(9) .obra__marco")?.focus({ preventScroll: true });
  });
}
botones.forEach(b => b.addEventListener("click", () => {
  abrirGaleria();
  botones.forEach(x => x.setAttribute("aria-pressed", x === b));
  let n = 0;
  obras.forEach(o => {
    const ver = b.dataset.f === "todo" || o.dataset.s === b.dataset.f || o.dataset.s === "siempre";
    o.hidden = !ver;
    if (ver && o.dataset.s !== "siempre") n++;
  });
  $("estado-galeria").textContent = b.dataset.f === "todo"
    ? `Mostrando las ${n} obras`
    : `Mostrando ${n} ${n === 1 ? "obra" : "obras"} de ${b.textContent}`;
}));

/* ---------- Visor: <dialog> nativo (Escape y foco los da el navegador) ---------- */
const visor = $("visor"), visorImg = $("visor-img");
let abridor = null, haciaCotizar = false;

document.querySelectorAll(".obra__marco").forEach(btn => btn.addEventListener("click", () => {
  const img = btn.querySelector("img"), d = btn.dataset;
  abridor = btn;
  visorImg.srcset = img.srcset;
  visorImg.sizes = "(max-width:720px) 94vw, 560px";
  visorImg.src = img.src;
  visorImg.width = img.width; visorImg.height = img.height;
  visorImg.alt = img.alt;
  $("visor-num").textContent = "Nº " + d.n;
  $("visor-titulo").textContent = d.pj;
  $("visor-pj").textContent = d.pj;
  $("visor-serie").textContent = d.serie;
  $("visor-zona").textContent = d.zona;
  visor.showModal();
  $("visor-cerrar").focus();
}));
$("visor-cerrar").addEventListener("click", () => visor.close());
// Clic en el fondo oscuro también cierra
visor.addEventListener("click", e => { if (e.target === visor) visor.close(); });
visor.addEventListener("close", () => {
  if (haciaCotizar) { haciaCotizar = false; return; }
  abridor?.focus();
});

/* ---------- Cotizador ---------- */
const form = $("cotizador");
const tam = $("tam"), tamOut = $("tam-out"), vista = $("vista");

$("visor-cta").addEventListener("click", () => {
  const d = abridor.dataset;
  $("personaje").value = `${d.pj} (${d.serie}), como el Nº ${d.n} de tus obras`;
  const zona = form.querySelector(`input[name="zona"][value="${d.zona}"]`);
  if (zona) zona.checked = true;
  pintar();
  haciaCotizar = true;
  visor.close();
  $("cotizar").scrollIntoView({ behavior: quieto ? "auto" : "smooth" });
  $("personaje").focus({ preventScroll: true });
});

function datos() {
  const fd = new FormData(form);
  return {
    personaje: (fd.get("personaje") || "").trim(), zona: fd.get("zona"), tam: fd.get("tam"),
    color: fd.get("color"), dias: fd.getAll("dias"), mayor: $("mayor").checked
  };
}
function mensaje(d) {
  return [
    "¡Hola Jukaa! Quiero cotizar un tatuaje.",
    "",
    "• Personaje / serie: " + (d.personaje || "…"),
    "• Zona: " + (d.zona || "…"),
    "• Tamaño: unos " + d.tam + " cm",
    "• Color: " + d.color,
    "• Días que me acomodan: " + (d.dias.length ? d.dias.join(", ") : "cualquiera"),
    "• " + (d.mayor ? "Tengo 18 años o más" : "Edad: …"),
    "",
    "Te mando las referencias por aquí."
  ].join("\n");
}
function pintar() { tamOut.textContent = tam.value + " cm"; vista.textContent = mensaje(datos()); }
form.addEventListener("input", pintar);
form.addEventListener("change", pintar);
pintar();

// Marca o limpia un error: texto visible + aria-invalid en el campo (o en todo el grupo de radios).
function marca(ok, campos, err) {
  $(err).hidden = ok;
  campos.forEach(c => ok ? c.removeAttribute("aria-invalid") : c.setAttribute("aria-invalid", "true"));
  return ok;
}
form.addEventListener("submit", ev => {
  ev.preventDefault();
  const d = datos();
  const zonas = [...form.querySelectorAll('input[name="zona"]')];
  const ok = [
    [marca(d.personaje.length > 1, [$("personaje")], "err-personaje"), $("personaje")],
    [marca(!!d.zona, zonas, "err-zona"), zonas[0]],
    [marca(d.mayor, [$("mayor")], "err-mayor"), $("mayor")]
  ];
  const primero = ok.find(([bien]) => !bien);
  if (primero) return primero[1].focus();
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje(d)), "_blank", "noopener");
});

/* ---------- Instagram: /data/instagram.json (o el respaldo) ---------- */
// Los cuadros ya vienen en el HTML; solo se cambian si el JSON trae otras publicaciones.
const igLista = $("ig");
const MAX_IG = 6;
async function leer(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok) throw new Error(r.status);
  const j = await r.json();
  if (!Array.isArray(j.posts) || !j.posts.length) throw new Error("vacío");
  return j.posts;
}
// Solo rutas propias y enlaces a instagram.com: el JSON lo escribe un robot, mejor no fiarse a ciegas.
const valido = p => p && typeof p.src === "string" && p.src.startsWith("/img/ig/") &&
  typeof p.permalink === "string" && p.permalink.startsWith("https://www.instagram.com/");
async function instagram() {
  let posts;
  try { posts = await leer("/data/instagram.json"); }
  catch { try { posts = await leer("/data/instagram-fallback.json"); } catch { return; } }
  posts = posts.filter(valido).slice(0, MAX_IG);
  const ahora = [...igLista.children].map(li => li.dataset.id).join();
  if (!posts.length || posts.map(p => p.id).join() === ahora) return;
  igLista.replaceChildren(...posts.map(p => {
    const li = document.createElement("li"), a = document.createElement("a"), img = new Image();
    li.dataset.id = p.id;
    a.href = p.permalink; a.rel = "noopener";
    Object.assign(img, { src: p.src, width: p.width || 480, height: p.height || 640, alt: p.alt || "Tatuaje de Jukaa en Instagram", loading: "lazy", decoding: "async" });
    a.append(img); li.append(a);
    return li;
  }));
}
if (igLista) instagram();

/* ---------- Menú del móvil: botón + panel; Escape, enlace o tocar el botón lo cierran ---------- */
const menuBtn = document.querySelector(".menu-btn"), menuMovil = $("menu-movil");
if (menuBtn && menuMovil) {
  const cab = document.querySelector(".cabecera");
  const abrir = si => {
    if (si) document.documentElement.style.setProperty("--alto-cab", cab.getBoundingClientRect().bottom + "px");
    menuMovil.hidden = !si;
    menuBtn.setAttribute("aria-expanded", si);
    menuBtn.querySelector(".menu-btn__txt").textContent = si ? "Cerrar" : "Menú";
    document.documentElement.classList.toggle("menu-abierto", si);
    if (si) menuMovil.querySelector("a").focus();
  };
  menuBtn.addEventListener("click", () => abrir(menuMovil.hidden));
  menuMovil.addEventListener("click", e => { if (e.target.closest("a")) abrir(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !menuMovil.hidden) { abrir(false); menuBtn.focus(); } });
  matchMedia("(min-width:1061px)").addEventListener("change", e => { if (e.matches) abrir(false); });
}
