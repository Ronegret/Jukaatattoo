// Jukaa Tattoo · movimiento al hacer scroll. Sin librerías: IntersectionObserver + clases.
// El estilo de cada efecto está en css/motion.css; aquí solo se decide QUÉ entra y CUÁNDO.
(() => {
  const html = document.documentElement;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  html.classList.add("mo"); // a partir de aquí el CSS puede ocultar lo que va a entrar

  /* 1. Qué se revela y con qué escalonado (--i = posición entre hermanos) */
  const grupos = [
    [".galeria > li", 6],   // como mucho 6 pasos de retraso: la fila 3 no espera a la 1
    [".pasos > .paso", 4],
    [".proceso__media > figure", 3],
    [".jk__fotos > figure", 3],
    [".cifras > li", 4],
    [".palmares > li", 6],
    [".ig > li", 6],
    [".form > *", 5]
  ];
  const revelar = [];
  for (const [sel, tope] of grupos) {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.dataset.rev = "";
      el.style.setProperty("--i", i % tope);
      revelar.push(el);
    });
  }

  /* 2. Cabeceras de capítulo: onomatopeya decorativa + destapado del título */
  const SFX = { obras: "¡ZAS!", jukaa: "¡TOMA!", proceso: "BZZ!", instagram: "¡CLIC!", cotizar: "¡YA!" };
  document.querySelectorAll(".seccion__cab").forEach(cab => {
    const id = cab.closest("section")?.id;
    if (SFX[id]) {
      const s = document.createElement("span");
      s.className = "sfx"; s.setAttribute("aria-hidden", "true"); s.textContent = SFX[id];
      cab.append(s);
    }
    revelar.push(cab);
  });
  document.querySelectorAll(".oscuro").forEach(s => revelar.push(s));

  /* 3. Un solo observador para todo: se marca una vez y se olvida */
  const io = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("visto");
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
  revelar.forEach(el => io.observe(el));

  // Instagram reemplaza sus cuadros al leer el JSON: los nuevos también entran
  const ig = document.getElementById("ig");
  if (ig) new MutationObserver(() => {
    [...ig.children].forEach((li, i) => {
      if (li.dataset.rev !== undefined) return;
      li.dataset.rev = ""; li.style.setProperty("--i", i % 6); io.observe(li);
    });
  }).observe(ig, { childList: true });

  /* 4. Cabecera pegada: sombra cuando el hero sale de pantalla */
  const cab = document.querySelector(".cabecera"), hero = document.querySelector(".hero");
  if (cab && hero) new IntersectionObserver(([e]) => cab.classList.toggle("pegada", !e.isIntersecting),
    { rootMargin: "-80px 0px 0px 0px" }).observe(hero);

  /* 5. Barra de lectura: CSS la mueve sola donde hay scroll-timeline; si no, un listener pasivo */
  const barra = document.createElement("div");
  barra.className = "progreso"; barra.setAttribute("aria-hidden", "true");
  document.body.prepend(barra);
  if (!CSS.supports("animation-timeline: scroll()") && !quieto) {
    let pedido = false;
    const pinta = () => {
      const max = html.scrollHeight - innerHeight;
      barra.style.setProperty("--p", max > 0 ? scrollY / max : 0);
      pedido = false;
    };
    addEventListener("scroll", () => { if (!pedido) { pedido = true; requestAnimationFrame(pinta); } }, { passive: true });
    pinta();
  }

  /* 6. Vídeo del proceso: se reproduce solo mientras se ve (sin sonido) y se pausa al salir */
  const video = document.querySelector(".proceso__video video");
  if (video && !quieto) {
    let tocado = false; // si la persona usa los controles, manda ella
    video.addEventListener("pointerdown", () => { tocado = true; });
    new IntersectionObserver(([e]) => {
      if (tocado) return;
      if (e.isIntersecting) { video.preload = "auto"; video.play().catch(() => {}); }
      else video.pause();
    }, { threshold: 0.5 }).observe(video);
  }
})();
