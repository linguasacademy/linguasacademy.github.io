#!/usr/bin/env python3
"""Fluidez al abrir un tablero (22-dic-2026): nada de «todo vuelve a empezar».

Con el motor real (abrir.js, vivo.js, libro.js, avance.js) y la base emulada:
  1. «Continuar» con un estudiante (?con=) que iba en la página 3 → la página 1 no se ve ni un instante:
     la pantalla de carga sigue hasta tener su página guardada (pestaña nueva y recarga en la misma pestaña);
  2. abrir la sala desde ahí → una sola pantalla de carga seguida y el tablero aparece en la página 3;
  3. cerrar la sala → vuelve al tablero en la página 3, sin pasar por la 1.
Sale con 0 si todo pasa; 77 si falta Playwright.
"""
from __future__ import annotations

import base64
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
    import sala_vivo_navegador as sv
    import sala_ensayo_navegador as se   # deja en sv.HTML el tablero de ensayo estilo libro
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)


def vistas(pg):
    return pg.evaluate("window.__vistas")


def main():
    proc, base = tn.servidor()
    errores: list[str] = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {
                "profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
                "claves": {sv.TABLERO: base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")},
                "alumnos": {"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1764000000000}}}}})
            url = f"{base}/{sv.TABLERO}.html?con=est1"

            # el profe deja el tablero en la página 3 a nombre de la estudiante
            c = sv.contexto(browser, base, tn.PROFE)
            pg = c.new_page()
            pg.on("pageerror", lambda e: se.anota_error(errores, "profe", e))
            pg.goto(url)
            expect(pg.locator("#tablero-ok")).to_be_visible()
            pg.locator("#sig").click(); pg.locator("#sig").click()
            expect(se.cuenta(pg)).to_have_text("3 / 3")
            pg.wait_for_timeout(1500)   # avance.js guarda agrupado cada 600 ms
            c.close()

            # 1a · pestaña nueva: nunca se ve la página 1
            c = sv.contexto(browser, base, tn.PROFE)
            pg = c.new_page()
            pg.on("pageerror", lambda e: se.anota_error(errores, "profe", e))
            pg.add_init_script(se.VIGIA)
            pg.goto(url)
            expect(se.cuenta(pg)).to_have_text("3 / 3")
            expect(pg.locator("#tablero-ok")).to_be_visible()
            assert vistas(pg) == [2], f"1a: se vio {vistas(pg)} (0 = la página 1)"
            assert pg.locator("#lbPrep").count() == 0, "1a: la pantalla de carga no se quitó"
            # 1b · recarga en la misma pestaña (con la clave de la sesión): lo mismo
            pg.reload()
            expect(se.cuenta(pg)).to_have_text("3 / 3")
            expect(pg.locator("#tablero-ok")).to_be_visible()
            assert vistas(pg) == [2], f"1b: se vio {vistas(pg)}"
            print("[OK] 1 continuar con un estudiante no muestra la página 1")

            # 2 · abrir la sala: una sola pantalla de carga, con el mismo texto de principio a fin
            sv.desplegar(pg, ".abre")
            pg.locator("#vivoChip .abre").click()
            pg.wait_for_url(re.compile(r"\?sala=[0-9a-z]+&con=est1$"))
            expect(pg.locator("#tablero-ok")).to_be_visible()
            expect(se.cuenta(pg)).to_have_text("3 / 3")
            assert vistas(pg) == [2], f"2: se vio {vistas(pg)}"
            assert pg.evaluate("sessionStorage.getItem('la-carga-txt')") is None
            print("[OK] 2 abrir la sala no pasa por la página 1")

            # 3 · cerrar la sala: de vuelta en la página 3
            sv.desplegar(pg, ".sale")
            pg.locator("#vivoChip .sale").click()
            pg.locator("#vivoChip .si").click()
            pg.wait_for_url(re.compile(r"\.html\?con=est1$"))
            expect(pg.locator("#tablero-ok")).to_be_visible()
            expect(se.cuenta(pg)).to_have_text("3 / 3")
            assert vistas(pg) == [2], f"3: se vio {vistas(pg)}"
            print("[OK] 3 cerrar la sala vuelve a la página 3")

            assert not errores, errores
            browser.close()
    finally:
        proc.terminate()
    print("OK: fluidez_navegador")


if __name__ == "__main__":
    main()
