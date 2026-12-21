#!/usr/bin/env python3
"""Quinta auditoría (AUD5-08): continuidad del aprendizaje en la práctica.

Se interrumpe la práctica (recargando la página) en los momentos que pide la auditoría y se comprueba que al volver:
la pregunta es la misma, el intento gastado sigue gastado, la primera respuesta errada sigue contando como errada
(la nota no mejora por recargar), lo escrito sin comprobar vuelve, un ejercicio terminado no se repite y el texto
del reto sigue ahí. El envío a Firebase (tarea con código) lo prueban las pruebas de tareas y de entrega con audio.
Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import practica_navegador as pn
    from recorrer import PASO
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PR = "a1-en-el-cafe"


def ses(page):
    return page.evaluate(f"(JSON.parse(localStorage.getItem('la-practica') || '{{}}').ses || {{}})['{PR}'] || null")


def donde(page):
    return page.evaluate("""() => ({ ej: document.querySelector('.pr-fase[data-tipo]').dataset.ej,
      n: (document.querySelector('.pr-contador') || {}).textContent || '',
      item: document.querySelector('.pr-item').innerText.split('\\n')[0] })""")


def volver(page):
    """recarga (interrupción) y sigue donde iba"""
    page.reload()
    page.get_by_role("button", name="Continuar").click()
    expect(page.locator(".pr-practica[data-fase='ej']")).to_be_visible()


def comprobar(page):
    page.evaluate("""() => { const vis = el => el && el.checkVisibility() && !el.disabled;
      const b = [...document.querySelectorAll("[data-accion='comprobar'], .pr-acciones--item .pb--main, .pr-acciones .pb--main")].find(vis);
      b.click(); }""")
    page.wait_for_timeout(150)


def hasta_campo(page):
    """avanza hasta un ítem de escribir abierto, sin responderlo"""
    for _ in range(400):
        if page.locator(".pr-campo").count() and page.locator("[data-accion='siguiente']").count() == 0 \
                and page.locator(".pr-campo").first.is_editable():
            return
        assert page.evaluate(PASO), "atascado buscando un ítem de escribir"
        page.wait_for_timeout(10)
    raise AssertionError("no apareció un ítem de escribir")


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
            page.evaluate("localStorage.setItem('la-lang', 'es'); localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1' }))")
            page.goto(base + f"/estudiantes.html?t={PR}")
            page.locator(".pb--main").click()            # Empezar
            page.locator(".pb--main").click()            # repaso → ejercicio 1
            hasta_campo(page)

            # 1. antes de responder
            pos = donde(page)
            volver(page)
            assert donde(page) == pos, f"antes de responder: volvió a otra pregunta {donde(page)} / {pos}"
            assert ses(page)["intento"] == 0

            # 2. después de una respuesta incorrecta (primer intento gastado; queda la pista del error)
            page.locator(".pr-campo").first.fill("zzz uno")
            comprobar(page)
            s = ses(page)
            assert s["intento"] == 1, f"el intento no quedó gastado: {s['intento']}"
            ej = s["ej"]
            # el índice real del ítem (en «mezcla» el orden se baraja): el registro con la respuesta escrita
            it = next(i for i, r in enumerate(s["res"][ej]) if r and r.get("resp") == "zzz uno")
            assert s["res"][ej][it]["ok1"] is False
            volver(page)
            assert donde(page) == pos, "tras el error volvió a otra pregunta"
            assert ses(page)["intento"] == 1, "recargar devolvió el intento gastado"
            expect(page.locator(".pr-fb")).to_be_visible()   # el aviso del error vuelve a verse

            # 3. durante el segundo intento: lo escrito sin comprobar vuelve
            page.locator(".pr-campo").first.fill("zzz dos")
            volver(page)
            expect(page.locator(".pr-campo").first).to_have_value("zzz dos")
            assert ses(page)["intento"] == 1

            # 4. segundo error: el ítem se cierra con la respuesta; recargar no lo reabre ni mejora la nota
            comprobar(page)
            expect(page.locator("[data-accion='siguiente']")).to_be_visible()
            r = ses(page)["res"][ej][it]
            assert r["ok1"] is False and r["ok"] is False, r
            volver(page)
            r2 = ses(page)["res"][ej][it]
            assert r2 == r, f"la calificación cambió al recargar: {r} → {r2}"
            assert page.locator(".pr-campo").count() == 0 or not page.locator(".pr-campo").first.is_editable(), \
                "el ítem cerrado se volvió a abrir"

            # 5. después de completar un ejercicio: no se repite
            ej0 = ses(page)["ej"]
            for _ in range(400):
                if ses(page) and ses(page)["ej"] > ej0:
                    break
                assert page.evaluate(PASO), "atascado terminando el ejercicio"
                page.wait_for_timeout(10)
            s5 = ses(page)
            page.reload()
            page.get_by_role("button", name="Continuar").click()
            s6 = ses(page)
            assert s6["ej"] == s5["ej"] and s6["fase"] == s5["fase"], f"volvió a otro ejercicio: {s5['ej']} → {s6['ej']}"
            assert s6["res"][ej0] == s5["res"][ej0], "las respuestas del ejercicio terminado cambiaron"

            # 6. antes de enviar: el texto del reto sigue ahí tras recargar
            for _ in range(900):
                if page.locator(".pr-texto").count():
                    break
                assert page.evaluate(PASO), "atascado llegando al reto"
                page.wait_for_timeout(10)
            page.locator(".pr-texto").fill("Hola. Quiero un tinto, por favor.")
            page.wait_for_timeout(300)
            page.reload()
            page.get_by_role("button", name="Continuar").click()
            expect(page.locator(".pr-texto")).to_have_value("Hola. Quiero un tinto, por favor.")
            assert not errores, errores
            b.close()
    finally:
        httpd.shutdown()
    print("OK: continuidad de la práctica (AUD5-08)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
