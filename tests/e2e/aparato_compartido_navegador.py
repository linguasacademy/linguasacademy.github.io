#!/usr/bin/env python3
"""Auditoría del 23-dic (P0-04): dos tareas de la misma práctica en un mismo aparato, sin cuenta.

La tarea A avanza hasta la pregunta 2. Se abre el enlace de la tarea B en el mismo navegador: se ofrece continuar
o empezar de nuevo; «Empezar de nuevo» ya no borra lo de A, lo guarda aparte. B avanza por su cuenta. Al abrir otra
vez el enlace de A vuelve SU avance, y el de B queda aparte y vuelve con el enlace de B. Lo guardado antes de este
cambio (sin dueño) se conserva tal cual. Sale con 77 si no hay Playwright.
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
A, B = "aaaaaaaaa1", "bbbbbbbbb2"


def est(page):
    return page.evaluate("JSON.parse(localStorage.getItem('la-practica') || '{}')")


def contador(page):
    return page.evaluate("(document.querySelector('.pr-contador') || {}).textContent || ''")


def avanzar_hasta(page, marca):
    for _ in range(400):
        if marca in contador(page):
            return
        assert page.evaluate(PASO), f"atascado antes de «{marca}»"
        page.wait_for_timeout(10)
    raise AssertionError(f"no se llegó a «{marca}»")


def empezar(page):
    page.locator(".pb--main").click()
    fase = page.locator(".pr-practica[data-fase='repaso'], .pr-practica[data-fase='ej']")
    expect(fase).to_be_visible()
    if fase.get_attribute("data-fase") == "repaso":
        page.locator(".pb--main").click()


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
            page.evaluate("localStorage.setItem('la-lang','es'); localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1' }))")

            # 1 · la tarea A avanza hasta la pregunta 2
            page.goto(base + f"/estudiantes.html?t={PR}&tarea={A}")
            empezar(page)
            avanzar_hasta(page, "2 /")
            e = est(page)
            assert e["duenos"][PR] == A and e["ses"][PR]["item"] == 1, e.get("duenos")
            de_a = e["ses"][PR]

            # 2 · se abre la tarea B: hay avance de otra tarea; «Empezar de nuevo» lo guarda aparte
            page.goto(base + f"/estudiantes.html?t={PR}&tarea={B}")
            expect(page.locator("[data-retomar]")).to_be_visible()
            page.locator(".pr-acciones .pb--ghost").click()
            e = est(page)
            assert e["aparte"][A]["ses"]["item"] == 1 and e["aparte"][A]["ses"]["sem"] == de_a["sem"], "lo de A quedó aparte, entero"
            if page.locator(".pr-practica[data-fase='repaso']").count():
                page.locator(".pb--main").click()
            avanzar_hasta(page, "3 /")
            e = est(page)
            assert e["duenos"][PR] == B and e["ses"][PR]["item"] == 2, (e.get("duenos"), e["ses"][PR]["item"])

            # 3 · vuelve el enlace de A: recupera lo suyo y lo de B queda aparte
            page.goto(base + f"/estudiantes.html?t={PR}&tarea={A}")
            e = est(page)
            assert e["duenos"][PR] == A and e["ses"][PR]["item"] == 1 and e["ses"][PR]["sem"] == de_a["sem"], "A recupera su avance"
            assert e["aparte"][B]["ses"]["item"] == 2 and A not in e["aparte"], "lo de B queda aparte"

            # 4 · y el de B vuelve con el enlace de B
            page.goto(base + f"/estudiantes.html?t={PR}&tarea={B}")
            e = est(page)
            assert e["duenos"][PR] == B and e["ses"][PR]["item"] == 2 and e["aparte"][A]["ses"]["item"] == 1

            # 5 · lo guardado antes de este cambio (sin dueño) se conserva al abrir un enlace de tarea
            viejo = dict(de_a)
            page.evaluate("v => localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1', ses: { '%s': v } }))" % PR, viejo)
            page.goto(base + f"/estudiantes.html?t={PR}&tarea={B}")
            expect(page.locator("[data-retomar]")).to_be_visible()
            e = est(page)
            assert e["ses"][PR]["item"] == 1 and not e.get("aparte"), "el avance antiguo sigue ahí"

            assert not errores, errores
            b.close()
        print("OK: dos tareas de la misma práctica en un aparato no se pisan y nada se borra")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
