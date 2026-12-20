#!/usr/bin/env python3
"""Tablero siempre al 100 %: tablero-ajustes.js no aplica zoom, escala ni encogido (regla de Arley, v13 §0.6).

Antes (fase 6) la lámina crecía con la ventana; Arley lo prohibió. Esta prueba ahora comprueba lo contrario:
en todos los tamaños el zoom de la lámina es 1, no hay desborde a lo ancho y el zoom del navegador se respeta.
Texto original de la fase 6, como historial:

Uso: python3 tests/e2e/ajuste_navegador.py
Solo en los tableros que lo piden (<body data-ajuste="pantalla">, los hechos con la plantilla nueva):
en computador (desde 1024 px de ancho) la lámina (#lamina) crece con la ventana, como una diapositiva:
zoom = mín(ancho/1366, alto/660), entre 1 y 1,6. Nunca encoge, y respeta el zoom del navegador (Ctrl +):
si la persona agranda, el tablero agranda. En celular y tableta no se toca.
Los tableros ya publicados (sin data-ajuste) no cambian: podrían tener actividades de arrastrar.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
try:
    from playwright.sync_api import sync_playwright
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

# La estructura común de los tableros (plantilla v6): #app > #top, #lado, #escena > #lamina
TABLERO = """<!doctype html><html><head><style>
html,body{height:100%;margin:0}body{overflow:hidden}
#app{display:grid;grid-template-columns:272px 1fr;height:100%}
#top{position:fixed;top:0;left:0;right:0;height:40px}
#lado{grid-row:1}#escena{overflow:auto;padding:52px 14px 12px}
#lamina{min-height:500px}
@media (max-width:899px){#app{grid-template-columns:1fr}#lado{display:none}}
</style></head><body data-ajuste="pantalla"><div id="app"><header id="top"></header><aside id="lado"></aside>
<main id="escena"><div class="lamina" id="lamina"><h1>Tablero</h1></div></main></div></body></html>"""

CASOS = [  # (ancho, alto, zoom esperado, tolerancia)
    (1366, 768, 1.0, 0.001),
    (1366, 650, 1.0, 0.001),   # portátil común: la ventana útil es más baja que la pantalla
    (1920, 1080, 1.0, 0.001),
    (1920, 950, 1.0, 0.001),
    (2560, 1440, 1.0, 0.001),
    (1280, 650, 1.0, 0.001),   # nunca encoge
    (1024, 500, 1.0, 0.001),
    (390, 844, 1.0, 0.001),
]


def main() -> int:
    fallos = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        for w, h, esperado, tol in CASOS:
            page = b.new_page(viewport={"width": w, "height": h})
            page.set_content(TABLERO)
            page.add_script_tag(path=str(ROOT / "assets" / "tablero-ajustes.js"))
            page.wait_for_timeout(150)
            z = page.evaluate("parseFloat(getComputedStyle(document.getElementById('lamina')).zoom || '1')")
            if abs(z - esperado) > tol:
                fallos.append(f"{w}×{h}: zoom {z:.3f}, se esperaba {esperado}")
            # sin desborde horizontal: la lámina cabe en #escena
            sobra = page.evaluate("(() => { const e = document.getElementById('escena'); return e.scrollWidth - e.clientWidth; })()")
            if sobra > 0 or page.evaluate("document.documentElement.scrollWidth") > w:
                fallos.append(f"{w}×{h}: la lámina se desborda a lo ancho ({sobra}px)")
            # al cambiar el tamaño de la ventana, se recalcula
            if (w, h) == (1366, 768):
                page.set_viewport_size({"width": 2560, "height": 1440})
                page.wait_for_timeout(200)
                z2 = page.evaluate("parseFloat(getComputedStyle(document.getElementById('lamina')).zoom || '1')")
                if abs(z2 - 1.0) > 0.001:
                    fallos.append(f"al agrandar la ventana: zoom {z2:.3f}, se esperaba 1 (sin zoom)")
            page.close()
        # Ctrl + del navegador: baja la ventana en píxeles CSS y sube devicePixelRatio en la misma proporción;
        # el tablero no debe deshacer el zoom de la persona
        page = b.new_page(viewport={"width": 1920, "height": 1080})
        page.set_content(TABLERO)
        page.add_script_tag(path=str(ROOT / "assets" / "tablero-ajustes.js"))
        page.evaluate("Object.defineProperty(window, 'devicePixelRatio', {get: () => 1.25, configurable: true})")
        page.set_viewport_size({"width": 1536, "height": 864})
        page.wait_for_timeout(200)
        z = page.evaluate("parseFloat(getComputedStyle(document.getElementById('lamina')).zoom || '1')")
        if abs(z - 1.0) > 0.001:
            fallos.append(f"con Ctrl + (125 %): zoom {z:.3f}, se esperaba 1 (agranda el navegador, no el tablero)")
        page.close()
        # un tablero publicado sin data-ajuste no cambia
        page = b.new_page(viewport={"width": 2560, "height": 1440})
        page.set_content(TABLERO.replace(' data-ajuste="pantalla"', ''))
        page.add_script_tag(path=str(ROOT / "assets" / "tablero-ajustes.js"))
        page.wait_for_timeout(150)
        z = page.evaluate("parseFloat(getComputedStyle(document.getElementById('lamina')).zoom || '1')")
        if z != 1:
            fallos.append(f"tablero sin data-ajuste: zoom {z}, debe quedar en 1")
        page.close()
        # un tablero sin #lamina no debe romper nada
        page = b.new_page(viewport={"width": 1920, "height": 1080})
        page.set_content("<!doctype html><html><body data-ajuste='pantalla'><main id='escena' data-x><p>sin lámina</p></main></body></html>")
        errores = []
        page.on("pageerror", lambda e: errores.append(str(e)))
        page.add_script_tag(path=str(ROOT / "assets" / "tablero-ajustes.js"))
        page.wait_for_timeout(150)
        if errores:
            fallos.append(f"tablero sin #lamina: {errores}")
        b.close()
    if fallos:
        print("FALLA:\n  " + "\n  ".join(fallos))
        return 1
    print("OK: el tablero se ve siempre al 100 % (sin zoom)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
