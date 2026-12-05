// Jukaa Tattoo · intro de 5 s en cada entrada. Se carga sin defer en <head> para que salga antes de pintar.
// Con "reducir movimiento" sale una versión quieta que se funde (ver css/intro.css).
(() => {
  const html = document.documentElement;
  html.classList.add("con-intro");

  let reloj;
  // La capa no se borra: así puede volver a salir si el navegador recupera la página de memoria.
  const fin = () => { clearTimeout(reloj); html.classList.remove("con-intro"); };
  const empezar = intro => {
    intro.classList.remove("intro--fuera");
    html.classList.add("con-intro"); // pasar de display:none a visible reinicia todas sus animaciones
    clearTimeout(reloj); reloj = setTimeout(fin, 6000); // por si animationend no llega
  };
  addEventListener("DOMContentLoaded", () => {
    const intro = document.querySelector(".intro");
    if (!intro) return fin();
    const salir = () => intro.classList.add("intro--fuera");
    intro.addEventListener("click", salir); // tocar en cualquier parte o el botón "Saltar intro"
    addEventListener("keydown", e => { if (e.key === "Escape" && html.classList.contains("con-intro")) salir(); });
    intro.addEventListener("animationend", e => {
      if (e.target === intro && e.animationName.startsWith("intro-sal")) fin();
    });
    empezar(intro);
    // Safari y Chrome en el móvil restauran pestañas sin recargar: entonces también sale
    addEventListener("pageshow", e => { if (e.persisted) empezar(intro); });
  });
})();
