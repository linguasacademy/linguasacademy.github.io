#!/usr/bin/env python3
"""Auditoría del 22-dic (4.3): el botón de Google se llama, para un lector de pantalla, igual que lo que se lee.

En ES, EN y PT, el nombre accesible de cada botón [data-google] de entrar.html es exactamente su texto visible
(sin la «G» del logotipo delante) y cambia con la lengua. Sale con 77 si no hay Playwright.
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

ESPERADO = {"es": "Entrar con Google", "en": None, "pt": None}


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={"width": 1366, "height": 800}, locale="es-CO")
            ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            page = ctx.new_page()
            vistos = set()
            for lengua in ("es", "en", "pt"):
                page.goto(base + "/entrar.html?rol=profe&lang=" + lengua)
                boton = page.locator("[data-google]:visible")
                expect(boton).to_have_count(1)
                texto = boton.inner_text().strip()
                assert texto and "GG" not in texto, texto
                if ESPERADO[lengua]:
                    assert texto == ESPERADO[lengua], texto
                expect(boton).to_have_accessible_name(texto)
                expect(page.get_by_role("button", name=texto, exact=True)).to_have_count(1)
                for bt in page.locator("[data-google]").all():   # también el de «crear cuenta», aunque esté oculto
                    assert bt.get_attribute("aria-label") == bt.text_content().strip(), (lengua, bt.get_attribute("aria-label"), bt.text_content())
                    assert bt.locator("svg").get_attribute("aria-hidden") == "true"
                vistos.add(texto)
            assert len(vistos) >= 2, f"el nombre no cambia con la lengua: {vistos}"
            b.close()
    finally:
        httpd.shutdown()
    print("OK: el botón de Google se llama como se lee, en las tres lenguas")
    return 0


if __name__ == "__main__":
    sys.exit(main())
