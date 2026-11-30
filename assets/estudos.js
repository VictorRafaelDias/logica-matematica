(function () {
  "use strict";

  // Tabelas-verdade dos exemplos
  document.querySelectorAll("[data-tabela]").forEach((caixa) => {
    caixa.innerHTML = Logica.html(Logica.tabela(caixa.dataset.tabela));
  });

  // Gerador de tabela-verdade
  const campo = document.getElementById("formula");
  const saida = document.getElementById("saida");
  const classe = document.getElementById("classe");

  function gerar() {
    try {
      const dados = Logica.tabela(campo.value);
      classe.className = "resultado";
      classe.textContent = "Resultado: " + dados.classe;
      saida.innerHTML = Logica.html(dados);
    } catch (erro) {
      classe.className = "resultado erro";
      classe.textContent = erro.message;
      saida.innerHTML = "";
    }
  }

  document.getElementById("form-tabela").addEventListener("submit", (evento) => {
    evento.preventDefault();
    gerar();
  });

  document.querySelectorAll("#simbolos button").forEach((botao) => {
    botao.addEventListener("click", () => {
      const inicio = campo.selectionStart;
      const fim = campo.selectionEnd;
      campo.setRangeText(botao.textContent, inicio, fim, "end");
      campo.focus();
    });
  });
  gerar();

  // Circuitos em série e em paralelo (só na página de conteúdo)
  if (!document.getElementById("chave-p")) return;
  const chaves = { p: false, q: false };

  function acender(id, ligado) {
    document.getElementById("lampada-" + id).setAttribute("fill", ligado ? "#ffd21f" : "#d5dbe5");
    document.getElementById("texto-" + id).textContent = ligado ? "💡 Lâmpada acesa (1)" : "Lâmpada apagada (0)";
  }

  function desenhar() {
    Object.entries(chaves).forEach(([nome, fechada]) => {
      const botao = document.getElementById("chave-" + nome);
      botao.textContent = "Chave " + nome + ": " + (fechada ? "ligada" : "desligada");
      botao.classList.toggle("ativo", fechada);
      botao.setAttribute("aria-pressed", String(fechada));
      document.querySelectorAll(".lamina-" + nome).forEach((linha) => {
        // chave aberta: a lâmina fica levantada
        const y = Number(linha.getAttribute("y1"));
        linha.setAttribute("y2", fechada ? y : y - 18);
      });
    });
    acender("serie", chaves.p && chaves.q);
    acender("paralelo", chaves.p || chaves.q);
  }

  Object.keys(chaves).forEach((nome) => {
    document.getElementById("chave-" + nome).addEventListener("click", () => {
      chaves[nome] = !chaves[nome];
      desenhar();
    });
  });
  desenhar();
})();
