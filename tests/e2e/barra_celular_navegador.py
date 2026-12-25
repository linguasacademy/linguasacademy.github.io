#!/usr/bin/env python3
"""Auditoría del 22-dic (4.2): la cabecera del tablero en el celular.

A 320, 360, 390 y 430 px: «Reiniciar página» es un icono que no se desborda y conserva su nombre para el lector
de pantalla; la sección («1 / 3») y las tres lenguas se ven enteras, sin montarse ni salirse; nada desborda a los
lados. A 768 y 1280 px la cabecera queda como estaba: el botón con su texto en una línea y las mismas medidas. A 1024
horizontal es la misma de 1280, a escala (25-dic: libro.js, escalar()).
Sale con 77 si no hay Playwright.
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

HTML = """<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>En el café</title><link rel="stylesheet" href="assets/libro.css"></head><body>
<div id="barra"><b id="tablero-ok">Lingua's Academy · En el café</b><span id="cuenta">1 / 9</span>
<div class="der"><span id="vivo" hidden></span><button id="reini" type="button">Reiniciar página</button>
<div id="lenguas"><button data-l="es" class="on">ES</button><button data-l="en">EN</button><button data-l="pt">PT</button></div></div></div>
<main id="mesa"><button class="flecha" id="ant" aria-label="Anterior">‹</button>
<section class="doble activa" data-n="1"><div class="ej"><p class="t">¿Qué pides?</p><button class="op" data-g="1" data-ok>un café</button></div></section>
<section class="doble" data-n="2"><div class="ej"><p class="t">Marca.</p></div></section>
<button class="flecha" id="sig" aria-label="Siguiente">›</button></main>
<div id="velo"><div id="vent"><b id="vt"></b><span id="vs"></span></div></div>
<script>window.LIBRO = { gl: {} };</script><script src="vivo.js"></script><script src="assets/libro.js"></script></body></html>"""

MIDE = """() => { const q = s => document.querySelector(s), r = e => { const x = e.getBoundingClientRect(); return { l: x.left, r: x.right, t: x.top, b: x.bottom, w: x.width, h: x.height }; };
  const R = q('#reini');
  return { s: window.LA_ESC.s, barra: r(q('#barra')), titulo: r(q('#barra > b')), cuenta: r(q('#cuenta')), reini: r(R),
    lenguas: [...document.querySelectorAll('#lenguas button')].map(r), ancho: innerWidth, sw: document.scrollingElement.scrollWidth,
    lineas: Math.round(R.scrollHeight / parseFloat(getComputedStyle(R).lineHeight) || 1), icono: getComputedStyle(R).backgroundImage !== 'none',
    sangria: getComputedStyle(R).textIndent }; }"""

# cómo estaba la cabecera en tablet y PC antes de este cambio: [ancho] = (reinicio: izquierda, ancho, alto)
IGUAL = {768: (476, 126, 30), 1024: (982, 126, 30), 1280: (982, 126, 30)}


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for ancho, alto in ((320, 640), (360, 740), (390, 844), (430, 932), (768, 1024), (1024, 768), (1280, 585)):
                ctx = b.new_context(viewport={"width": ancho, "height": alto}, has_touch=ancho < 1100, locale="es-CO")
                ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
                ctx.route("**/__barra.html", lambda r: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=HTML))
                page = ctx.new_page()
                page.goto(base + "/__barra.html")
                expect(page.locator("#cuenta")).to_contain_text("1 / 2")
                m = page.evaluate(MIDE)
                donde = f"{ancho} px"
                # el nombre para el lector de pantalla, en todos los tamaños
                expect(page.get_by_role("button", name="Reiniciar página", exact=True)).to_have_count(1)
                assert m["sw"] <= ancho + 1, f"{donde}: desborde lateral {m['sw']}"
                orden = [m["titulo"], m["cuenta"], m["reini"]] + m["lenguas"]
                for a, c in zip(orden, orden[1:]):
                    assert a["r"] <= c["l"] + 0.5, f"{donde}: dos elementos de la cabecera se montan"
                for e in orden[1:]:
                    assert e["l"] >= 0 and e["r"] <= ancho + 0.5 and e["t"] >= m["barra"]["t"] - 0.5 and e["b"] <= m["barra"]["b"] + 0.5, f"{donde}: algo se sale de la cabecera: {e}"
                assert len(m["lenguas"]) == 3 and all(x["w"] / m["s"] >= 40 for x in m["lenguas"]), f"{donde}: lenguas {m['lenguas']}"
                assert m["cuenta"]["w"] >= 30, f"{donde}: sin sitio para la sección"
                if ancho <= 560:
                    assert m["icono"] and m["reini"]["w"] <= 44 and m["reini"]["h"] >= 32, f"{donde}: el reinicio no es un icono cómodo: {m['reini']}"
                    assert float(m["sangria"].replace("px", "")) < -100, f"{donde}: el texto del reinicio sigue a la vista"
                    assert m["titulo"]["w"] >= 40, f"{donde}: el título se quedó sin sitio ({m['titulo']['w']:.0f} px)"
                    # sigue funcionando: reinicia la página
                    page.locator(".op").click()
                    page.locator("#reini").click()
                    expect(page.locator(".op.ok, .op.mal")).to_have_count(0)
                else:
                    iz, an, al = IGUAL[ancho]
                    assert not m["icono"] and m["lineas"] == 1, f"{donde}: el botón de reinicio cambió"
                    assert tuple(round(m["reini"][k] / m["s"]) for k in ("l", "w", "h")) == (iz, an, al), f"{donde}: la cabecera se movió: {m['reini']}"
                ctx.close()
            b.close()
    finally:
        httpd.shutdown()
    print("OK: cabecera del tablero en 320, 360, 390 y 430 px; igual en tablet y PC")
    return 0


if __name__ == "__main__":
    sys.exit(main())
