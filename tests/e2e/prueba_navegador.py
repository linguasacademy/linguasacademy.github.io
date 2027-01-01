#!/usr/bin/env python3
"""Prueba de navegador de la prueba gratis de un tablero (Chrome headless).

Uso: python3 tests/e2e/prueba_navegador.py [--capturas /tmp/prueba-capturas]
Levanta helpers/rtdb-servidor.mjs y sustituye el SDK de Firebase por helpers/firebase-falso.js.
Los tableros se cifran aquí con una clave de prueba (la de verdad vive solo en Firebase).
Recorre: visitante sin sesión → «Probar este tablero» → el tablero abre completo; el catálogo
marca su prueba con «Abrir» y los demás con «Entrar para abrir»; otro tablero directo →
entrar.html?…&motivo=prueba con el aviso; su tablero de prueba sigue abriendo; un enlace ?sala=
sigue el camino de siempre; sin sesión y sin prueba, la dirección pelada lleva a entrar.
Sin desborde a 390 y 1366. Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import base64
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    import tareas_navegador as tn  # servidor(), api(), contexto(), sin_desborde()
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

PRUEBA, OTRO = "a1-en-el-cafe", "a2-en-el-medico"
CLAVE = os.urandom(32)
CLAVE_TXT = base64.urlsafe_b64encode(CLAVE).decode().rstrip("=")


def cifrado(nombre: str) -> bytes:
    iv = os.urandom(12)
    html = f'<!doctype html><html lang="es"><body><h1 id="tablero-ok">{nombre}</h1></body></html>'
    return iv + AESGCM(CLAVE).encrypt(iv, html.encode(), None)


def contexto(browser, base, **kw):
    ctx = tn.contexto(browser, base, **kw)
    ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin$"), lambda r: r.fulfill(status=200, content_type="application/octet-stream",
                                                                     body=cifrado(r.request.url.rsplit("/", 1)[1][:-4])))
    return ctx


def tarjeta(page, nombre):
    return page.locator("article.t").filter(has=page.locator(f"#t-{nombre}"))


def main():
    proc, base = tn.servidor()
    tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {}, "claves": {PRUEBA: CLAVE_TXT, OTRO: CLAVE_TXT}}})
    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)

            # 1 · visitante sin sesión: el catálogo ofrece probar
            ctx = contexto(browser, base)
            page = ctx.new_page()
            page.goto(base + "/tableros.html?idioma=es")
            probar = tarjeta(page, PRUEBA).locator("a.t__accion--probar")
            expect(probar).to_be_visible()
            expect(probar).to_contain_text("Probar este tablero")
            assert page.locator("text=Ver vista previa").count() == 0, "quedan vistas previas en el catálogo"
            tn.sin_desborde(page, "catálogo público 1366")
            probar.click()
            expect(page.locator("#tablero-ok")).to_have_text(PRUEBA)
            # fase 6: el tablero carga tokens.css del sitio (la paleta llega a todos los tableros)
            page.wait_for_function("getComputedStyle(document.documentElement).getPropertyValue('--bosque').trim() !== ''")
            bosque = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--bosque').trim()")
            assert bosque.upper() == "#1E3F2F", f"el tablero no tiene la paleta del sitio: {bosque!r}"
            arbol = tn.api(base, "arbol")
            assert list((arbol.get("prueba") or {}).values()) == [PRUEBA], arbol.get("prueba")

            # 2 · de vuelta al catálogo: su prueba «Abrir», los demás «Entrar para abrir»
            page.goto(base + "/tableros.html?idioma=es")
            abrir = tarjeta(page, PRUEBA).locator("a.t__accion--abrir")
            expect(abrir).to_contain_text("Abrir")
            assert re.search(PRUEBA + r"\.html", abrir.get_attribute("href")), abrir.get_attribute("href")
            otro = tarjeta(page, OTRO).locator("a.t__accion--entrar")
            expect(otro).to_contain_text("Entrar para abrir")
            assert "volver=" + OTRO + ".html" in otro.get_attribute("href"), otro.get_attribute("href")
            assert tarjeta(page, OTRO).locator("a.t__accion--probar").count() == 0

            # 3 · otro tablero directo → entrar con el aviso de la prueba
            page.goto(base + "/" + OTRO + ".html")
            page.wait_for_url(re.compile(r"/entrar\.html\?volver=" + OTRO + r"\.html&motivo=prueba"))
            expect(page.locator("[data-modo='entrar'] .lead")).to_be_visible()
            expect(page.locator("[data-modo='entrar'] .lead")).to_contain_text("Ya usaste tu tablero de prueba")
            assert tn.api(base, "arbol")["prueba"] == arbol["prueba"], "la prueba no cambia"

            # 4 · su tablero de prueba sigue abriendo, por la dirección pelada
            page.goto(base + "/" + PRUEBA + ".html")
            expect(page.locator("#tablero-ok")).to_have_text(PRUEBA)
            # auditoría 22-dic: la clase gratuita queda marcada (pista escrita tras un error, libro.js) 
            assert page.evaluate("window.LA_PRUEBA") is True, "la prueba gratis no marca LA_PRUEBA"

            # 5 · un enlace de sala sigue el camino de siempre
            page.goto(base + "/" + PRUEBA + ".html?sala=abcd1234ef")
            expect(page.locator("#caja")).to_contain_text("Esta sala no existe")
            ctx.close()

            # 6 · sin sesión y sin prueba: la dirección pelada lleva a entrar, sin aviso de prueba
            ctx = contexto(browser, base)
            page = ctx.new_page()
            page.goto(base + "/" + OTRO + ".html")
            page.wait_for_url(re.compile(r"/entrar\.html\?volver=" + OTRO + r"\.html$"))
            expect(page.locator("[data-modo='entrar'] .lead")).to_be_hidden()   # el aviso «Ya usaste…» no se ve
            # 6b · la prueba es SOLO la clase de muestra: otro tablero con ?probar=1 no abre ni apunta prueba,
            #      y en el catálogo ese tablero pide entrar (sin el aviso de «ya usaste»)
            antes = tn.api(base, "arbol").get("prueba")
            page.goto(base + "/" + OTRO + ".html?probar=1")
            page.wait_for_url(re.compile(r"/entrar\.html\?volver=" + OTRO + r"\.html$"))
            assert tn.api(base, "arbol").get("prueba") == antes, "otro tablero no puede ser la prueba"
            page.goto(base + "/tableros.html?idioma=es")
            otro = tarjeta(page, OTRO).locator("a.t__accion--entrar")
            expect(otro).to_contain_text("Entrar para abrir")
            assert otro.get_attribute("href").endswith("volver=" + OTRO + ".html"), otro.get_attribute("href")
            assert tarjeta(page, OTRO).locator("a.t__accion--probar").count() == 0
            expect(tarjeta(page, PRUEBA).locator("a.t__accion--probar")).to_be_visible()
            ctx.close()

            # 7 · teléfono: catálogo, aviso de entrar y portada sin desborde; cada enlace de la portada lleva
            #     a su tarjeta en el catálogo (primera auditoría, fase 2), donde está «Probar este tablero»
            ctx = contexto(browser, base, ancho=390, alto=844, movil=True)
            page = ctx.new_page()
            page.goto(base + "/tableros.html?idioma=es")
            expect(tarjeta(page, PRUEBA).locator("a.t__accion--probar")).to_be_visible()
            tn.sin_desborde(page, "catálogo público 390")
            page.goto(base + "/entrar.html?volver=" + OTRO + ".html&motivo=prueba")
            expect(page.locator("[data-modo='entrar'] .lead")).to_be_visible()
            expect(page.locator("[data-modo='entrar'] .lead")).to_contain_text("Ya usaste tu tablero de prueba")
            tn.sin_desborde(page, "entrar con aviso 390")
            page.goto(base + "/practicar.html")
            # Página del estudiante (1-ene-2027): «Ver un tablero gratis» abre directo la clase de muestra; cada nivel lleva a sus prácticas
            assert page.locator("a[data-probar]").first.get_attribute("href") == "a1-en-el-cafe.html?probar=1"
            filas = page.locator("#niveles [role=tabpanel] a.fila")
            assert filas.count() == 24, f"la ruta tiene {filas.count()} prácticas"
            for i in range(filas.count()):
                href = filas.nth(i).get_attribute("href") or ""
                assert re.fullmatch(r"estudiantes\.html\?t=[abc][12]-[a-z0-9-]+(&lang=\w+)?", href), href
            tn.sin_desborde(page, "página del estudiante 390")
            page.goto(base + "/")
            assert page.locator(".hero a[data-probar]").get_attribute("href") == "a1-en-el-cafe.html?probar=1"
            tn.sin_desborde(page, "portada 390")
            ctx.close()
            browser.close()
        print("OK: prueba gratis de un tablero")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
