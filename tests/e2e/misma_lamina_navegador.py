#!/usr/bin/env python3
"""25-dic: la página del tablero es la misma en toda pantalla (Arley: «así como yo lo veo en mi computador, se viera también
en cualquier dispositivo»).

En PC, Mac, monitor grande y tablet horizontal, cada elemento queda en el mismo sitio y con el mismo tamaño que a 1280×585,
a escala, sin desplazamiento y con los clics en su botón. En celular y tablet vertical las páginas van una debajo de otra con la
letra a su tamaño. Además, en la portada el título no queda debajo de un círculo.
Uso: python3 tests/e2e/misma_lamina_navegador.py [chromium|firefox|webkit]. Sale con 77 si no hay Playwright.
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


# Cada elemento de la página, en px de la lámina (sin la escala) y desde su esquina
LAMINA = """() => { const s = window.LA_ESC.s, m = document.querySelector('#mesa').getBoundingClientRect();
  return { fija: window.LA_ESC.fija, s: s, ancho: innerWidth, alto: innerHeight, sw: document.scrollingElement.scrollWidth, sh: document.scrollingElement.scrollHeight,
    mesa: [m.left, m.top, m.right, m.bottom],
    x: [...document.querySelectorAll('#mesa .activa, #mesa .activa *, #mesa .flecha, #barra *')].map(e => { const r = e.getBoundingClientRect(), b = e.closest('#barra') ? { left: m.left, top: 0 } : m;
      return [(r.left - b.left) / s, (r.top - b.top) / s, r.width / s, r.height / s]; }) }; }"""
APILADA = """() => { const p = [...document.querySelectorAll('.activa .pag')].map(e => e.getBoundingClientRect());
  return { fija: window.LA_ESC.fija, debajo: p[1].top >= p[0].bottom - 1, sw: document.scrollingElement.scrollWidth, ancho: innerWidth, letra: parseFloat(getComputedStyle(document.querySelector('.op')).fontSize) }; }"""

FOTO = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1780' height='1000'><rect width='1780' height='1000' fill='%2388aa66'/></svg>"


def portada(puntos):
    """Portada con foto, título (.banda) y círculos: si los círculos ocupan todas las esquinas, el título no tiene dónde ir."""
    ptos = "".join('<button class="pto" style="left:%d%%;top:%d%%" data-w="p%d">%d</button><span class="rot" style="left:%d%%;top:%d%%">p%d</span>' % (x, y, i, i + 1, x, y, i)
                   for i, (x, y) in enumerate(puntos))
    return """<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Portada</title><link rel="stylesheet" href="assets/libro.css">
