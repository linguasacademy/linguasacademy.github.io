#!/usr/bin/env python3
"""Versionado automático de los recursos del sitio (sexta auditoría, 9.3).

Lo llama «Publicar» sobre la copia que se despliega (_site), nunca sobre el repositorio:
nadie tiene que volver a subir «?v=» a mano.

    python3 herramientas/versionar.py _site               reescribe las versiones en _site
    python3 herramientas/versionar.py _site --comprobar   solo comprueba que estén al día (sale con 1 si no)

Qué hace:
  · En cada .html, todo src/href local que lleve «?v=…» pasa a «?v=<huella>»: los 10 primeros
    caracteres del SHA-1 del archivo al que apunta. Dos páginas que cargan el mismo archivo piden así
    siempre la misma versión, y la versión cambia solo cuando cambia el contenido.
  · En los .js, las cadenas completas 'ruta.js?v=…' o 'ruta.css?v=…' reciben la huella del archivo.
    Las que se arman con una variable ('…?v=' + VERSION) no se tocan.
  · En assets/practica.js, VERSION (con la que se piden practica/datos/*.js) pasa a ser la huella
    de practica/datos/*.js y assets/tareas.js (los que se piden con ella).
  · En assets/abrir.js, VERSION_VIVO pasa a ser la huella de vivo.js.
Primero se reescriben los .js (pueden apuntar unos a otros) y después los .html, con las huellas de
los .js ya reescritos.
"""

from __future__ import annotations

import hashlib
import re
import sys
from pathlib import Path

HUELLA = 10
REF_HTML = re.compile(r'''(?P<attr>\b(?:src|href)=)(?P<q>["'])(?P<ruta>[^"'?#:]+?)\?v=[^"'#]*(?P=q)''')
REF_JS = re.compile(r'''(?P<q>['"])(?P<ruta>(?:\./)?[A-Za-z0-9_./-]+\.(?:js|css))\?v=[A-Za-z0-9_.-]+(?P=q)''')
VERSION_PRACTICA = re.compile(r"(var VERSION = ')[^']*(';)")
VERSION_VIVO = re.compile(r"((?:const|let|var) VERSION_VIVO = ')[^']*(';)")
FUERA = {".git", "tests", "node_modules", "_site", ".github", ".claude", ".githooks"}


def huella_archivo(p: Path) -> str:
    return hashlib.sha1(p.read_bytes()).hexdigest()[:HUELLA]


def huella_conjunto(raiz: Path, rutas: list[Path]) -> str:
    h = hashlib.sha1()
    for p in rutas:
        h.update(p.relative_to(raiz).as_posix().encode() + b"\0" + p.read_bytes())
    return h.hexdigest()[:HUELLA]


def destino(raiz: Path, base: Path, ruta: str) -> Path | None:
    """El archivo local al que apunta una ruta, o None si no es local o no existe."""
    if ruta.startswith(("//", "data:", "mailto:", "tel:", "javascript:")):
        return None
    p = (raiz / ruta.lstrip("/")) if ruta.startswith("/") else (base / ruta)
    try:
        p = p.resolve()
        p.relative_to(raiz)
    except (ValueError, OSError):
        return None
    return p if p.is_file() else None


def reescribir_js(raiz: Path, js: Path, texto: str) -> str:
    def cambio(m: re.Match) -> str:
        # las rutas que pide un .js se resuelven desde la página (la raíz del sitio)
        p = destino(raiz, raiz, m.group("ruta"))
        return m.group(0) if p is None else f'{m.group("q")}{m.group("ruta")}?v={huella_archivo(p)}{m.group("q")}'

    nuevo = REF_JS.sub(cambio, texto)
    rel = js.relative_to(raiz).as_posix()
    if rel == "assets/practica.js" and (raiz / "practica" / "datos").is_dir():
        # VERSION sirve para practica/datos/*.js y para assets/tareas.js: la huella es la de todos ellos
        conjunto = sorted((raiz / "practica" / "datos").rglob("*.js")) + [p for p in [raiz / "assets" / "tareas.js"] if p.is_file()]
        nuevo = VERSION_PRACTICA.sub(lambda m: m.group(1) + huella_conjunto(raiz, conjunto) + m.group(2), nuevo, count=1)
    if rel != "vivo.js" and (raiz / "vivo.js").is_file():
        nuevo = VERSION_VIVO.sub(lambda m: m.group(1) + huella_archivo(raiz / "vivo.js") + m.group(2), nuevo)
    return nuevo


