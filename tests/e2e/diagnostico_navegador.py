#!/usr/bin/env python3
"""Tercera auditoría (AUD3-02): la explicación del error dice qué tipo de error es.

Recorrido del auditor (portugués de apoyo): en «En el café», al armar «Tengo empanadas hoy» donde va
«¿Tiene empanadas hoy?», el aviso explica que «Tengo» es «eu tenho» y que al mesero se le pregunta «¿Tiene…?»,
en vez del genérico «Quase. Tente de novo.». Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright
    import practica_navegador as pn
    from recorrer import PASO
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PR = "a1-en-el-cafe"


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={"width": 1366, "height": 650}, locale="pt-BR")
            ctx.set_default_timeout(8000)
            ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            page = ctx.new_page()
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))
            page.goto(base + "/estudiantes.html")
            page.evaluate("localStorage.setItem('la-lang', 'pt'); localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'pt', nivel: 'A1' }))")
            page.goto(base + f"/estudiantes.html?t={PR}")
            page.locator(".pb--main").click()
            page.locator(".pb--main").click()
            es_el = "() => { const i = document.querySelector('.pr-item'); return !!i && /garçom/.test(i.innerText) && !!document.querySelector('.pr-banco .pr-ficha') && !document.querySelector('.pr-fb__caja'); }"
            for _ in range(400):
                if page.evaluate(es_el):
                    break
                assert page.evaluate(PASO), "no se llegó a la pregunta del mesero"
                page.wait_for_timeout(10)
            assert page.evaluate(es_el), "no se llegó a la pregunta del mesero"
            for palabra in ["Tengo", "empanadas", "hoy"]:
                page.locator(".pr-banco .pr-ficha", has_text=palabra).first.click()
            page.locator("[data-accion='comprobar']").click()
            diag = page.locator(".pr-fb__diag")
            diag.wait_for()
            texto = diag.inner_text()
            assert "eu tenho" in texto and "¿Tiene…?" in texto, texto
            page.screenshot(path="/tmp/aud3-02.png")
            assert not errores, errores
            b.close()
        print("OK diagnóstico del error (AUD3-02)")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
