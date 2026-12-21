#!/usr/bin/env python3
"""Prueba posterior a cada publicación (sexta auditoría, 9.3 y 9.4).

Compara lo que sirve GitHub Pages con la copia que «Publicar» acaba de desplegar:

    python3 herramientas/comprobar_publicado.py _site [--base https://linguasacademy.github.io] [--espera 600]

  · Cada archivo de texto del sitio (.html, .js, .css, .json, .txt, .xml, .webmanifest) y cada t/*.bin
    debe ser idéntico, byte a byte, en el sitio publicado. Se pide con un parámetro aleatorio para
    saltarse la caché del navegador y del CDN.
  · El inventario publicado debe coincidir con el esperado: los mismos tableros en assets/catalogo.js,
    sus cargadores <nombre>.html, sus t/<nombre>.bin y sus prácticas en practica/indice.js.
GitHub Pages tarda un poco en propagar: se reintenta hasta --espera segundos (600 por omisión).
Sale con 1 si al final algo sigue distinto.
"""

from __future__ import annotations

import random
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

TEXTO = {".html", ".js", ".css", ".json", ".txt", ".xml", ".webmanifest"}


def leer(url: str) -> bytes | None:
    sep = "&" if "?" in url else "?"
    req = urllib.request.Request(f"{url}{sep}comprobar={random.randrange(10**9)}",
                                 headers={"Cache-Control": "no-cache", "User-Agent": "comprobar-publicado"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.read()
    except (urllib.error.URLError, TimeoutError, OSError):
        return None


def esperados(raiz: Path) -> list[Path]:
    out = [p for p in raiz.rglob("*") if p.is_file() and p.suffix in TEXTO]
    out += list((raiz / "t").glob("*.bin"))
    return sorted(out)


def inventario(catalogo: str, indice: str) -> tuple[set[str], set[str]]:
    tableros = {Path(f).stem for f in re.findall(r'"archivo"\s*:\s*"([^"]+)"', catalogo)}
    practicas = set(re.findall(r'"((?:en-|pt-)?[abc][12]-[a-z0-9-]+)"', indice))
    return tableros, practicas


def main(argv: list[str]) -> int:
    args = [a for a in argv if not a.startswith("--")]
    if not args:
        print(__doc__)
        return 2
    raiz = Path(args[0]).resolve()
    base = "https://linguasacademy.github.io"
    espera = 600
    for i, a in enumerate(argv):
        if a == "--base":
            base = argv[i + 1].rstrip("/")
        if a == "--espera":
            espera = int(argv[i + 1])
    archivos = esperados(raiz)
    pendientes = {p.relative_to(raiz).as_posix(): p.read_bytes() for p in archivos}
    limite = time.time() + espera
    while True:
        for rel in list(pendientes):
            if leer(f"{base}/{rel}") == pendientes[rel]:
                del pendientes[rel]
        if not pendientes or time.time() > limite:
            break
        print(f"  … {len(pendientes)} archivos aún distintos; se reintenta en 20 s")
        time.sleep(20)

    errores = [f"{rel}: lo publicado no es igual a lo desplegado" for rel in sorted(pendientes)]

    cat = (raiz / "assets" / "catalogo.js").read_text(encoding="utf-8")
    ind_p = raiz / "practica" / "indice.js"
    ind = ind_p.read_text(encoding="utf-8") if ind_p.is_file() else ""
    tab_e, pra_e = inventario(cat, ind)
    cat_pub = (leer(f"{base}/assets/catalogo.js") or b"").decode("utf-8", "replace")
    ind_pub = (leer(f"{base}/practica/indice.js") or b"").decode("utf-8", "replace")
    tab_p, pra_p = inventario(cat_pub, ind_pub)
    if tab_p != tab_e:
        errores.append(f"tableros publicados {len(tab_p)} ≠ esperados {len(tab_e)}: faltan {sorted(tab_e - tab_p)}, sobran {sorted(tab_p - tab_e)}")
    if pra_p != pra_e:
        errores.append(f"prácticas publicadas {len(pra_p)} ≠ esperadas {len(pra_e)}: faltan {sorted(pra_e - pra_p)}, sobran {sorted(pra_p - pra_e)}")
    for t in sorted(tab_e):
        if leer(f"{base}/{t}.html") is None:
            errores.append(f"{t}.html no responde en el sitio publicado")

    if errores:
        print("\nEl sitio publicado no coincide con lo desplegado:", file=sys.stderr)
        for e in errores:
            print(f"  - {e}", file=sys.stderr)
        return 1
    print(f"[OK] sitio publicado = desplegado: {len(archivos)} archivos idénticos; "
          f"{len(tab_e)} tableros y {len(pra_e)} prácticas en el inventario publicado")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