def reescribir_html(raiz: Path, html: Path, texto: str) -> str:
    def cambio(m: re.Match) -> str:
        p = destino(raiz, html.parent, m.group("ruta"))
        return m.group(0) if p is None else f'{m.group("attr")}{m.group("q")}{m.group("ruta")}?v={huella_archivo(p)}{m.group("q")}'

    return REF_HTML.sub(cambio, texto)


def archivos(raiz: Path, ext: str) -> list[Path]:
    return sorted(p for p in raiz.rglob(f"*{ext}") if not (set(p.relative_to(raiz).parts[:-1]) & FUERA))


def versionar(raiz: Path, escribir: bool) -> list[str]:
    """Los archivos que cambian (o cambiarían, si escribir=False)."""
    cambiados: list[str] = []
    for _ in range(5):  # varias vueltas: un .js puede apuntar a otro .js
        hubo = False
        for js in archivos(raiz, ".js"):
            viejo = js.read_text(encoding="utf-8")
            nuevo = reescribir_js(raiz, js, viejo)
            if nuevo != viejo:
                hubo = True
                rel = js.relative_to(raiz).as_posix()
                if rel not in cambiados:
                    cambiados.append(rel)
                if escribir:
                    js.write_text(nuevo, encoding="utf-8")
        if not hubo or not escribir:
            break
    for html in archivos(raiz, ".html"):
        viejo = html.read_text(encoding="utf-8")
        nuevo = reescribir_html(raiz, html, viejo)
        if nuevo != viejo:
            cambiados.append(html.relative_to(raiz).as_posix())
            if escribir:
                html.write_text(nuevo, encoding="utf-8")
    return cambiados


def versiones_distintas(raiz: Path) -> dict[str, set[str]]:
    """Recursos que las páginas piden con más de una versión."""
    vistas: dict[str, set[str]] = {}
    for html in archivos(raiz, ".html"):
        for m in re.finditer(r'''\b(?:src|href)=["']([^"'?#:]+)\?v=([^"'#]*)["']''', html.read_text(encoding="utf-8")):
            p = destino(raiz, html.parent, m.group(1))
            if p is not None:
                vistas.setdefault(p.relative_to(raiz).as_posix(), set()).add(m.group(2))
    return {k: v for k, v in vistas.items() if len(v) > 1}


def main(argv: list[str]) -> int:
    args = [a for a in argv if not a.startswith("--")]
    if len(args) != 1:
        print(__doc__)
        return 2
    raiz = Path(args[0]).resolve()
    if not (raiz / "index.html").is_file():
        print(f"{raiz} no parece la raíz del sitio (falta index.html)", file=sys.stderr)
        return 2
    if "--comprobar" in argv:
        pendientes = versionar(raiz, escribir=False)
        distintas = versiones_distintas(raiz)
        for f in pendientes:
            print(f"  - versión desactualizada en {f}", file=sys.stderr)
        for f, v in sorted(distintas.items()):
            print(f"  - {f} se pide con versiones distintas: {sorted(v)}", file=sys.stderr)
        if pendientes or distintas:
            return 1
        print("[OK] versiones de los recursos al día: huella del contenido, la misma en todas las páginas")
        return 0
    cambiados = versionar(raiz, escribir=True)
    print(f"[OK] versiones por huella de contenido en {len(cambiados)} archivos")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
