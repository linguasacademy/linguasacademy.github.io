#!/usr/bin/env python3
"""22-dic: en tablet (1024×768) una frase que no parte línea no puede quedar cortada por el borde de la hoja.

En tablet horizontal el motor intenta dos hojas lado a lado y, si una no cabe a lo alto, las apila. Faltaba mirar el
ancho: en a1-en-el-cafe y a2-en-el-medico (página de gramática) y en a2-hay-que-subir-despacio las frases con
white-space:nowrap se salían por la derecha y quedaban cortadas. Ahora esa página también se apila.
Con frases cortas las dos hojas siguen lado a lado. Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import practica_navegador as pn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)


def html(frases):
    filas = "".join('<div class="frase">%s <button class="op" data-g="g%d" data-ok>es</button><button class="op" data-g="g%d">son</button> %s</div>' % (a, i, i, b)
                    for i, (a, b) in enumerate(frases))
    return """<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gramática</title><link rel="stylesheet" href="assets/libro.css">
<style>.d2 .lista2 .frase{flex-wrap:nowrap;white-space:nowrap;gap:6px}</style></head><body>
<div id="barra"><b id="tablero-ok">Lingua's Academy · Gramática</b><span id="cuenta">1 / 1</span>
<div class="der"><span id="vivo" hidden></span><button id="reini" type="button">Reiniciar página</button>
<div id="lenguas"><button data-l="es" class="on">ES</button><button data-l="en">EN</button><button data-l="pt">PT</button></div></div></div>
<main id="mesa"><button class="flecha" id="ant" aria-label="Anterior">‹</button>
<section class="doble d2 activa"><div class="pag izq"><h2 class="seccion t" data-en="Grammar" data-pt="Gramática">Gramática</h2>
<div class="ej"><p class="ej-t"><span class="num">1</span><b class="t" data-en="Choose." data-pt="Escolha.">Elige.</b></p><div class="lista2">%s</div></div></div>
<div class="pag der"><div class="ej"><p class="t" data-en="Answer." data-pt="Responda.">Responde.</p></div></div></section>
<button class="flecha" id="sig" aria-label="Siguiente">›</button></main>
<div id="velo"><div id="vent"><b id="vt"></b><span id="vs"></span></div></div>
<script>window.LIBRO = { gl: {} };</script><script src="vivo.js"></script><script src="assets/libro.js"></script></body></html>""" % filas


MIDE = """() => { const s = document.querySelector('section.activa'); let sale = 0;
  for (const pg of s.querySelectorAll('.pag')) { const p0 = pg.getBoundingClientRect();
    for (const e of pg.querySelectorAll('.frase, .frase *')) { const r = e.getBoundingClientRect(); if (r.width) sale = Math.max(sale, r.right - p0.right, p0.left - r.left); } }
  return { apilar: document.documentElement.classList.contains('apilar'), sale: sale, sw: document.scrollingElement.scrollWidth, ancho: innerWidth }; }"""

LARGAS = [("¿Cuánto", "las dos empanadas de la carta?"), ("El jugo de mora y el buñuelo", "siete mil pesos."), ("¿", "tres mil pesos?"), ("No, no", "así.")]
CORTAS = [("¿Cuánto", "?"), ("Sí,", "."), ("No", "."), ("¿", "?")]


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for nombre, frases, apila in (("largas", LARGAS, True), ("cortas", CORTAS, False)):
                ctx = b.new_context(viewport={"width": 1024, "height": 768}, has_touch=True, locale="es-CO")
                ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
                ctx.route("**/__corte.html", lambda r, _p=None, f=frases: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=html(f)))
                page = ctx.new_page()
                page.goto(base + "/__corte.html")
                expect(page.locator("#cuenta")).to_contain_text("1 / 1")
                for lengua in ("es", "en", "pt"):
                    page.locator(f"#lenguas [data-l={lengua}]").click()
                    page.wait_for_timeout(400)
                    m = page.evaluate(MIDE)
                    donde = f"frases {nombre}, 1024×768, {lengua}"
                    if "--ver" in sys.argv: print(donde, m)
                    assert m["sale"] <= 2, f"{donde}: una frase queda cortada por el borde de la hoja ({m['sale']:.0f} px)"
                    assert m["apilar"] == apila, f"{donde}: {'debía apilarse' if apila else 'debía seguir en dos hojas'}"
                    assert m["sw"] <= m["ancho"] + 1, f"{donde}: desborde lateral"
                ctx.close()
            b.close()
    finally:
        httpd.shutdown()
    print("OK corte_tablet: frases largas apiladas sin corte; frases cortas en dos hojas")


if __name__ == "__main__":
    main()