<style>.d1 .izq{flex:none;padding:0;height:100%%;max-width:66%%}.d1 .der{flex:1;padding:22px 26px;justify-content:center;gap:18px}</style></head><body>
<div id="barra"><b id="tablero-ok">Lingua's Academy · Portada</b><span id="cuenta">1 / 1</span>
<div class="der"><span id="vivo" hidden></span><button id="reini" type="button">Reiniciar página</button>
<div id="lenguas"><button data-l="es" class="on">ES</button><button data-l="en">EN</button><button data-l="pt">PT</button></div></div></div>
<main id="mesa"><button class="flecha" id="ant" aria-label="Anterior">‹</button>
<section class="doble d1 activa"><div class="pag izq"><div class="banda">¿Nos vemos el sábado?<small class="t" data-en="Unit 5 · Days, times and plans" data-pt="Unidade 5 · Dias, horas e encontros">Unidad 5 · Días, horas y citas</small></div>
<div class="pz" style="--r:1.78"><img src="%s" alt="Un parque">%s</div></div>
<div class="pag der"><div class="ej"><p class="ej-t"><span class="num">1</span><b class="t" data-en="New words." data-pt="Palavras novas.">Palabras nuevas.</b></p></div></div></section>
<button class="flecha" id="sig" aria-label="Siguiente">›</button></main>
<div id="velo"><div id="vent"><b id="vt"></b><span id="vs"></span></div></div>
<script>window.LIBRO = { gl: {} };</script><script src="vivo.js"></script><script src="assets/libro.js"></script></body></html>""" % (FOTO, ptos)


PISA = """() => { const s = document.querySelector('section.activa'), q = s.querySelector('.banda').getBoundingClientRect();
  const pisa = [...s.querySelectorAll('.pto')].filter(b => b.style.display !== 'none' && b.offsetWidth).filter(b => { const t = b.getBoundingClientRect();
    return Math.min(q.right, t.right) - Math.max(q.left, t.left) > 0 && Math.min(q.bottom, t.bottom) - Math.max(q.top, t.top) > 0; }).length;
  return { tope: s.querySelector('.banda').classList.contains('b-tope'), corta: s.querySelector('.pag').scrollHeight - s.querySelector('.pag').clientHeight, pisa: pisa, arriba: s.querySelector('.pag').classList.contains('banda-arriba'), n: s.querySelectorAll('.pto').length, sw: document.scrollingElement.scrollWidth, ancho: innerWidth }; }"""

FRASES = [("¿Cuánto", "?"), ("Sí,", "."), ("El jugo de mora", "caro."), ("¿", "tres mil pesos?")]
REFERENCIA = (1280, 585)   # la ventana del computador del profe
IGUALES = ((1366, 650), (1440, 789), (1920, 950), (2560, 1300), (1180, 740), (1024, 690), (1024, 768))
APILADAS = ((820, 1180), (768, 1024), (390, 844), (844, 390))


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            motor = next((a for a in sys.argv[1:] if a in ("chromium", "firefox", "webkit")), "chromium")
            b = getattr(p, motor).launch()
            ctx = b.new_context(viewport=dict(zip(("width", "height"), REFERENCIA)), locale="es-CO")
            ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            ctx.route("**/__corte.html", lambda r: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=html(FRASES)))
            page = ctx.new_page()
            page.goto(base + "/__corte.html")
            expect(page.locator("#cuenta")).to_contain_text("1 / 1")
            for lengua in ("es", "en", "pt"):
                page.set_viewport_size(dict(zip(("width", "height"), REFERENCIA)))
                page.locator(f"#lenguas [data-l={lengua}]").click()
                page.wait_for_timeout(400)
                ref = page.evaluate(LAMINA)
                assert ref["fija"] and ref["s"] == 1, f"a {REFERENCIA} la página va a su tamaño ({ref['s']})"
                for ancho, alto in IGUALES:
                    page.set_viewport_size({"width": ancho, "height": alto})
                    page.wait_for_timeout(300)
                    m = page.evaluate(LAMINA)
                    donde = f"{ancho}×{alto}, {lengua}"
                    assert m["fija"], f"{donde}: debía verse la página completa"
                    peor = max(abs(u - v) for a, c in zip(ref["x"], m["x"]) for u, v in zip(a, c))
                    assert len(ref["x"]) == len(m["x"]) and peor <= 1, f"{donde}: la página no es igual a la de {REFERENCIA} (difiere {peor:.1f} px)"
                    assert m["sw"] <= ancho + 1 and m["sh"] <= alto + 1, f"{donde}: aparece desplazamiento"
                    assert m["mesa"][0] >= -1 and m["mesa"][2] <= ancho + 1 and m["mesa"][3] <= alto + 1, f"{donde}: la página se sale de la ventana"
                    page.locator(".activa .op").first.click()   # el clic llega a su botón aunque la página esté a escala
                    expect(page.locator(".activa .op").first).to_have_class("op ok")
                    page.locator("#reini").click()
                for ancho, alto in APILADAS:
                    page.set_viewport_size({"width": ancho, "height": alto})
                    page.wait_for_timeout(300)
                    m = page.evaluate(APILADA)
                    donde = f"{ancho}×{alto}, {lengua}"
                    assert not m["fija"] and m["debajo"] and m["letra"] >= 16, f"{donde}: las páginas debían ir una debajo de otra, con la letra a su tamaño ({m})"
                    assert m["sw"] <= m["ancho"] + 1, f"{donde}: desborde lateral"
            ctx.close()
            # el teclado de la tablet achica la ventana: la página no cambia mientras se escribe, y vuelve a medirse al terminar
            ctx = b.new_context(viewport={"width": 1180, "height": 740}, has_touch=True, **({} if motor == "firefox" else {"is_mobile": True}), locale="es-CO")
            ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            ctx.route("**/__corte.html", lambda r: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=html(FRASES).replace("Responde.</p>", "Responde.</p><input class='hueco' data-a='es'>")))
            page = ctx.new_page()
            page.goto(base + "/__corte.html")
            antes = page.evaluate("LA_ESC.s")
            page.locator(".hueco").focus()
            page.set_viewport_size({"width": 1180, "height": 360})
            page.wait_for_timeout(300)
            assert page.evaluate("[LA_ESC.fija, LA_ESC.s]") == [True, antes], "la página cambió al salir el teclado"
            page.set_viewport_size({"width": 1180, "height": 740})
            page.wait_for_timeout(300)
            assert page.evaluate("LA_ESC.s") == antes
            ctx.close()
            # portada: el título no puede quedar debajo de un círculo
            for nombre, puntos, ancho, alto in (("esquinas ocupadas", [(40, 12), (44, 47), (40, 64), (62, 75), (69, 81), (34, 86), (46, 91)], 1024, 768),
                                               ("una esquina libre", [(20, 14), (30, 20)], 1024, 768), ("una esquina libre", [(20, 14), (30, 20)], 1280, 585),
                                               # PC, ventana baja, ninguna esquina libre: el título se pega al borde de arriba (b-tope) y la foto no se recorta
                                               ("pegado arriba", [(33, 25), (57, 22), (50, 48), (78, 45), (22, 62), (21, 82), (92, 78)], 1280, 585)):
                ctx = b.new_context(viewport={"width": ancho, "height": alto}, has_touch=ancho < 1100, locale="es-CO")
                ctx.route("**/*", lambda r: r.abort() if not (r.request.url.startswith(base) or r.request.url.startswith("data:")) else r.continue_())
                ctx.route("**/__portada.html", lambda r, _p=None, f=puntos: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=portada(f)))
                page = ctx.new_page()
                page.goto(base + "/__portada.html")
                expect(page.locator("#cuenta")).to_contain_text("1 / 1")
                page.wait_for_timeout(900)
                m = page.evaluate(PISA)
                donde = f"portada, {nombre}, {ancho}×{alto}"
                if "--ver" in sys.argv: print(donde, m)
                assert m["n"] == len(puntos) and m["pisa"] == 0, f"{donde}: un círculo queda sobre el título"
                if nombre == "pegado arriba":
                    assert m["tope"] and not m["arriba"] and m["corta"] <= 2, f"{donde}: el título debía pegarse al borde de arriba sin recortar la foto ({m})"
                else:
                    assert not m["tope"], f"{donde}: el título no debía pegarse al borde"
                if nombre == "una esquina libre":
                    assert not m["arriba"], f"{donde}: con una esquina libre el título debía quedarse sobre la foto"
                assert m["sw"] <= m["ancho"] + 1, f"{donde}: desborde lateral"
                ctx.close()
            b.close()
    finally:
        httpd.shutdown()
    print("OK misma_lamina: misma página en PC, Mac y tablet; apilada en celular y tablet vertical; título de portada sin círculos encima")


if __name__ == "__main__":
    main()
