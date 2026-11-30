(function () {
  "use strict";

  // As tabelas-verdade só são montadas quando a lista é aberta.
  function montar(lista) {
    lista.querySelectorAll("[data-tabela]:empty").forEach((caixa) => {
      caixa.innerHTML = Logica.html(Logica.tabela(caixa.dataset.tabela));
    });
  }

  document.querySelectorAll("details.lista").forEach((lista) => {
    lista.addEventListener("toggle", () => { if (lista.open) montar(lista); });
    lista.querySelectorAll("[data-abrir]").forEach((botao) => {
      botao.addEventListener("click", () => {
        lista.querySelectorAll("details.questao").forEach((q) => { q.open = botao.dataset.abrir === "1"; });
      });
    });
  });

  // listas.html#logica-1 já abre a lista
  function abrirPeloEndereco() {
    const alvo = document.getElementById(location.hash.slice(1));
    if (alvo && alvo.matches("details.lista")) { alvo.open = true; montar(alvo); alvo.scrollIntoView(); }
  }
  window.addEventListener("hashchange", abrirPeloEndereco);
  abrirPeloEndereco();
})();
