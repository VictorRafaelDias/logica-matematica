"""Gera de novo os PDFs de estudo. Rode depois de mudar o conteúdo:

    python gerar-pdfs.py

Precisa do Edge ou do Chrome.
"""
import pathlib
import subprocess
import sys
import tempfile

SITE = pathlib.Path(__file__).resolve().parent
SAIDA = SITE / "pdf"
PARTES = ["estudos", "tabelas", "listas"]
NAVEGADORES = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]


def main():
    navegador = next((n for n in NAVEGADORES if pathlib.Path(n).exists()), None)
    if not navegador:
        sys.exit("Não encontrei o Edge nem o Chrome.")
    SAIDA.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as perfil:
        for pagina in PARTES:
            pdf = SAIDA / f"{pagina}.pdf"
            pdf.unlink(missing_ok=True)
            subprocess.run([
                navegador, "--headless=new", "--disable-gpu", "--no-first-run",
                f"--user-data-dir={perfil}", "--no-pdf-header-footer",
                "--virtual-time-budget=20000", f"--print-to-pdf={pdf}",
                (SITE / f"{pagina}.html").as_uri() + "?imprimir",
            ], check=True, capture_output=True, timeout=180)
            print(f"{pdf.name}: {pdf.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
