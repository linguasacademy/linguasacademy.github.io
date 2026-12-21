#!/usr/bin/env python3
"""Tercera auditoría (AUD3-14): cuando el catálogo queda vacío, el mensaje nombra el filtro que lo deja en cero
y ofrece quitar solo ese. Catálogo público (sin sesión), en español. Sale con 77 si no hay Playwright."""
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
            page.goto(base + "/tableros.html")
            page.locator("[data-lista] .t__accion--probar, [data-lista] .t__accion--abrir").first.wait_for()
            sin = page.locator(".cat-sin [data-sin]")
            # 1. una palabra que no existe: la culpa es la búsqueda
            page.fill("#b-texto", "zzqxw")
            expect(sin).to_have_attribute("data-sin", "texto")
            expect(sin).to_contain_text("«zzqxw»")
            page.locator("[data-quitar-uno='texto']").click()
            expect(page.locator(".cat-sin")).to_have_count(0)
            assert page.input_value("#b-texto") == ""
            # 2. una búsqueda que existe en A1 + nivel C2: la culpa es el nivel
            nivel_con = page.evaluate("""() => { const t = window.CATALOGO.find(x => x.idioma === 'es' && x.nivel === 'A1'); return t.titulo; }""")
            hay_c2 = page.evaluate("() => window.CATALOGO.some(x => x.idioma === 'es' && x.nivel === 'C2')")
            if hay_c2:
                page.fill("#b-texto", nivel_con)
                page.locator("label.nv[data-nivel='C2']").click()
                expect(sin).to_have_attribute("data-sin", "nivel")
                expect(sin).to_contain_text("En C2")
                page.screenshot(path="/tmp/aud3-14.png")
                page.locator("[data-quitar-uno='nivel']").click()
                expect(page.locator(".cat-sin")).to_have_count(0)
                assert page.input_value("#b-texto") == nivel_con, "quitar el nivel no debe borrar la búsqueda"
            assert not errores, errores
            b.close()
        print("OK búsqueda vacía según el filtro (AUD3-14)")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
