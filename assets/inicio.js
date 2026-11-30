/* Vídeos: no site publicado, tocam dentro da página.
   Abrindo o arquivo direto do computador, o YouTube bloqueia o player (erro 153),
   então o clique segue o link normal e abre no YouTube. */
(function () {
  "use strict";
  if (!/^https?:$/.test(location.protocol)) return;

  document.querySelectorAll(".player").forEach((capa) => {
    capa.addEventListener("click", (evento) => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
      evento.preventDefault();
      const quadro = document.createElement("iframe");
      quadro.src = "https://www.youtube-nocookie.com/embed/" + capa.dataset.video + "?autoplay=1";
      quadro.title = capa.dataset.titulo;
      quadro.referrerPolicy = "strict-origin-when-cross-origin";
      quadro.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      quadro.allowFullscreen = true;
      capa.replaceWith(quadro);
    });
  });
})();
