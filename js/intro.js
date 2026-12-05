// Jukaa Tattoo · intro de 5 s. Se carga sin defer en <head> para decidir antes de pintar:
// una vez por sesión, nunca con "reducir movimiento". El movimiento vive en css/intro.css.
(() => {
  const html = document.documentElement;
  let visto = false;
  try { visto = sessionStorage.getItem("jk-intro") === "1"; sessionStorage.setItem("jk-intro", "1"); } catch {}
  if (visto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  html.classList.add("con-intro");

  const fin = () => { html.classList.remove("con-intro"); document.querySelector(".intro")?.remove(); };
  addEventListener("DOMContentLoaded", () => {
    const intro = document.querySelector(".intro");
    if (!intro) return fin();
    const salir = () => intro.classList.add("intro--fuera");
    intro.addEventListener("click", salir); // tocar en cualquier parte o el botón "Saltar intro"
    addEventListener("keydown", e => { if (e.key === "Escape") salir(); });
    intro.addEventListener("animationend", e => {
      if (e.target === intro && e.animationName.startsWith("intro-sal")) fin();
    });
    setTimeout(fin, 6000); // por si animationend no llega (pestaña en segundo plano)
  });
})();
