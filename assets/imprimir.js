/* Prepara a página para o papel: abre tudo, monta as tabelas e
   reduz o que for mais largo que a folha. Usado pelo botão Imprimir,
   pelo Ctrl+P e pelo gerador dos PDFs (endereço terminado em ?imprimir). */
(function () {
  "use strict";
  const parte = document.body.dataset.parte || "Lógica Matemática";
  let estados = null;

  // capa e rodapé com número da página
  const capa = document.createElement("div");
  capa.className = "capa-impressao";
  capa.innerHTML = "<h1>Lógica Matemática · " + parte + "</h1>" +
    "<p>Victor Rafael de Oliveira Dias · Prof. Luciano Octavio Condori Huanca · MAT018 · Fatec Cotia · 2026</p>";
  document.querySelector("main").prepend(capa);
  const pagina = document.createElement("style");
  pagina.textContent = '@page { size: A4; margin: 12mm 12mm 16mm; @bottom-center { content: "' + parte +
    ' — página " counter(page) " de " counter(pages); font: 8pt "Segoe UI", Arial, sans-serif; color: #5b6678; } }';
  document.head.appendChild(pagina);

  const sobra = (el) => el.scrollWidth > el.clientWidth + 1;

  function reduzir(el, disponivel) {
    const largura = el.getBoundingClientRect().width;
    if (disponivel > 0 && largura > disponivel + 1) el.style.zoom = (disponivel / largura).toFixed(3);
  }

  function ajustar() {
    // exercícios largos ocupam a linha inteira; os estreitos ficam lado a lado
    document.querySelectorAll(".item").forEach((item) => {
      if (sobra(item) || [...item.querySelectorAll(".rolagem")].some(sobra)) item.classList.add("larga");
    });
    // o que ainda não couber na folha é reduzido
    document.querySelectorAll(".rolagem > table").forEach((t) => reduzir(t, t.parentElement.clientWidth));
    document.querySelectorAll(".item math").forEach((m) => reduzir(m, m.closest(".item").clientWidth - 30));
  }

  function preparar() {
    if (estados) return;
    estados = [...document.querySelectorAll("details")].map((d) => [d, d.open]);
    document.body.classList.add("imprimindo");
    estados.forEach(([d]) => { d.open = true; });
    document.querySelectorAll("[data-tabela]:empty").forEach((caixa) => {
      caixa.innerHTML = Logica.html(Logica.tabela(caixa.dataset.tabela));
    });
    ajustar();
  }

  function restaurar() {
    if (!estados) return;
    document.body.classList.remove("imprimindo");
    document.querySelectorAll(".larga").forEach((el) => el.classList.remove("larga"));
    document.querySelectorAll(".rolagem > table, .item math").forEach((el) => { el.style.zoom = ""; });
    estados.forEach(([d, aberto]) => { d.open = aberto; });
    estados = null;
  }

  window.addEventListener("beforeprint", preparar);
  window.addEventListener("afterprint", restaurar);
  document.querySelectorAll("[data-imprimir]").forEach((botao) => {
    botao.addEventListener("click", () => { preparar(); window.print(); });
  });
  if (/[?&]imprimir/.test(location.search)) {
    // no PDF gerado, links para outras páginas apontariam para o computador de quem gerou
    document.querySelectorAll("main a[href]").forEach((a) => {
      if (!/^(https?:|#)/.test(a.getAttribute("href"))) a.removeAttribute("href");
    });
    preparar();
  }
})();
