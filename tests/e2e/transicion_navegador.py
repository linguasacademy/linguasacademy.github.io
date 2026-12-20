#!/usr/bin/env python3
"""Fundido entre páginas (site.css, @view-transition) sin errores en la consola.

Uso: python3 tests/e2e/transicion_navegador.py
Un profe con sesión que abre entrar.html es llevado al instante a su Inicio (panel.html#inicio). A veces el
navegador cancela el fundido y, si nadie atiende esa cancelación, queda un error en la página
(«Transition was aborted…»). Se repite 20 veces porque solo pasa a veces.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright
    import entrar_google_navegador as eg  # servidor(), api(), contexto(), VIEJO
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

VECES = 20


def main() -> int:
    proc, base = eg.servidor()
    errores = []
    try:
        with sync_playwright() as p:
            nav = p.chromium.launch()
            for _ in range(VECES):
                eg.api(base, "semilla", {"arbol": {"profes": {"p1": {"nombre": "Bea", "correo": "bea@ejemplo.co", "estado": "aprobado"}}}})
                ctx = eg.contexto(nav, base, eg.VIEJO)
                page = ctx.new_page()
                page.on("pageerror", lambda e: errores.append(str(e)))
                page.goto(base + "/entrar.html")
                page.wait_for_url("**/panel.html*")   # tras entrar va al Inicio del profe (revisión de perfiles, 20 dic. 2026)
                page.wait_for_timeout(400)
                ctx.close()
            nav.close()
    finally:
        proc.terminate()
    if errores:
        print(f"FALLA: {len(errores)} errores en {VECES} entradas: {errores[0]}")
        return 1
    print("OK: fundido entre páginas sin errores")
    return 0


if __name__ == "__main__":
    sys.exit(main())
