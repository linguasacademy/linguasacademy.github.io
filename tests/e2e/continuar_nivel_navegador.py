#!/usr/bin/env python3
"""Auditoría del 22-dic (4.1): «Continuar donde lo dejaste» va con el nivel que se está mirando.

- Una práctica solo abierta (o empezada sin responder nada) no aparece como empezada, ni en las prácticas ni
  en el inicio del perfil (EST.ult).
- Con una pregunta respondida en una práctica de A1, la tarjeta sale en A1 y en ningún otro nivel.
- Con otra práctica empezada en B2, cada nivel muestra la suya y los otros cuatro, ninguna.
- Un «última práctica» anotado por una versión anterior al solo abrirla se olvida al cargar.
Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import practica_navegador as pn
    from navegacion_practicas_navegador import pasar
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

NIVELES = ["A1", "A2", "B1", "B2", "C1", "C2"]
A1, B2 = "a1-en-el-cafe", "b2-redes-a-debate"   # la de B2 empieza con una pantalla de clasificar


def estado(page):
    return page.evaluate("JSON.parse(localStorage.getItem('la-practica') || '{}')")


def tarjetas(page, base):
    """{nivel: práctica de la tarjeta o None}, cambiando de nivel con el selector (como el estudiante)."""
    page.goto(base + "/estudiantes.html?nivel=A1")
    visto = {}
    for n in NIVELES:
        page.locator(f".pr-seg button[data-nivel='{n}']").click()
        expect(page.locator(f".pr-seg button[data-nivel='{n}']")).to_have_attribute("aria-pressed", "true")
        c = page.locator(".pr-seguir")
        visto[n] = c.get_attribute("data-continuar") if c.count() else None
    return visto


def empezar(page, base, pr, preguntas=1):
    page.goto(base + f"/estudiantes.html?t={pr}")
    page.locator(".pb--main").click()            # Empezar
    # La primera vez hay una pantalla de repaso; al volver a una práctica ya empezada se entra directo al ejercicio.
    # Antes se daba aquí un segundo clic a ciegas: fallaba al azar cuando el primer ítem barajado no tenía botón principal.
    expect(page.locator(".pr-practica[data-fase='repaso'], .pr-practica[data-fase='ej']")).to_be_visible()
    if page.locator(".pr-practica[data-fase='repaso']").count():
        page.locator(".pb--main").click()        # repaso → ejercicio 1
    expect(page.locator(".pr-practica[data-fase='ej']")).to_be_visible()
    for _ in range(preguntas):
        if page.locator(".pr-cla__caja").count():
            page.locator(".pr-cla__caja").first.click()   # acierte o no, ya hizo algo
            page.wait_for_timeout(50)
        else:
            pasar(page)


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={"width": 1366, "height": 800}, locale="es-CO")
            ctx.set_default_timeout(8000)
            ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            page = ctx.new_page()
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))
            page.goto(base + "/estudiantes.html")
            page.evaluate("localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1' }))")

            # solo abierta: no está empezada
            page.goto(base + f"/estudiantes.html?t={A1}")
            expect(page.locator(".pb--main")).to_be_visible()
            assert not estado(page).get("ult"), "una práctica solo abierta quedó como la última"
            assert tarjetas(page, base) == dict.fromkeys(NIVELES), "tarjeta de una práctica solo abierta"

            # empezada, sin responder nada: tampoco
            empezar(page, base, A1, preguntas=0)
            assert tarjetas(page, base) == dict.fromkeys(NIVELES), "tarjeta sin haber respondido nada"
            assert not estado(page).get("ult")

            # una pregunta respondida en A1: tarjeta en A1 y solo en A1
            empezar(page, base, A1)
            assert estado(page)["ult"]["t"] == A1
            esperado = dict.fromkeys(NIVELES); esperado["A1"] = A1
            assert tarjetas(page, base) == esperado, f"con A1 empezada: {tarjetas(page, base)}"

            # otra en B2: cada nivel la suya
            empezar(page, base, B2)
            esperado["B2"] = B2
            visto = tarjetas(page, base)
            assert visto == esperado, f"con A1 y B2 empezadas: {visto}"
            page.locator(".pr-seg button[data-nivel='A1']").click()
            page.locator(f".pr-seguir[data-continuar='{A1}']").click()
            expect(page.locator(".pr-practica[data-fase='ej']")).to_be_visible()
            assert f"t={A1}" in page.url, page.url

            # lo anotado por la versión anterior al solo abrir una práctica se olvida al cargar
            page.goto(base + "/estudiantes.html")
            page.evaluate("""localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'B2', ult: { t: 'c1-queridas-familias', f: Date.now() } }))""")
            page.goto(base + "/estudiantes.html")
            expect(page.locator(".pr-barra")).to_be_visible()
            assert not estado(page).get("ult"), "siguió anotada una práctica solo abierta"
            assert page.locator(".pr-seguir").count() == 0

            assert not errores, errores
            b.close()
    finally:
        httpd.shutdown()
    print("OK: «Continuar donde lo dejaste» va con el nivel y solo con prácticas empezadas")
    return 0


if __name__ == "__main__":
    sys.exit(main())
