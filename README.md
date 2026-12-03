# Lógica Matemática

Site da disciplina **MAT018 – Lógica Matemática** (Fatec Cotia, Ciência de Dados).

- Aluno: Victor Rafael de Oliveira Dias
- Professor: Luciano Octavio Condori Huanca

**Site no ar:** https://victorrafaeldias.github.io/logica-matematica/

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Início com 10 vídeos do YouTube |
| `estudos.html` | Assuntos das aulas, gerador de tabela-verdade e circuitos |
| `listas.html` | Listas de exercícios resolvidas (lógica e matemática) |
| `tabelas.html` | Conectivos, tabelas-verdade e gerador |
| `mapa-mental.html` | Mapa mental das tabelas-verdade e leis lógicas (folha única, com PDF) |
| `fatec.html` | Fatec Cotia, curso e disciplina |
| `sobre.html` | Sobre o aluno |

HTML, CSS e JavaScript puros, sem instalação. Para ver no computador, rode na pasta:

```powershell
python -m http.server 8000
```

e abra `http://localhost:8000`. (Abrindo o arquivo direto, o YouTube pode recusar os vídeos.)

## PDFs para imprimir

Os arquivos da pasta `pdf/` são gerados a partir das páginas. Depois de mudar o conteúdo, rode:

```powershell
python gerar-pdfs.py
```
