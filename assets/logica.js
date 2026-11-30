/* Motor de lógica proposicional: lê uma fórmula e monta a tabela-verdade. */
(function (global) {
  "use strict";

  // Do operador "mais fraco" para o "mais forte" (ordem de precedência).
  const SIMBOLO = { nao: "¬", e: "∧", ou: "∨", xou: "⊻", nand: "↑", nor: "↓", cond: "→", bicond: "↔" };

  function separar(texto) {
    const regras = [
      [/^\s+/, null],
      [/^(<->|<=>|↔)/, "bicond"],
      [/^(->|=>|→)/, "cond"],
      [/^(⊻|\bxor\b)/i, "xou"],
      [/^↑/, "nand"],
      [/^↓/, "nor"],
      [/^[01]/, "const"],
      [/^(¬|~|!)/, "nao"],
      [/^(∧|\^|&&|&)/, "e"],
      [/^(∨|\|\||\||v)/i, "ou"],
      [/^\(/, "abre"],
      [/^\)/, "fecha"],
      [/^[abpqrstuABPQRSTU]/, "var"],
    ];
    const pecas = [];
    let resto = texto;
    while (resto.length) {
      const regra = regras.find(([exp]) => exp.test(resto));
      if (!regra) throw new Error('Não entendi o símbolo "' + resto[0] + '". Use as letras p, q, r, s, t, u e os botões.');
      const achado = resto.match(regra[0])[0];
      if (regra[1]) pecas.push({ tipo: regra[1], valor: achado });
      resto = resto.slice(achado.length);
    }
    return pecas;
  }

  function analisar(texto) {
    const pecas = separar(texto);
    let i = 0;
    const olhar = () => (pecas[i] ? pecas[i].tipo : null);

    function binario(operadores, proximo) {
      let no = proximo();
      while (operadores.includes(olhar())) {
        const op = pecas[i++].tipo;
        no = { op, a: no, b: proximo() };
      }
      return no;
    }
    const bicondicional = () => binario(["bicond"], condicional);
    function condicional() {
      const a = disjuncao();
      if (olhar() !== "cond") return a;
      i++;
      return { op: "cond", a, b: condicional() };
    }
    const disjuncao = () => binario(["ou", "xou", "nand", "nor"], conjuncao);
    const conjuncao = () => binario(["e"], unario);
    function unario() {
      if (olhar() === "nao") { i++; return { op: "nao", a: unario() }; }
      if (olhar() === "abre") {
        i++;
        const dentro = bicondicional();
        if (olhar() !== "fecha") throw new Error("Faltou fechar um parêntese.");
        i++;
        return dentro;
      }
      if (olhar() === "var") return { op: "var", nome: pecas[i++].valor };
      if (olhar() === "const") return { op: "const", valor: pecas[i++].valor };
      throw new Error("A fórmula está incompleta.");
    }

    if (!pecas.length) throw new Error("Digite uma fórmula, por exemplo: p → q");
    const arvore = bicondicional();
    if (i < pecas.length) throw new Error("Tem algo sobrando na fórmula. Confira os operadores e parênteses.");
    return arvore;
  }

  function escrever(no, dentro) {
    if (no.op === "var") return no.nome;
    if (no.op === "const") return no.valor;
    if (no.op === "nao") return SIMBOLO.nao + escrever(no.a, true);
    const texto = escrever(no.a, true) + " " + SIMBOLO[no.op] + " " + escrever(no.b, true);
    return dentro ? "(" + texto + ")" : texto;
  }

  function calcular(no, valores) {
    if (no.op === "var") return valores[no.nome];
    if (no.op === "const") return no.valor === "1";
    const a = calcular(no.a, valores);
    if (no.op === "nao") return !a;
    const b = calcular(no.b, valores);
    switch (no.op) {
      case "e": return a && b;
      case "ou": return a || b;
      case "xou": return a !== b;
      case "nand": return !(a && b);
      case "nor": return !(a || b);
      case "cond": return !a || b;
      default: return a === b;
    }
  }

  function tabela(formula) {
    const arvore = analisar(formula);
    const variaveis = new Set();
    const colunas = new Map(); // subfórmulas, das menores para as maiores
    (function visitar(no) {
      if (no.op === "var") { variaveis.add(no.nome); return; }
      if (no.op === "const") return;
      visitar(no.a);
      if (no.b) visitar(no.b);
      colunas.set(escrever(no, false), no);
    })(arvore);

    const nomes = [...variaveis].sort();
    const linhas = [];
    const total = 2 ** nomes.length;
    for (let n = 0; n < total; n++) {
      const valores = {};
      nomes.forEach((nome, k) => { valores[nome] = !((n >> (nomes.length - 1 - k)) & 1); });
      linhas.push([
        ...nomes.map((nome) => valores[nome]),
        ...[...colunas.values()].map((no) => calcular(no, valores)),
      ]);
    }
    const finais = linhas.map((l) => l[l.length - 1]);
    const classe = finais.every(Boolean) ? "Tautologia" : finais.some(Boolean) ? "Contingência" : "Contradição";
    return { cabecalho: [...nomes, ...colunas.keys()], linhas, classe };
  }

  function html(dados) {
    const th = dados.cabecalho.map((c) => "<th>" + c + "</th>").join("");
    const tr = dados.linhas
      .map((l) => "<tr>" + l.map((x) => '<td class="' + (x ? "v" : "f") + '">' + (x ? "V" : "F") + "</td>").join("") + "</tr>")
      .join("");
    return '<div class="rolagem"><table class="verdade"><thead><tr>' + th + "</tr></thead><tbody>" + tr + "</tbody></table></div>";
  }

  global.Logica = { tabela, html };
  if (typeof module !== "undefined") module.exports = global.Logica;
})(typeof window !== "undefined" ? window : globalThis);
