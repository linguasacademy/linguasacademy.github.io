#!/usr/bin/env python3
"""22-dic: el título de la lectura no puede quedar tapado por el recuadro del texto.

En tres tableros A2 el recuadro de la lectura (.texto-lec, anclado abajo) subía hasta pisar la franja del título
(.titulo-lec, fija al 22 % de la hoja) en ventanas bajas (1280×585) o cuando el título pasaba a dos líneas (tablet).
libro.js (despejarLectura) sube el título lo justo, sin llegar al rótulo «Lectura»; si el título cabe, no lo toca.
25-dic: la hoja es la misma en toda pantalla, a escala: lo que pasa a 1280×585 pasa igual en las demás. En celular y tablet
vertical, el título, el globo y el texto van en fila y tampoco se tapan.
Se mide al llegar con clics reales a «Siguiente», en ES, EN y PT, y al volver a la página.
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

LECTURA = ("¿Para qué comprar un taladro si lo usas dos veces al año? Esa pregunta es el origen de la Biblioteca de las "
           "Cosas de Barcelona. Está en Poblenou, en un centro de vecinos, y empezó en 2020 gracias a asociaciones del "
           "barrio. Funciona como una biblioteca, pero no presta libros: presta herramientas, cosas de cocina, material "
           "de camping y coches de bebé. Hoy tiene cientos de objetos. La gente se los lleva una semana y después los "
           "devuelve. Cada préstamo cuesta entre uno y cinco euros. Si tienes en casa algo que no usas, también lo "
           "puedes donar. Así hay menos cosas en la basura y los vecinos se conocen más.")


def html(titulo, texto):
    return """<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lectura</title><link rel="stylesheet" href="assets/libro.css">
<style>/* las reglas propias de la página de lectura en los tableros */
.d4 .izq{padding:0}.d4 .izq .foto{position:absolute;inset:0}
.d4 .seccion{position:absolute;left:26px;top:22px;z-index:2;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.6)}
.d4 .texto-lec .lec{margin:0}</style></head><body>
<div id="barra"><b id="tablero-ok">Lingua's Academy · Lectura</b><span id="cuenta">1 / 2</span>
<div class="der"><span id="vivo" hidden></span><button id="reini" type="button">Reiniciar página</button>
<div id="lenguas"><button data-l="es" class="on">ES</button><button data-l="en">EN</button><button data-l="pt">PT</button></div></div></div>
<main id="mesa"><button class="flecha" id="ant" aria-label="Anterior">‹</button>
<section class="doble activa"><div class="pag izq"><div class="ej"><p class="ej-t"><span class="num">1</span><b class="t" data-en="Look." data-pt="Olhe.">Mira.</b></p></div></div>
<div class="pag der"><div class="ej"><p class="t" data-en="Answer." data-pt="Responda.">Responde.</p></div></div></section>
<section class="doble d4"><div class="pag izq"><div class="foto"></div>
<h2 class="seccion t" data-en="Reading" data-pt="Leitura">Lectura</h2>
<p class="titulo-lec">%s</p>
<div class="texto-lec"><p class="ej-t"><span class="num">1</span><span><b class="t" data-en="Before you read." data-pt="Antes de ler.">Antes de leer.</b> <span class="t" data-en="What does a normal library lend? Read." data-pt="O que uma biblioteca normal empresta? Leia.">¿Qué presta una biblioteca normal? Lee.</span></span></p>
<p class="lec">%s</p><p class="fuente">Adaptado de una noticia (2025).</p></div></div>
<div class="pag der"><div class="ej"><p class="ej-t"><span class="num">2</span><b class="t" data-en="Yes or no?" data-pt="Sim ou não?">¿Sí o no?</b></p>
<button class="op" data-g="1" data-ok>sí</button><button class="op" data-g="1">no</button></div></div></section>
<button class="flecha" id="sig" aria-label="Siguiente">›</button></main>
<div id="velo"><div id="vent"><b id="vt"></b><span id="vs"></span></div></div>
<script>window.LIBRO = { gl: {} };</script><script src="vivo.js"></script><script src="assets/libro.js"></script></body></html>""" % (titulo, texto)


MIDE = """() => { const s = document.querySelector('section.activa'), t = s.querySelector('.titulo-lec'), pg = t.parentElement,
  p0 = pg.getBoundingClientRect(), r = e => { const x = e.getBoundingClientRect(); return { t: x.top - p0.top, b: x.bottom - p0.top, l: x.left - p0.left, r: x.right - p0.left }; };
  return { titulo: r(t), caja: r(pg.querySelector('.texto-lec')), rotulo: r(pg.querySelector('.seccion')), hoja: { w: p0.width, h: p0.height },
    top: t.style.top, sw: document.scrollingElement.scrollWidth, ancho: innerWidth }; }"""

CASOS = (
    # (título, lectura, ¿debe moverse a 1280×585?)
    ("Una biblioteca… de cosas", LECTURA, True),          # lectura alta: a 1280×585 el recuadro pisaba el título
    ("El bus que vuela", LECTURA[:330], False),             # lectura corta: el título cabe y se queda donde estaba
)
TAMANOS = ((1280, 585), (1366, 650), (1920, 880), (1024, 768), (820, 1180), (390, 844))


def main():
    httpd, base = pn.servidor()
    n = 0
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for titulo, texto, mueve in CASOS:
                for ancho, alto in TAMANOS:
                    ctx = b.new_context(viewport={"width": ancho, "height": alto}, locale="es-CO")
                    ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
                    ctx.route("**/__lectura.html", lambda r, _p=None, t=titulo, x=texto: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=html(t, x)))
                    page = ctx.new_page()
                    page.goto(base + "/__lectura.html")
                    expect(page.locator("#cuenta")).to_contain_text("1 / 2")
                    for lengua in ("es", "en", "pt"):
                        page.locator(f"#lenguas [data-l={lengua}]").click()
                        if page.locator("section.activa .titulo-lec").count():
                            page.locator("#ant").click()
                        page.locator("#sig").click()          # se llega con un clic real, como en clase
                        expect(page.locator("section.activa .titulo-lec")).to_be_visible()
                        page.wait_for_timeout(350)
                        m = page.evaluate(MIDE)
                        donde = f"«{titulo}» {ancho}×{alto} {lengua}"
                        if "--ver" in sys.argv: print(donde, m)
                        assert m["titulo"]["b"] <= m["caja"]["t"] + 0.5, f"{donde}: el recuadro del texto tapa el título ({m['titulo']['b']:.0f} > {m['caja']['t']:.0f})"
                        assert m["titulo"]["t"] >= m["rotulo"]["b"] - 0.5, f"{donde}: el título se monta sobre el rótulo de la sección"
                        assert m["titulo"]["l"] >= -0.5 and m["titulo"]["r"] <= m["hoja"]["w"] + 0.5, f"{donde}: el título se sale de la hoja"
                        assert m["sw"] <= m["ancho"] + 1, f"{donde}: desborde lateral"
                        if ancho > alto:
                            assert bool(m["top"]) == mueve, f"{donde}: {'debía subir' if mueve else 'no debía moverse'} (top={m['top']!r})"
                        # responder no mueve el título
                        antes = m["titulo"]["t"]
                        page.locator("section.activa .op").first.click()
                        page.wait_for_timeout(120)
                        assert abs(page.evaluate(MIDE)["titulo"]["t"] - antes) < 0.5, f"{donde}: el título se movió al responder"
                        n += 1
                    ctx.close()
            b.close()
    finally:
        httpd.shutdown()
    print(f"OK lectura_titulo: {n} comprobaciones")


if __name__ == "__main__":
    main()
