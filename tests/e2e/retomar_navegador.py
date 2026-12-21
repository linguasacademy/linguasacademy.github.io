#!/usr/bin/env python3
"""Tercera auditoría (AUD3-01): «Continuar donde lo dejaste» vuelve a la pregunta exacta.

Recorrido del auditor, con portugués de apoyo: «En el café» → repaso → primera pregunta respondida → sale a las
prácticas → la tarjeta dice «Exercício 1 de N · Pergunta 2 de M» → «Continuar» vuelve a esa misma pregunta (mismo
ítem, mismo orden). También: un borrador escrito sin comprobar sobrevive a una recarga; «Começar de novo» borra lo
guardado; terminar la práctica borra lo guardado. Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import practica_navegador as pn
    from recorrer import PASO, recorrer
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PR = "a1-en-el-cafe"


def ses(page):
    return page.evaluate(f"(JSON.parse(localStorage.getItem('la-practica') || '{{}}').ses || {{}})['{PR}'] || null")


def pregunta(page):
    return page.evaluate("""() => ({ ej: document.querySelector('.pr-fase[data-tipo]').dataset.ej,
      n: (document.querySelector('.pr-contador') || {}).textContent || '',
      item: document.querySelector('.pr-item').innerText })""")


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={"width": 1366, "height": 800}, locale="pt-BR")
            ctx.set_default_timeout(8000)
            ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            page = ctx.new_page()
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))
            page.goto(base + "/estudiantes.html")
            page.evaluate("localStorage.setItem('la-lang', 'pt'); localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'pt', nivel: 'A1' }))")
            page.goto(base + f"/estudiantes.html?t={PR}")
            page.locator(".pb--main").click()            # Começar
            page.locator(".pb--main").click()            # repaso → ejercicio 1
            # responde la primera pregunta (por la vía que haga falta) hasta que aparezca la 2
            while "2 /" not in (pregunta(page)["n"] or "") :
                assert page.evaluate(PASO), "atascado en la primera pregunta"
                page.wait_for_timeout(10)
            antes = pregunta(page)
            s = ses(page)
            assert s and s["fase"] == "ej" and s["item"] == 1, f"no se guardó dónde va: {s}"

            # sale a las prácticas: la tarjeta dice dónde se quedó
            page.goto(base + "/estudiantes.html")
            card = page.locator(f".pr-seguir[data-continuar='{PR}']")
            expect(card).to_contain_text("Continuar de onde parou")
            expect(card.locator("[data-donde]")).to_contain_text("Pergunta 2 de")
            expect(card.locator("[data-donde]")).to_contain_text("Exercício 1 de")
            card.click()                                   # AUD4-11: sin una segunda confirmación
            expect(page.locator(".pr-practica[data-fase='ej']")).to_be_visible()
            expect(page.locator("[data-retomar]")).to_have_count(0)
            despues = pregunta(page)
            assert despues == antes, f"no volvió a la misma pregunta:\nantes {antes}\ndespués {despues}"

            # borrador sin comprobar: sobrevive a una recarga
            while page.locator(".pr-campo").count() == 0 or page.locator("[data-accion='siguiente']").count():
                assert page.evaluate(PASO), "atascado buscando un campo de texto"
                page.wait_for_timeout(10)
                assert page.locator(".pr-practica").get_attribute("data-fase") == "ej", "no hay campo de texto antes del reto"
            pos = pregunta(page)
            page.locator(".pr-campo").fill("Quiero un tin")
            page.reload()
            page.get_by_role("button", name="Continuar").click()
            assert pregunta(page) == pos, "tras recargar no volvió a la pregunta del borrador"
            expect(page.locator(".pr-campo")).to_have_value("Quiero un tin")

            # «Começar de novo» borra lo guardado y empieza por el repaso
            page.goto(base + f"/estudiantes.html?t={PR}")      # por enlace directo sí se ofrece empezar de nuevo
            expect(page.locator("[data-retomar]")).to_contain_text("Você parou aqui")
            page.get_by_role("button", name="Começar de novo").click()
            expect(page.locator(".pr-practica[data-fase='repaso']")).to_be_visible()
            page.locator(".pb--main").click()
            assert ses(page)["item"] == 0 and ses(page)["ej"] == 0

            # terminar la práctica borra lo guardado (y la tarjeta ya no ofrece continuar en ella)
            recorrer(page)
            page.locator(".pr-texto").fill("Oi. Quero um tinto.")
            page.locator(".pb--main").last.click()
            expect(page.locator(".pr-practica[data-fase='fin']")).to_be_visible()
            assert ses(page) is None, "terminada la práctica, aún hay un punto de retomar guardado"
            page.goto(base + f"/estudiantes.html?t={PR}")
            expect(page.locator("[data-retomar]")).to_have_count(0)
            assert not errores, errores
            b.close()
    finally:
        httpd.shutdown()
    print("OK: retomar en la pregunta exacta")
    return 0


if __name__ == "__main__":
    sys.exit(main())
