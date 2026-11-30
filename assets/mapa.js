/* Mapa mental desenhado em SVG a partir dos dados abaixo.
   Cada nó é "texto" ou ["texto", [filhos]]. Para mudar o mapa, edite os dados.
   lado: 1 desenha à direita do centro, -1 à esquerda.
   estudo: assunto da página de estudos aberto pelo botão "Estudar este tema". */
(function () {
  "use strict";

  const TEMAS = [
    {
      nome: "Proposições", titulo: ["PROPOSIÇÕES"], icone: "❓", cor: "#e0a100", lado: 1, estudo: "proposicoes",
      filhos: [
        ["Definição", ["Frase declarativa", "V ou F, nunca as duas", "Letras: p, q, r, s"]],
        ["É proposição ✅", ["“O gato é um animal” (V)", "“2 + 2 = 5” (F)"]],
        ["Não é proposição ❌", ["Pergunta: “Que horas são?”", "Ordem: “Feche a porta!”", "Sentença aberta: “x + 1 = 3”"]],
        ["Tipos", [["Simples", ["Uma única afirmação"]], ["Composta", ["Junta frases com conectivos"]]]],
        ["Princípios", [
          ["Identidade", ["Toda proposição é igual a si mesma"]],
          ["Não contradição", ["Nunca V e F ao mesmo tempo"]],
          ["Terceiro excluído", ["Ou V ou F, sem terceira opção"]],
        ]],
        ["Valor lógico", ["1 = sempre verdadeira", "0 = sempre falsa", "Um contraexemplo prova que é F"]],
      ],
    },
    {
      nome: "Conectivos", titulo: ["CONECTIVOS"], icone: "🔗", cor: "#3366ff", lado: 1, estudo: "conectivos",
      filhos: [
        ["¬ Negação (não)", ["Inverte o valor", "¬p: “não está sol”"]],
        ["∧ Conjunção (e)", ["V só se as duas forem V", "“mas” também é ∧"]],
        ["∨ Disjunção (ou)", ["F só se as duas forem F"]],
        ["⊻ Exclusiva (ou… ou)", ["V se só uma for V"]],
        ["→ Condicional (se… então)", ["F só quando V → F", "p é o antecedente", "q é o consequente"]],
        ["↔ Bicondicional", ["Lê-se “se, e somente se”", "V se os valores são iguais"]],
        ["↑ NAND (não ambos)", ["F só se as duas forem V"]],
        ["↓ NOR (nem… nem)", ["V só se as duas forem F"]],
        ["Ordem de precedência", ["Parênteses primeiro", "Depois: ¬  ∧  ∨  →  ↔"]],
      ],
    },
    {
      nome: "Traduzir e negar", titulo: ["TRADUZIR", "E NEGAR"], icone: "🗣️", cor: "#d6336c", lado: 1, estudo: "traduzir",
      filhos: [
        ["Passo a passo", ["Uma letra para cada frase simples", "Achar as palavras de ligação", "Usar parênteses conforme o sentido"]],
        ["Dicionário", ["p mas q  =  p ∧ q", "nem p, nem q  =  ¬p ∧ ¬q", "p ou q, não ambos  =  p ⊻ q"]],
        ["Frases com →", ["se p, então q  =  p → q", "p suficiente para q  =  p → q", "q necessária para p  =  p → q", "p somente se q  =  p → q", "p se q  =  q → p"]],
        ["Negar conectivos", ["¬(p ∧ q): não p ou não q", "¬(p ∨ q): não p e não q", "¬(p → q): p e não q", "¬(p ↔ q): p ⊻ q"]],
        ["Negar quantidades", ["Todo A é B: algum A não é B", "Algum A é B: nenhum A é B", "Nenhum A é B: algum A é B"]],
        ["Negar comparações", ["< vira ≥", "≤ vira >", "= vira ≠"]],
        ["Armadilhas", ["O contrário não é a negação", "Negar “todos” não é “nenhum”"]],
      ],
    },
    {
      nome: "Tabelas-verdade", titulo: ["TABELAS-", "VERDADE"], icone: "📊", cor: "#e8590c", lado: 1, estudo: "tabelas",
      filhos: [
        ["Construção", ["Número de linhas: 2ⁿ", "1ª coluna: metade V, metade F", "Próxima: blocos pela metade", "Parênteses primeiro", "Última coluna é a resposta"]],
        ["Quantas linhas?", ["1 letra: 2", "2 letras: 4", "3 letras: 8", "4 letras: 16"]],
        ["Colunas (VV, VF, FV, FF)", ["p ∧ q:  V F F F", "p ∨ q:  V V V F", "p ⊻ q:  F V V F", "p → q:  V F V V", "p ↔ q:  V F F V"]],
        ["Tautologia", ["Só V na última coluna", "Ex.: p ∨ ¬p"]],
        ["Contradição", ["Só F na última coluna", "Ex.: p ∧ ¬p"]],
        ["Contingência", ["Tem V e F", "Ex.: p → q"]],
      ],
    },
    {
      nome: "Implicação e equivalência", titulo: ["IMPLICAÇÃO E", "EQUIVALÊNCIA"], icone: "⚖️", cor: "#666699", lado: 1, estudo: "implicacao",
      filhos: [
        ["Implicação P ⇒ Q", ["P → Q é tautologia", "Nenhuma linha com P = V e Q = F", "Ex.: p ∧ q ⇒ p", "Ex.: p ⇒ p ∨ q"]],
        ["Equivalência P ⇔ Q", ["Tabelas-verdade idênticas", "P ↔ Q é tautologia", "Ex.: p → q ⇔ ¬p ∨ q"]],
        ["A partir de p → q", [
          ["Recíproca: q → p", ["Não equivale à original"]],
          ["Contrária: ¬p → ¬q", ["Equivale à recíproca"]],
          ["Contrapositiva: ¬q → ¬p", ["Equivale à original"]],
        ]],
        ["Não confunda", ["→ e ↔ são conectivos", "⇒ e ⇔ são relações"]],
      ],
    },
    {
      nome: "Leis e simplificação", titulo: ["LEIS E", "SIMPLIFICAÇÃO"], icone: "✂️", cor: "#2b8a3e", lado: 1, estudo: "algebra",
      filhos: [
        ["As 11 leis", [
          ["1. Idempotente", ["P ∧ P ⇔ P", "P ∨ P ⇔ P"]],
          ["2. Absorção", ["(P ∧ Q) ∨ P ⇔ P", "(P ∨ Q) ∧ P ⇔ P"]],
          ["3. Negação", ["¬(¬P) ⇔ P"]],
          ["4. Comutativa", ["P ∧ Q ⇔ Q ∧ P", "P ∨ Q ⇔ Q ∨ P"]],
          ["5. Associativa", ["(P ∧ Q) ∧ R ⇔ P ∧ (Q ∧ R)", "(P ∨ Q) ∨ R ⇔ P ∨ (Q ∨ R)"]],
          ["6. De Morgan", ["¬(P ∨ Q) ⇔ ¬P ∧ ¬Q", "¬(P ∧ Q) ⇔ ¬P ∨ ¬Q"]],
          ["7. Distributiva", ["P ∧ (Q ∨ R) ⇔ (P ∧ Q) ∨ (P ∧ R)", "P ∨ (Q ∧ R) ⇔ (P ∨ Q) ∧ (P ∨ R)"]],
          ["8. Implicação", ["P → Q ⇔ ¬P ∨ Q"]],
          ["9. Equivalência", ["P ↔ Q ⇔ (P → Q) ∧ (Q → P)"]],
          ["10. Contrapositiva", ["P → Q ⇔ ¬Q → ¬P"]],
          ["11. Identidade", ["P ∨ ¬P ⇔ 1", "P ∧ ¬P ⇔ 0", "P ∨ 1 ⇔ 1", "P ∨ 0 ⇔ P", "P ∧ 1 ⇔ P", "P ∧ 0 ⇔ 0"]],
        ]],
        ["Receita para simplificar", ["1º Tirar ↔", "2º Tirar →", "3º De Morgan e ¬¬", "4º Distributiva", "5º Absorção e identidade"]],
        ["Qual lei usar?", ["¬ antes de parêntese: De Morgan", "Letra em comum: Distributiva", "P com ¬P: Identidade", "P solto e no parêntese: Absorção"]],
        ["Conversões", ["¬(P → Q) ⇔ P ∧ ¬Q", "P ∨ Q ⇔ ¬P → Q", "P ∧ Q ⇔ ¬(P → ¬Q)", "¬(P ↔ Q) ⇔ P ⊻ Q"]],
        ["Método dedutivo", ["Provar ⇔: ir de um lado ao outro", "Provar ⇒: levar P → Q até 1", "No if: A ∧ ¬(A ∧ B) ⇔ A ∧ ¬B"]],
      ],
    },
    {
      nome: "Formas normais e NAND/NOR", titulo: ["FORMAS NORMAIS", "E NAND / NOR"], icone: "🧩", cor: "#495057", lado: -1, estudo: "formas-normais",
      filhos: [
        ["Forma normal", ["Usa só ¬, ∧ e ∨", "¬ apenas colado nas letras"]],
        ["FNC (conjuntiva)", ["E de grupos com OU", "(¬p ∨ q) ∧ (r ∨ s)"]],
        ["FND (disjuntiva)", ["OU de grupos com E", "(p ∧ ¬q) ∨ (r ∧ s)"]],
        ["Como obter", ["Tirar → e ↔", "De Morgan e ¬¬", "Aplicar a distributiva"]],
        ["Dualidade", ["Troca ∧ por ∨ (e vice-versa)", "Troca 1 por 0 (e vice-versa)", "P ⇔ Q vale também nos duais"]],
        ["Só com NAND ↑", ["p ↑ q ⇔ ¬p ∨ ¬q", "¬p  =  p ↑ p", "p ∧ q  =  (p ↑ q) ↑ (p ↑ q)", "p ∨ q  =  (p ↑ p) ↑ (q ↑ q)"]],
        ["Só com NOR ↓", ["p ↓ q ⇔ ¬p ∧ ¬q", "¬p  =  p ↓ p", "p ∨ q  =  (p ↓ q) ↓ (p ↓ q)", "p ∧ q  =  (p ↓ p) ↓ (q ↓ q)"]],
      ],
    },
    {
      nome: "Argumentos", titulo: ["ARGUMENTOS"], icone: "🕵️", cor: "#8b0000", lado: -1, estudo: "argumentos",
      filhos: [
        ["Estrutura", ["Premissas P₁, P₂, … Pₙ", "Conclusão Q", "Escrita: P₁, … Pₙ ⊢ Q"]],
        ["Validade", ["Premissas V obrigam Q a ser V", "(P₁ ∧ … ∧ Pₙ) → Q é tautologia", "Inválido: sofisma ou falácia"]],
        ["Como testar", ["Tabela-verdade", "Regras de inferência", "Método dedutivo"]],
        ["Exemplo válido", ["Se chove, o chão molha", "Está chovendo", "Logo, o chão está molhado"]],
        ["Falácias comuns", ["p → q, q ⊢ p (afirmar o consequente)", "p → q, ¬p ⊢ ¬q (negar o antecedente)"]],
      ],
    },
    {
      nome: "Inferência e demonstrações", titulo: ["INFERÊNCIA E", "DEMONSTRAÇÕES"], icone: "📝", cor: "#a0522d", lado: -1, estudo: "inferencia",
      filhos: [
        ["10 regras de inferência", [
          ["Adição (AD)", ["p ⊢ p ∨ q"]],
          ["Simplificação (SIMP)", ["p ∧ q ⊢ p"]],
          ["Conjunção (CONJ)", ["p, q ⊢ p ∧ q"]],
          ["Absorção (ABS)", ["p → q ⊢ p → (p ∧ q)"]],
          ["Modus Ponens (MP)", ["p → q, p ⊢ q"]],
          ["Modus Tollens (MT)", ["p → q, ¬q ⊢ ¬p"]],
          ["Silogismo disjuntivo (SD)", ["p ∨ q, ¬p ⊢ q"]],
          ["Silogismo hipotético (SH)", ["p → q, q → r ⊢ p → r"]],
          ["Dilema construtivo (DC)", ["p → q, r → s, p ∨ r ⊢ q ∨ s"]],
          ["Dilema destrutivo (DD)", ["p → q, r → s, ¬q ∨ ¬s ⊢ ¬p ∨ ¬r"]],
        ]],
        ["Inferência × equivalência", ["Inferência: um sentido, linha inteira", "Equivalência: dois sentidos, até em partes"]],
        ["Demonstração direta", ["Premissas, regras, conclusão"]],
        ["Demonstração condicional", ["Quando a conclusão é A → B", "Supor A e chegar em B"]],
        ["Indireta (por absurdo)", ["Supor a negação da conclusão", "Chegar em r ∧ ¬r"]],
      ],
    },
    {
      nome: "Predicados", titulo: ["PREDICADOS E", "QUANTIFICADORES"], icone: "🎯", cor: "#0b8f8a", lado: -1, estudo: "sentencas",
      filhos: [
        ["Sentença aberta P(x)", ["Tem variável em um universo A", "Conjunto-verdade: os x que a tornam V"]],
        ["Operações em conjuntos", ["P ∧ Q: interseção", "P ∨ Q: união", "¬P: complementar", "P → Q: (A − VP) ∪ VQ"]],
        ["Quantificadores", ["∀ para todo", "∃ existe ao menos um", "∃! existe um único"]],
        ["Negação", ["¬∀x P(x) ⇔ ∃x ¬P(x)", "¬∃x P(x) ⇔ ∀x ¬P(x)"]],
        ["Várias variáveis (em ℕ)", ["∀x ∃y (y > x): V", "∃y ∀x (y > x): F", "A ordem muda o sentido"]],
        ["Predicados", ["H(x): x é humano", "G(x, y): x gosta de y", "Particularização universal", "Generalização existencial"]],
        ["Exemplo clássico", ["∀x (H(x) → M(x))", "H(s): Sócrates é humano", "Logo, M(s): é mortal"]],
      ],
    },
    {
      nome: "Prolog", titulo: ["PROLOG"], icone: "💻", cor: "#9c36b5", lado: -1, estudo: "prolog",
      filhos: [
        ["Ideia", ["Programação em lógica", "Declara fatos e regras", "O motor busca as respostas"]],
        ["Fatos", ["gato(mingau)."]],
        ["Regras", ["animal(X) :- gato(X)."]],
        ["Consultas", ["?- animal(mingau).", "?- gato(Quem)."]],
        ["Símbolos", [",  significa  e", ";  significa  ou", ":-  significa  se", "\\+  é negação por falha"]],
        ["Escrita", ["Maiúscula: variável", "Minúscula: constante", "Toda cláusula termina em ponto"]],
        ["Usos", ["Sistemas baseados em regras", "Inteligência artificial"]],
      ],
    },
    {
      nome: "Circuitos", titulo: ["CIRCUITOS"], icone: "💡", cor: "#5c9400", lado: -1, estudo: "circuitos",
      filhos: [
        ["Chaveamento", ["Chave fechada: 1 (V)", "Chave aberta: 0 (F)", "Em série: ∧ (E)", "Em paralelo: ∨ (OU)", "n chaves: 2ⁿ combinações"]],
        ["Portas lógicas", [
          ["NOT", ["Inverte a entrada"]],
          ["AND", ["Saída 1 só com tudo 1"]],
          ["OR", ["Saída 1 com alguma entrada 1"]],
          ["NAND", ["Contrário do AND"]],
          ["NOR", ["Contrário do OR"]],
          ["XOR", ["Saída 1 se forem diferentes"]],
          ["XNOR", ["Saída 1 se forem iguais"]],
        ]],
        ["Dia a dia", ["Alarme do carro: AND", "Luz interna: OR"]],
        ["p ∧ (q ∨ r)", ["p em série com q e r em paralelo"]],
      ],
    },
  ];

  const FONTE = '"Segoe UI", Arial, sans-serif';
  const NS = "http://www.w3.org/2000/svg";
  const LINHA = 36;           // altura de cada folha
  const medidor = document.createElement("canvas").getContext("2d");
  const semAcento = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // cada nó recebe um identificador fixo, para lembrar o que está aberto
  const normalizar = (no, id) => {
    const [texto, filhos] = typeof no === "string" ? [no, []] : no;
    return { id, texto, filhos: filhos.map((f, i) => normalizar(f, id + "." + i)) };
  };
  const ARVORE = TEMAS.map((t, i) => ({ ...normalizar([t.nome, t.filhos], "t" + i), tema: t }));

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
        ramos: ARVORE.map((n) => ({ ...n, cor: n.tema.cor, lado: n.tema.lado, icone: n.tema.icone })),
      };
    }
    const tema = TEMAS[indice];
    const filhos = ARVORE[indice].filhos;
    const metade = Math.ceil(filhos.length / 2);
    const cores = [tema.cor, "#3366ff", "#e8590c", "#5c9400", "#9c36b5", "#0b8f8a"];
    return {
      titulo: tema.titulo,
      icone: tema.icone,
      ramos: filhos.map((f, i) => ({ ...f, cor: cores[i % cores.length], lado: i < metade ? 1 : -1 })),
    };
  }

  function percorrer(nos, visitar, pais = []) {
    nos.forEach((n) => {
      visitar(n, pais);
      percorrer(n.filhos, visitar, pais.concat(n));
    });
  }

  // visão resumida: no mapa completo, temas abertos; em um tema, só os ramos
  function resumido(indice) {
    return new Set(indice < 0 ? ARVORE.map((n) => n.id) : []);
  }

  function tudo(indice) {
    const ids = new Set();
    percorrer(ramosDe(indice).ramos, (n) => { if (n.filhos.length) ids.add(n.id); });
    return ids;
  }

  function desenhar(indice, abertos, achados) {
    const mapa = ramosDe(indice);
    const svg = criar("svg", { xmlns: NS, "font-family": FONTE, role: "group", "aria-label": "Mapa mental: " + mapa.titulo.join(" ") });
    const linhas = criar("g", { fill: "none", "stroke-linecap": "round" }, svg);
    const textos = criar("g", {}, svg);
    const caixa = { x0: -110, x1: 110, y0: -90, y1: 90 };
    const visiveis = (no) => (abertos.has(no.id) ? no.filhos : []);
    const altura = (no) => (visiveis(no).length ? visiveis(no).reduce((s, f) => s + altura(f), 0) + 8 : LINHA);

    const marcar = (x, y) => {
      caixa.x0 = Math.min(caixa.x0, x); caixa.x1 = Math.max(caixa.x1, x);
      caixa.y0 = Math.min(caixa.y0, y); caixa.y1 = Math.max(caixa.y1, y);
    };

    function curva(x1, y1, x2, y2, cor, espessura) {
      const meio = (x1 + x2) / 2;
      criar("path", { d: `M${x1} ${y1}C${meio} ${y1} ${meio} ${y2} ${x2} ${y2}`, stroke: cor, "stroke-width": espessura }, linhas);
    }

    function escrever(texto, x, y, tamanho, peso, cor, pai = textos) {
      const el = criar("text", { x, y, "text-anchor": "middle", "font-size": tamanho, "font-weight": peso, fill: cor, "xml:space": "preserve" }, pai);
      el.textContent = texto;
    }

    // grupo clicável de um nó: texto, destaque da busca e o botão de abrir ou fechar
    function grupo(no, x0, x1, y, alturaTexto, cor) {
      const g = criar("g", { "data-no": no.id }, textos);
      const esquerda = Math.min(x0, x1), w = Math.abs(x1 - x0);
      if (achados.has(no.id)) {
        criar("rect", { x: esquerda, y: y - alturaTexto - 4, width: w, height: alturaTexto, rx: 6, fill: "#ffe27a", class: "achado" }, g);
      }
      if (no.filhos.length) {
        g.setAttribute("class", "no");
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-expanded", String(abertos.has(no.id)));
        g.setAttribute("aria-label", no.texto);
        criar("rect", { x: esquerda - 4, y: y - alturaTexto - 6, width: w + 8, height: alturaTexto + 14, fill: "transparent" }, g);
      }
      return {
        g,
        // quadradinho com − (aberto) ou + (fechado), na ponta da linha
        botao(by) {
          if (!no.filhos.length) return;
          criar("rect", { x: x1 - 8, y: by - 8, width: 16, height: 16, rx: 4, fill: "#ffffff", stroke: cor, "stroke-width": 2 }, g);
          const sinal = `M${x1 - 4} ${by}H${x1 + 4}` + (abertos.has(no.id) ? "" : `M${x1} ${by - 4}V${by + 4}`);
          criar("path", { d: sinal, stroke: cor, "stroke-width": 2, fill: "none" }, g);
        },
      };
    }

    // Desenha um nó (e seus filhos abertos) a partir do ponto (x, y) do pai.
    function ramo(no, nivel, lado, px, py, topo, cor, distancia) {
      const h = altura(no);
      const y = topo + h / 2;
      const tamanho = nivel === 2 ? 18 : 17;
      const peso = no.filhos.length ? 700 : 400;
      const w = largura(no.texto, tamanho, peso) + 22;
      const x0 = px + lado * distancia;
      const x1 = x0 + lado * w;
      const espessura = nivel === 2 ? 6 : nivel === 3 ? 4 : 3;
      curva(px, py, x0, y, cor, espessura);
      criar("path", { d: `M${x0} ${y}H${x1}`, stroke: cor, "stroke-width": espessura }, linhas);
      const alvoNo = grupo(no, x0, x1, y, tamanho + 6, cor);
      escrever(no.texto, (x0 + x1) / 2, y - 9, tamanho, peso, "#1c2433", alvoNo.g);
      alvoNo.botao(y);
      marcar(x1 + lado * 10, y - 28); marcar(x1, y + 10);
      const filhos = visiveis(no);
      let t = y - filhos.reduce((s, f) => s + altura(f), 0) / 2;
      filhos.forEach((f) => {
        ramo(f, nivel + 1, lado, x1, y, t, cor, 46);
        t += altura(f);
      });
    }

    [1, -1].forEach((lado) => {
      const doLado = mapa.ramos.filter((r) => r.lado === lado);
      // cada ramo principal precisa de espaço para o ícone, mesmo com poucos filhos
      const somaFilhos = (r) => visiveis(r).reduce((s, f) => s + altura(f), 0);
      const alturas = doLado.map((r) => Math.max(somaFilhos(r), r.icone ? 112 : 70));
      const total = alturas.reduce((s, a) => s + a, 0) + 22 * (doLado.length - 1);
      let topo = -total / 2;

      doLado.forEach((r, i) => {
        const y = topo + alturas[i] / 2;
        const nome = r.texto.toUpperCase();
        const tamanho = indice < 0 ? 20 : 18;
        const w = largura(nome, tamanho, 700) + 34;
        const x0 = lado * 230;
        const x1 = x0 + lado * w;
        curva(lado * 70, y * 0.08, x0, y, r.cor, 12);
        criar("path", { d: `M${x0} ${y}H${x1}`, stroke: r.cor, "stroke-width": 9 }, linhas);
        const alvoNo = grupo(r, x0, x1, y - 4, tamanho + 6, r.cor);
        escrever(nome, (x0 + x1) / 2, y - 13, tamanho, 700, r.cor, alvoNo.g);
        if (r.icone) escrever(r.icone, (x0 + x1) / 2, y - 43, 38, 400, "#1c2433", alvoNo.g);
        alvoNo.botao(y);
        marcar(x1 + lado * 10, y - (r.icone ? 84 : 40)); marcar(x1, y + 14);

        let t = y - somaFilhos(r) / 2;
        visiveis(r).forEach((f) => {
          ramo(f, 2, lado, x1, y, t, r.cor, 62);
          t += altura(f);
        });
        topo += alturas[i] + 22;
      });
    });

    // Nó central
    criar("rect", { x: -92, y: -80, width: 184, height: 160, rx: 18, fill: "#3366ff" }, textos);
    escrever(mapa.icone, 0, -16, 48, 400, "#ffffff");
    const menor = Math.min(...mapa.titulo.map((parte) => Math.floor(21 * 165 / Math.max(largura(parte, 21, 700), 1))));
    mapa.titulo.forEach((parte, i) => escrever(parte, 0, 26 + i * 25, Math.min(21, menor), 700, "#ffffff"));

    const margem = 30;
    const dim = { x: caixa.x0 - margem, y: caixa.y0 - margem, w: caixa.x1 - caixa.x0 + margem * 2, h: caixa.y1 - caixa.y0 + margem * 2 };
    svg.setAttribute("viewBox", `${dim.x} ${dim.y} ${dim.w} ${dim.h}`);
    return { svg, dim };
  }

  const alvo = document.getElementById("mapa");
  const filtros = document.getElementById("filtros");
  const campo = document.getElementById("procurar");
  const contagem = document.getElementById("achados");
  const estudar = document.getElementById("estudar");
  const memoria = new Map();   // o que está aberto em cada visão
  let atual = null;
  let escala = 1;
  let escolhido = -1;
  let abertos;
  let achados = new Set();

  function aplicarEscala() {
    atual.svg.setAttribute("width", atual.dim.w * escala);
    atual.svg.setAttribute("height", atual.dim.h * escala);
  }

  // posição do nó central dentro da caixa, para centralizar a vista nele
  function centralizar() {
    alvo.scrollLeft = -atual.dim.x * escala - alvo.clientWidth / 2;
    alvo.scrollTop = -atual.dim.y * escala - alvo.clientHeight / 2;
  }

  function ajustar() {
    escala = Math.min(1.15, (alvo.clientWidth - 4) / atual.dim.w);
    // em telas pequenas, mantém o texto legível e deixa arrastar
    escala = Math.max(escala, 0.55);
    aplicarEscala();
    centralizar();
  }

  function redesenhar() {
    atual = desenhar(escolhido, abertos, achados);
    alvo.replaceChildren(atual.svg);
    aplicarEscala();
  }

  const elementoDe = (id) => alvo.querySelector(`[data-no="${id}"]`);

  // abre ou fecha um nó sem tirá-lo do lugar na tela
  function alternar(id, focar) {
    const antes = elementoDe(id).getBoundingClientRect();
    if (abertos.has(id)) abertos.delete(id);
    else abertos.add(id);
    redesenhar();
    const el = elementoDe(id);
    const depois = el.getBoundingClientRect();
    alvo.scrollLeft += depois.left - antes.left;
    alvo.scrollTop += depois.top - antes.top;
    if (focar) el.focus({ preventScroll: true });
  }

  function mostrar(indice) {
    escolhido = indice;
    abertos = memoria.get(indice) || (indice < 0 ? resumido(indice) : tudo(indice));
    memoria.set(indice, abertos);
    campo.value = "";
    achados = new Set();
    contagem.textContent = "";
    escala = 1;
    redesenhar();
    [...filtros.children].forEach((b, i) => b.classList.toggle("ativo", i - 1 === indice));
    estudar.hidden = indice < 0;
    if (indice >= 0) estudar.href = "estudos.html#" + TEMAS[indice].estudo;
    ajustar();
  }

  function procurar() {
    const termo = semAcento(campo.value.trim());
    achados = new Set();
    abertos = new Set(memoria.get(escolhido));
    if (termo) {
      percorrer(ramosDe(escolhido).ramos, (n, pais) => {
        if (!semAcento(n.texto).includes(termo)) return;
        achados.add(n.id);
        pais.forEach((p) => abertos.add(p.id));
      });
      contagem.textContent = achados.size === 1 ? "1 resultado" : achados.size + " resultados";
    } else {
      abertos = memoria.get(escolhido);
      contagem.textContent = "";
    }
    redesenhar();
    const primeiro = alvo.querySelector(".achado");
    if (!primeiro) { centralizar(); return; }
    const r = primeiro.getBoundingClientRect(), c = alvo.getBoundingClientRect();
    alvo.scrollLeft += r.left + r.width / 2 - c.left - c.width / 2;
    alvo.scrollTop += r.top + r.height / 2 - c.top - c.height / 2;
  }

  ["Mapa completo", ...TEMAS.map((t) => t.nome)].forEach((nome, i) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = nome;
    botao.addEventListener("click", () => mostrar(i - 1));
    filtros.appendChild(botao);
  });

  function definir(conjunto) {
    campo.value = "";
    achados = new Set();
    contagem.textContent = "";
    abertos = conjunto;
    memoria.set(escolhido, abertos);
    redesenhar();
    ajustar();
  }

  document.getElementById("expandir").addEventListener("click", () => definir(tudo(escolhido)));
  document.getElementById("recolher").addEventListener("click", () => definir(resumido(escolhido)));
  document.getElementById("mais").addEventListener("click", () => { escala = Math.min(escala * 1.2, 3); aplicarEscala(); });
  document.getElementById("menos").addEventListener("click", () => { escala = Math.max(escala / 1.2, 0.15); aplicarEscala(); });
  document.getElementById("ajustar").addEventListener("click", ajustar);
  campo.addEventListener("input", procurar);

  alvo.addEventListener("click", (e) => {
    const no = e.target.closest(".no");
    if (no) alternar(no.dataset.no);
  });
  alvo.addEventListener("keydown", (e) => {
    if ((e.key !== "Enter" && e.key !== " ") || !e.target.classList.contains("no")) return;
    e.preventDefault();
    alternar(e.target.dataset.no, true);
  });

  // Baixar como imagem
  document.getElementById("baixar").addEventListener("click", () => {
    const copia = atual.svg.cloneNode(true);
    // dobro da resolução, sem passar do tamanho que o navegador consegue gerar
    const fator = Math.min(2, Math.sqrt(60e6 / (atual.dim.w * atual.dim.h)));
    copia.setAttribute("width", Math.round(atual.dim.w * fator));
    copia.setAttribute("height", Math.round(atual.dim.h * fator));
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
      const sufixo = escolhido < 0 ? "completo" : semAcento(TEMAS[escolhido].nome).replace(/[^a-z0-9]+/g, "-");
      link.download = "mapa-mental-logica-" + sufixo + ".png";
      link.href = tela.toDataURL("image/png");
      link.click();
    };
    imagem.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(copia));
  });

  // Arrastar com o mouse (no celular a rolagem por toque já funciona)
  let inicio = null;
  alvo.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest(".no")) return;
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
