#!/usr/bin/env python3
"""«Ver todos» del Inicio del profe lleva a la lista COMPLETA de estudiantes (Arley, 23-dic-2026).

Antes dejaba puesto el filtro «Tablero sin terminar» (guardado para toda la sesión) y la lista salía recortada.
Uso: python3 tests/e2e/ver_todos_navegador.py [--capturas /tmp/ver-todos]
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "google.com", "email": "ana@ejemplo.co", "displayName": "Ana Gómez"}
TODOS, EN_CURSO = 10, 7


def semilla(base):
    alumnos = {f"est{i}": {"nombre": f"Estudiante {i}", "unido": 1764000000000 + i, "idioma": "es", "nivel": "A2"} for i in range(1, TODOS + 1)}
    avance = {f"est{i}": {"a2-en-el-medico": {"titulo": "En el médico", "t": 1796000000000 + i, "paso": 5, "de": 9}} for i in range(1, EN_CURSO + 1)}
    tn.api(base, "semilla", {"arbol": {
        "admins": {},
        "profes": {"profe1": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "alumnos": {"profe1": alumnos}, "avance": {"profe1": avance}}})


def main():
    capturas = Path(sys.argv[sys.argv.index("--capturas") + 1]) if "--capturas" in sys.argv else None
    if capturas:
        capturas.mkdir(parents=True, exist_ok=True)
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)
            semilla(base)
            ctx = tn.contexto(browser, base, PROFE)
            ctx.set_default_timeout(8000)
            page = ctx.new_page()
            # un filtro que quedó de antes en la sesión tampoco debe recortar la lista
            page.add_init_script("try{sessionStorage.setItem('la-panel-filtros', JSON.stringify({q:'', idioma:'', nivel:'A1', ver:'curso'}))}catch(e){}")
            page.goto(base + "/panel.html")
            expect(page.locator("[data-ini-curso]")).to_have_count(6)
            enlace = page.locator("[data-ini-todos]")
            expect(enlace).to_have_text(f"Ver todos ({TODOS})")
            if capturas:
                page.screenshot(path=str(capturas / "inicio.png"))
            enlace.click()
            expect(page.locator('.nav__links a[data-fila="estudiantes"]')).to_have_attribute("aria-current", "page")
            expect(page.locator("[data-alumno]")).to_have_count(TODOS)
            expect(page.locator(".al-res")).to_be_hidden()
            assert page.evaluate("JSON.parse(sessionStorage.getItem('la-panel-filtros')).ver") == ""
            assert page.evaluate("document.querySelector('#al-q').value") == ""
            if capturas:
                page.screenshot(path=str(capturas / "estudiantes.png"))
            # el filtro «Tablero sin terminar» sigue a mano en la lista y dice cuántos son
            sel = page.locator(".al-filtros select").last
            sel.select_option("curso")
            expect(page.locator("[data-alumno]")).to_have_count(EN_CURSO)
            # y recargar el panel no trae de vuelta un recorte que el profe no eligió en «Ver todos»
            sel.select_option("")
            page.goto(base + "/panel.html#estudiantes")
            expect(page.locator("[data-alumno]")).to_have_count(TODOS)
            print("OK ver_todos")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
