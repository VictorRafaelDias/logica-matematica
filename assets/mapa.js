// Mapa mental das tabelas-verdade: mostra a folha (assets/mapa-tabelas.html) com zoom e arrastar.
(function () {
  var LARGURA = 1123, ALTURA = 794;
  var caixa = document.getElementById("caixa");
  var base = document.getElementById("base");
  var quadro = document.getElementById("quadro");
  var escala = 1;

  function aplicar(nova) {
    escala = Math.max(0.3, Math.min(2.2, nova));
    base.style.width = Math.round(LARGURA * escala) + "px";
    base.style.height = Math.round(ALTURA * escala) + "px";
    quadro.style.transform = "scale(" + escala + ")";
  }

  function ajustar() {
    var disponivel = caixa.clientWidth - 2;
    var ideal = disponivel / LARGURA;
    // em tela pequena não deixa o texto minúsculo: é melhor rolar de lado
    aplicar(Math.min(1.6, Math.max(ideal, 0.6)));
    caixa.scrollLeft = 0;
  }

  document.getElementById("mais").addEventListener("click", function () { aplicar(escala * 1.2); });
  document.getElementById("menos").addEventListener("click", function () { aplicar(escala / 1.2); });
  document.getElementById("ajustar").addEventListener("click", ajustar);
  window.addEventListener("resize", ajustar);

  // arrastar o mapa com o mouse (no celular, a rolagem normal já funciona)
  var arrasto = null;
  caixa.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse") return;
    arrasto = { x: e.clientX, y: e.clientY, l: caixa.scrollLeft, t: caixa.scrollTop };
    caixa.classList.add("arrastando");
    caixa.setPointerCapture(e.pointerId);
  });
  caixa.addEventListener("pointermove", function (e) {
    if (!arrasto) return;
    caixa.scrollLeft = arrasto.l - (e.clientX - arrasto.x);
    caixa.scrollTop = arrasto.t - (e.clientY - arrasto.y);
  });
  function soltar() { arrasto = null; caixa.classList.remove("arrastando"); }
  caixa.addEventListener("pointerup", soltar);
  caixa.addEventListener("pointercancel", soltar);

  ajustar();
})();
