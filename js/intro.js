// Jukaa Tattoo · intro de 5 s en cada entrada. Se carga sin defer en <head> para que salga antes de pintar.
// Con "reducir movimiento" sale una versión quieta que se funde (ver css/intro.css).
(() => {
  const html = document.documentElement;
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
