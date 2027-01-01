#!/usr/bin/env python3
"""Crucigrama en celular y tablet (1-ene-2027, Arley: «se vuelve pequeño cuando voy a escribir, después se vuelve grande»).

Con el dedo, el ejercicio trae su propio teclado: no se enfoca ningún campo (el teclado del aparato no se abre) y las
casillas miden lo mismo de principio a fin. Se comprueba además: borrar, tocar otra vez la casilla para cambiar de
dirección, ‹ ›, pista, dos errores, retomar, y todos los crucigramas publicados en un celular. En el computador se
escribe con el teclado de siempre, también después de una pista. Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright
    import practica_navegador as pn
    from celular_navegador import EN_EJ
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

CEL = "() => document.querySelector('.pr-cru__celda').getBoundingClientRect().width"
LETRAS = "() => [...document.querySelectorAll('.pr-cru__celda.es-activa')].map(x => x.querySelector('b').textContent)"
CLAVES = """n => Object.fromEntries(PRACTICA[n].ejercicios.find(e => e.tipo === 'crucigrama').items.map(i => [typeof i.c === 'string' ? i.c : i.c.es, i.k]))"""
TAPADA = """() => { const c = document.querySelector('.pr-cru__celda.es-cursor').getBoundingClientRect(), a = document.querySelector('.pr-cru__zona > .pr-fb').getBoundingClientRect(),
  z = document.querySelector('.pr-cru__zona').getBoundingClientRect(), out = [];
  if (a.height && a.top < c.bottom - 1 && a.bottom > c.top + 1) out.push('el aviso tapa la casilla del cursor');
  if (c.top < z.top - 1 || c.bottom > z.bottom + 1 || c.left < z.left - 1 || c.right > z.right + 1) out.push('la casilla del cursor queda fuera');
  const t = document.querySelector('.pr-tec').getBoundingClientRect(); if (t.bottom > innerHeight || t.right > innerWidth) out.push('el teclado se sale');
  if (document.documentElement.scrollWidth > innerWidth || document.documentElement.scrollHeight > innerHeight + 1) out.push('la página se desplaza');
  return out; }"""


def simple(s):
    s = unicodedata.normalize("NFD", s.lower().replace("ñ", "\1"))
    return "".join(c for c in s if not unicodedata.combining(c)).replace("\1", "ñ").upper()


def abrir(pg, base, n):
    pg.goto(base + "/estudiantes.html")
    pg.evaluate("localStorage.clear(); localStorage.setItem('la-lang','es'); localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1' }))")
    pg.goto(base + "/estudiantes.html?t=" + n)
    pg.locator(".pr-inicio").wait_for()
    pg.evaluate(EN_EJ, [n, pg.evaluate("n => PRACTICA[n].ejercicios.findIndex(e => e.tipo === 'crucigrama')", n)])
    seguir(pg)


def seguir(pg):
    pg.reload()
    pg.get_by_role("button", name="Continuar").click()
    pg.locator(".pr-cru").wait_for()


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for w, h in [(390, 664), (360, 560), (844, 390), (820, 1180)]:
                ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=True, has_touch=True, locale="es-CO")
                pg = ctx.new_page(); errores = []; pg.on("pageerror", lambda e: errores.append(str(e)))
                abrir(pg, base, "a1-este-o-ese")
                claves = pg.evaluate(CLAVES, "a1-este-o-ese")
                tec = lambda l: pg.locator(f'.pr-tec__t[data-l="{l}"]').tap()
                pista = lambda: pg.locator(".pr-cru__una.es-activa .pr-cru__def").inner_text()
                clave = lambda: simple(claves[pista()])
                medidas = {pg.evaluate(CEL)}
                # borrar, letra incompleta que se conserva al ir y volver, y retomar tras recargar
                k = clave(); tec(k[0]); tec("X"); tec("<")
                assert "".join(pg.evaluate(LETRAS)) == k[0], "borrar no quita la última letra"
                primera = pista(); pg.get_by_role("button", name="Palabra siguiente").tap(); assert pista() != primera
                pg.get_by_role("button", name="Palabra anterior").tap(); assert pista() == primera
                seguir(pg); assert "".join(pg.evaluate(LETRAS)) == k[0], "al retomar se pierde lo escrito"
                # la casilla del cursor, si se toca, cambia de dirección
                cruce = pg.evaluate_handle("() => [...document.querySelectorAll('.pr-cru__celda.es-activa')][1]").as_element().get_attribute("data-k")
                c = pg.locator(f'.pr-cru__celda[data-k="{cruce}"]')
                c.tap(); assert pista() != primera; c.tap(); assert pista() == primera
                # dos errores seguidos: la palabra se resuelve y se pasa a la siguiente
                for intento in range(2):
                    for l in pg.evaluate(LETRAS):
                        if not l or (intento == 0 and l == k[0]):
                            tec("X")
                    pg.wait_for_timeout(260)
                    if intento == 0:
                        assert pg.locator(".pr-fb--casi").count(), "no avisa del primer error"
                        pg.wait_for_timeout(950)
                assert pista() != primera and k.lower() in pg.locator(".pr-fb--mal").inner_text().lower()
                tec("?"); assert pg.evaluate(LETRAS)[0], "la pista no pone la primera letra"
                assert not pg.evaluate(TAPADA), pg.evaluate(TAPADA)
                vueltas = 0
                while pg.locator(".pr-cru__una.es-activa").count():
                    for l, ya in zip(clave(), pg.evaluate(LETRAS)):
                        if not ya:
                            tec(l)
                        medidas.add(pg.evaluate(CEL))
                        assert pg.evaluate("!/INPUT|TEXTAREA/.test(document.activeElement.tagName)"), "se abre el teclado del aparato"
                    pg.wait_for_timeout(230); vueltas += 1
                    assert vueltas < 12, "una palabra no se completa: " + pista()
                assert len(medidas) == 1 and min(medidas) >= 24, f"{w}×{h}: la casilla cambia de tamaño {medidas}"
                assert pg.locator(".pr-contador").inner_text() == "8 / 8"
                pg.locator("[data-accion=siguiente]").tap()
                pg.locator(".pr-cru").wait_for(state="detached")
                assert not errores, errores
                print(f"ok {w}×{h}: casilla de {min(medidas):.0f} px de principio a fin")
                ctx.close()

            ctx = b.new_context(viewport={"width": 390, "height": 664}, is_mobile=True, has_touch=True, locale="es-CO")
            pg = ctx.new_page(); fallos, total = [], 0
            for f in sorted((pn.ROOT / "practica/datos").glob("*.js")):
                if "crucigrama" not in f.read_text(encoding="utf-8"):
                    continue
                abrir(pg, base, f.stem); total += 1
                for i in range(pg.locator(".pr-cru__una").count()):
                    pg.locator(".pr-tec__pista").tap()
                    fallos += [f"{f.stem} {i}: {x}" for x in pg.evaluate(TAPADA)]
                    pg.get_by_role("button", name="Palabra siguiente").tap()
            assert not fallos, "\n".join(fallos)
            print(f"ok {total} crucigramas a 390×664")
            ctx.close()

            pg = b.new_page(viewport={"width": 1366, "height": 768}, locale="es-CO")
            abrir(pg, base, "a1-este-o-ese")
            assert not pg.locator(".pr-tec").count(), "en el computador no va el teclado en pantalla"
            pg.locator(".pr-pista-btn").click()
            for palabra, n in [("amisa", 1), ("sombrero", 2), ("zapatos", 3)]:
                pg.keyboard.type(palabra); pg.wait_for_timeout(300)
                assert pg.locator(".pr-contador").inner_text() == f"{n} / 8", f"en el computador no se completa «{palabra}»"
            print("ok computador")
            b.close()
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
