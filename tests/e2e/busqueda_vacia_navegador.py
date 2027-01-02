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
            # 3. una lengua con pocos niveles (Arley, 2-ene-2027): en el celular cada nivel cabe en su botón y «pronto» se dice una sola vez
            for lengua in ("es", "en", "pt"):
                for ancho in (320, 360, 412, 820, 1366):
                    page.set_viewport_size({"width": ancho, "height": 850})
                    page.goto(f"{base}/tableros.html?idioma=pt&lang={lengua}")
                    page.locator("[data-lista] .t").first.wait_for()
                    fuera = page.evaluate('''() => [...document.querySelectorAll('label.nv')].filter(l => {
                        const r = document.createRange(), q = l.getBoundingClientRect(); r.selectNodeContents(l.querySelector('.nv__n'));
                        const t = r.getBoundingClientRect(); return t.left < q.left || t.right > q.right || q.right > innerWidth; }).map(l => l.textContent)''')
                    assert not fuera, (lengua, ancho, fuera)
                    campo = page.evaluate('''() => { const i = document.querySelector('#b-texto'), s = getComputedStyle(i), c = document.createElement('canvas').getContext('2d');
                        c.font = s.font; return c.measureText(i.placeholder).width <= i.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); }''')
                    assert campo, (lengua, ancho, "el ejemplo del buscador no cabe")
                    niveles = page.evaluate("() => new Set(window.CATALOGO.filter(t => t.idioma === 'pt').map(t => t.nivel)).size")
                    expect(page.locator("[data-lista] section.nivel")).to_have_count(niveles)
            assert not errores, errores
            b.close()
        print("OK búsqueda vacía según el filtro (AUD3-14)")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
