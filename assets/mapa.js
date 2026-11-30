/* Mapa mental desenhado em SVG a partir dos dados abaixo.
   Cada nó é [texto, [filhos]] ou só "texto". Para mudar o mapa, edite os dados. */
(function () {
  "use strict";

  const TEMAS = [
    {
      nome: "Proposições", icone: "❓", cor: "#f5b800", lado: 1,
      filhos: [
        ["Definição", ["Frase declarativa", "Verdadeira ou falsa"]],
        ["Tipos", ["Simples", "Composta"]],
        ["Princípios", ["Identidade", "Não contradição", "Terceiro excluído"]],
      ],
    },
    {
      nome: "Conectivos", icone: "🔗", cor: "#3366ff", lado: 1,
      filhos: [
        "¬ Negação (não)",
        "∧ Conjunção (e)",
        "∨ Disjunção (ou)",
        "⊻ Exclusiva (ou… ou)",
        "→ Condicional (se… então)",
        "↔ Bicondicional (se, e somente se)",
        "↑ NAND (não ambos)",
        "↓ NOR (nem… nem)",
      ],
    },
    {
      nome: "Tabelas-verdade", icone: "📊", cor: "#e8590c", lado: 1,
      filhos: [
        ["Construção", ["2ⁿ linhas", "Ordem: ¬ ∧ ∨ → ↔"]],
        ["Resultados", ["Tautologia: só V", "Contradição: só F", "Contingência: V e F"]],
      ],
    },
    {
      nome: "Relações e álgebra", icone: "⚖️", cor: "#666699", lado: 1,
      filhos: [
        ["Implicação ⇒", ["P → Q é tautologia"]],
        ["Equivalência ⇔", ["Mesma tabela", "Contrapositiva"]],
        ["Formas normais", ["FNC (E de OUs)", "FND (OU de Es)", "Dualidade"]],
        ["Leis", ["Idempotente", "Absorção", "Negação", "Comutativa", "Associativa", "De Morgan", "Distributiva", "Implicação", "Equivalência", "Contrapositiva", "Identidade"]],
        ["Simplificar", ["Converter conectivos", "Método dedutivo"]],
      ],
    },
    {
      nome: "Argumentos", icone: "🕵️", cor: "#8b0000", lado: -1,
      filhos: [
        ["Estrutura", ["Premissas", "Conclusão"]],
        ["Validade", ["Tabela-verdade", "Método dedutivo", "Falácia (inválido)"]],
        ["Regras de inferência", ["Adição", "Simplificação", "Conjunção", "Absorção", "Modus Ponens", "Modus Tollens", "Silogismo disjuntivo", "Silogismo hipotético", "Dilema construtivo", "Dilema destrutivo"]],
        ["Demonstrações", ["Direta", "Condicional", "Indireta (absurdo)"]],
      ],
    },
    {
      nome: "Predicados", icone: "🎯", cor: "#0b8f8a", lado: -1,
      filhos: [
        ["Sentença aberta", ["Variável e universo", "Conjunto-verdade"]],
        ["Quantificadores", ["∀ Para todo", "∃ Existe", "∃! Existe um único"]],
        ["Negação", ["¬∀ vira ∃¬", "¬∃ vira ∀¬"]],
        "Várias variáveis",
      ],
    },
    {
      nome: "Prolog", icone: "💻", cor: "#9c36b5", lado: -1,
      filhos: ["Fatos", "Regras  :-", "Consultas  ?-", "Sistemas baseados em regras"],
    },
    {
      nome: "Circuitos", icone: "💡", cor: "#6aa300", lado: -1,
      filhos: [
        ["Chaveamento", ["Série = E", "Paralelo = OU"]],
        ["Portas lógicas", ["NOT", "AND", "OR", "NAND", "NOR", "XOR", "XNOR"]],
      ],
    },
  ];

  const FONTE = '"Segoe UI", Arial, sans-serif';
  const NS = "http://www.w3.org/2000/svg";
  const LINHA = 36;           // altura de cada folha
  const medidor = document.createElement("canvas").getContext("2d");

  const normalizar = (no) => (typeof no === "string" ? { texto: no, filhos: [] } : { texto: no[0], filhos: (no[1] || []).map(normalizar) });

  function largura(texto, tamanho, peso) {
    medidor.font = peso + " " + tamanho + "px " + FONTE;
    return Math.ceil(medidor.measureText(texto).width);
  }

  function criar(tag, atributos, pai) {
    const el = document.createElementNS(NS, tag);
    Object.entries(atributos).forEach(([k, v]) => el.setAttribute(k, v));
    if (pai) pai.appendChild(el);
    return el;
  }

  // Monta os ramos do mapa escolhido: o completo ou o de um tema.
  function ramosDe(indice) {
    if (indice < 0) {
      return {
        titulo: ["LÓGICA", "MATEMÁTICA"],
        icone: "🧠",
        ramos: TEMAS.map((t) => ({ ...t, filhos: t.filhos.map(normalizar) })),
      };
    }
    const tema = TEMAS[indice];
    const filhos = tema.filhos.map(normalizar);
    const metade = Math.ceil(filhos.length / 2);
    const cores = [tema.cor, "#3366ff", "#e8590c", "#6aa300", "#9c36b5", "#0b8f8a"];
    return {
      titulo: tema.nome.toUpperCase().split(" E ").join(" E|").split("|"),
      icone: tema.icone,
      ramos: filhos.map((f, i) => ({ nome: f.texto, filhos: f.filhos, cor: cores[i % cores.length], lado: i < metade ? 1 : -1 })),
    };
  }

  const altura = (no) => (no.filhos.length ? no.filhos.reduce((s, f) => s + altura(f), 0) + 8 : LINHA);

  function desenhar(indice) {
    const mapa = ramosDe(indice);
    const svg = criar("svg", { xmlns: NS, "font-family": FONTE, role: "img", "aria-label": "Mapa mental: " + mapa.titulo.join(" ") });
    const linhas = criar("g", { fill: "none", "stroke-linecap": "round" }, svg);
    const textos = criar("g", {}, svg);
    const caixa = { x0: -110, x1: 110, y0: -90, y1: 90 };

    const marcar = (x, y) => {
      caixa.x0 = Math.min(caixa.x0, x); caixa.x1 = Math.max(caixa.x1, x);
      caixa.y0 = Math.min(caixa.y0, y); caixa.y1 = Math.max(caixa.y1, y);
    };

    function curva(x1, y1, x2, y2, cor, espessura) {
      const meio = (x1 + x2) / 2;
      criar("path", { d: `M${x1} ${y1}C${meio} ${y1} ${meio} ${y2} ${x2} ${y2}`, stroke: cor, "stroke-width": espessura }, linhas);
    }

    function escrever(texto, x, y, tamanho, peso, cor) {
      const el = criar("text", { x, y, "text-anchor": "middle", "font-size": tamanho, "font-weight": peso, fill: cor }, textos);
      el.textContent = texto;
    }

    // Desenha um nó (e seus filhos) a partir do ponto (x, y) do pai.
    function ramo(no, nivel, lado, px, py, topo, cor, distancia) {
      const h = altura(no);
      const y = topo + h / 2;
      const tamanho = nivel === 2 ? 18 : 17;
      const peso = no.filhos.length ? 700 : 400;
      const w = largura(no.texto, tamanho, peso) + 18;
      const x0 = px + lado * distancia;
      const x1 = x0 + lado * w;
      const espessura = nivel === 2 ? 6 : 4;
      curva(px, py, x0, y, cor, espessura);
      criar("path", { d: `M${x0} ${y}H${x1}`, stroke: cor, "stroke-width": espessura }, linhas);
      escrever(no.texto, (x0 + x1) / 2, y - 9, tamanho, peso, "#1c2433");
      marcar(x1, y - 28); marcar(x1, y + 8);
      let t = topo + 4;
      no.filhos.forEach((f) => {
        ramo(f, nivel + 1, lado, x1, y, t, cor, 46);
        t += altura(f);
      });
    }

    [1, -1].forEach((lado) => {
      const doLado = mapa.ramos.filter((r) => r.lado === lado);
      // cada tema precisa de espaço para o ícone, mesmo com poucos filhos
      const alturas = doLado.map((r) => Math.max(r.filhos.reduce((s, f) => s + altura(f), 0), indice < 0 ? 120 : 76));
      const total = alturas.reduce((s, a) => s + a, 0) + 22 * (doLado.length - 1);
      let topo = -total / 2;

      doLado.forEach((r, i) => {
        const y = topo + alturas[i] / 2;
        const nome = r.nome.toUpperCase();
        const w = largura(nome, 20, 700) + 30;
        const x0 = lado * 230;
        const x1 = x0 + lado * w;
        curva(lado * 70, y * 0.08, x0, y, r.cor, 12);
        criar("path", { d: `M${x0} ${y}H${x1}`, stroke: r.cor, "stroke-width": 9 }, linhas);
        escrever(nome, (x0 + x1) / 2, y - 13, 20, 700, r.cor);
        if (r.icone) escrever(r.icone, (x0 + x1) / 2, y - 43, 38, 400, "#1c2433");
        marcar(x1, y - 84); marcar(x1, y + 12);

        let t = y - r.filhos.reduce((s, f) => s + altura(f), 0) / 2;
        r.filhos.forEach((f) => {
          ramo(f, 2, lado, x1, y, t, r.cor, 62);
          t += altura(f);
        });
        topo += alturas[i] + 22;
      });
    });

    // Nó central
    criar("rect", { x: -92, y: -80, width: 184, height: 160, rx: 18, fill: "#3366ff" }, textos);
    escrever(mapa.icone, 0, -16, 48, 400, "#ffffff");
    mapa.titulo.forEach((parte, i) => {
      const tamanho = Math.min(21, Math.floor(21 * 165 / Math.max(largura(parte, 21, 700), 1)));
      escrever(parte, 0, 26 + i * 25, tamanho, 700, "#ffffff");
    });

    const margem = 30;
    const dim = { x: caixa.x0 - margem, y: caixa.y0 - margem, w: caixa.x1 - caixa.x0 + margem * 2, h: caixa.y1 - caixa.y0 + margem * 2 };
    svg.setAttribute("viewBox", `${dim.x} ${dim.y} ${dim.w} ${dim.h}`);
    return { svg, dim };
  }

  const alvo = document.getElementById("mapa");
  const filtros = document.getElementById("filtros");
  let atual = null;
  let escala = 1;
  let escolhido = -1;

  function aplicarEscala() {
    atual.svg.setAttribute("width", atual.dim.w * escala);
    atual.svg.setAttribute("height", atual.dim.h * escala);
  }

  function ajustar() {
    escala = Math.min(1.15, (alvo.clientWidth - 4) / atual.dim.w);
    // em telas pequenas, mantém o texto legível e deixa arrastar
    escala = Math.max(escala, 0.5);
    aplicarEscala();
    alvo.scrollLeft = (alvo.scrollWidth - alvo.clientWidth) / 2;
    alvo.scrollTop = (alvo.scrollHeight - alvo.clientHeight) / 2;
  }

  function mostrar(indice) {
    escolhido = indice;
    atual = desenhar(indice);
    alvo.replaceChildren(atual.svg);
    [...filtros.children].forEach((b, i) => b.classList.toggle("ativo", i - 1 === indice));
    ajustar();
  }

  ["Mapa completo", ...TEMAS.map((t) => t.nome)].forEach((nome, i) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = nome;
    botao.addEventListener("click", () => mostrar(i - 1));
    filtros.appendChild(botao);
  });

  document.getElementById("mais").addEventListener("click", () => { escala = Math.min(escala * 1.2, 3); aplicarEscala(); });
  document.getElementById("menos").addEventListener("click", () => { escala = Math.max(escala / 1.2, 0.25); aplicarEscala(); });
  document.getElementById("ajustar").addEventListener("click", ajustar);

  // Baixar como imagem
  document.getElementById("baixar").addEventListener("click", () => {
    const copia = atual.svg.cloneNode(true);
    const fator = 2;
    copia.setAttribute("width", atual.dim.w * fator);
    copia.setAttribute("height", atual.dim.h * fator);
    const imagem = new Image();
    imagem.onload = () => {
      const tela = document.createElement("canvas");
      tela.width = imagem.width;
      tela.height = imagem.height;
      const ctx = tela.getContext("2d");
      ctx.fillStyle = "#f5fafb";
      ctx.fillRect(0, 0, tela.width, tela.height);
      ctx.drawImage(imagem, 0, 0);
      const link = document.createElement("a");
      const sufixo = escolhido < 0 ? "completo" : TEMAS[escolhido].nome.toLowerCase().replace(/\s+/g, "-");
      link.download = "mapa-mental-logica-" + sufixo + ".png";
      link.href = tela.toDataURL("image/png");
      link.click();
    };
    imagem.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(copia));
  });

  // Arrastar com o mouse (no celular a rolagem por toque já funciona)
  let inicio = null;
  alvo.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    inicio = { x: e.clientX, y: e.clientY, l: alvo.scrollLeft, t: alvo.scrollTop };
    alvo.classList.add("arrastando");
    alvo.setPointerCapture(e.pointerId);
  });
  alvo.addEventListener("pointermove", (e) => {
    if (!inicio) return;
    alvo.scrollLeft = inicio.l - (e.clientX - inicio.x);
    alvo.scrollTop = inicio.t - (e.clientY - inicio.y);
  });
  ["pointerup", "pointercancel"].forEach((tipo) => alvo.addEventListener(tipo, () => {
    inicio = null;
    alvo.classList.remove("arrastando");
  }));

  mostrar(-1);
})();
