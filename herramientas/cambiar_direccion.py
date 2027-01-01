#!/usr/bin/env python3
"""Cambia la dirección del sitio en la copia que se publica (nunca en el repositorio).

Uso: python3 herramientas/cambiar_direccion.py _site https://linguasacademy.com
Enlaces de tareas y prácticas, canonical, hreflang, mapa del sitio y robots. Va antes de versionar.py.
"""
import re
import sys
from pathlib import Path

VIEJA = "https://linguasacademy.github.io"


def main(argv):
    if len(argv) != 2 or not re.fullmatch(r"https://[a-z0-9.-]+", argv[1]):
        print(__doc__); return 2
    raiz, nueva, n = Path(argv[0]), argv[1], 0
    if not (raiz / "index.html").is_file() or (raiz / ".git").exists():
        print("No es la copia del sitio:", raiz); return 2
    for p in raiz.rglob("*"):
        if p.suffix in (".html", ".js", ".mjs", ".css", ".xml", ".txt", ".json") and p.is_file():
            b = p.read_bytes()
            c = b.replace(VIEJA.encode(), nueva.encode())
            if p.suffix == ".html":   # también donde se nombra sin https:// (política de privacidad)
                c = c.replace(b"linguasacademy.github.io", nueva[8:].encode())
            if c != b:
                p.write_bytes(c); n += 1
    print(f"[OK] {n} archivos apuntan a {nueva}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
