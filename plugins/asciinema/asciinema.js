// Rejoue un enregistrement asciinema (.cast) quand sa slide devient active.
// Dans une slide : <div class="asciinema" data-cast="assets/casts/x.cast"
//                       data-speed="3" data-idle="0.5" data-loop></div>
// Image par-dessus le terminal pendant une partie de l'enregistrement (en secondes) :
//   data-overlay="assets/x.avif" data-overlay-from="18" data-overlay-to="24.6"
// Par défaut l'image recouvre le terminal ; data-overlay-in=".right" la place
// dans un autre élément de la slide (ex. la colonne de droite d'un split).
window.slidesk.PLUGIN_ASCIINEMA = { players: [] };

window.slidesk.asciinema = () => {
  const state = window.slidesk.PLUGIN_ASCIINEMA;
  // on repart de zéro à chaque changement de slide : la démo rejoue depuis le début
  state.players.forEach(({ player, el, timer, img }) => {
    clearInterval(timer);
    img?.remove();
    player.dispose();
    el.innerHTML = "";
  });
  state.players = [];

  const slide = window.slidesk.slides[window.slidesk.currentSlide];
  slide.querySelectorAll(".asciinema[data-cast]").forEach((el) => {
    const player = AsciinemaPlayer.create(el.dataset.cast, el, {
      autoPlay: true,
      loop: "loop" in el.dataset,
      preload: true,
      controls: false,
      fit: "width",
      speed: Number(el.dataset.speed ?? 1),
      idleTimeLimit: el.dataset.idle ? Number(el.dataset.idle) : undefined,
      terminalFontFamily: '"JetBrains Mono", monospace',
    });

    let timer, img;
    if (el.dataset.overlay) {
      img = document.createElement("img");
      img.className = "asciinema-overlay";
      img.src = el.dataset.overlay;
      img.alt = "";
      const host = el.dataset.overlayIn
        ? slide.querySelector(el.dataset.overlayIn)
        : el;
      host.classList.add("asciinema-overlay-host");
      host.appendChild(img);
      const from = Number(el.dataset.overlayFrom ?? 0);
      const to = Number(el.dataset.overlayTo ?? Infinity);
      // le temps courant suit aussi les boucles : l'image réapparaît à chaque tour
      timer = setInterval(async () => {
        try {
          const t = await player.getCurrentTime();
          img.classList.toggle("visible", t >= from && t < to);
        } catch {
          // lecteur pas encore prêt
        }
      }, 100);
    }
    state.players.push({ player, el, timer, img });
  });
};
