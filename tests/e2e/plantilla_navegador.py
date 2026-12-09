#!/usr/bin/env python3
"""Fase 6 · plantilla base de los tableros (herramientas/plantilla-tablero.html) en Chrome headless.

Uso: python3 tests/e2e/plantilla_navegador.py
Comprueba que la plantilla:
  · carga la paleta y los componentes del sitio (tokens.css, componentes.css) y lleva el búho y figuras;
  · tiene la estructura común que usan vivo.js y tablero-ajustes.js;
  · navega con botones, índice y teclado (← → y S), marca el progreso y abre/cierra la ventana;
  · guarda y sigue el estado con window.claude.use('db') (sala en vivo) y, sin él, avisa «Solo esta sesión»;
  · no se desborda a 390 ni a 1366 y apaga el movimiento con «reducir movimiento»;
  · cifrada y abierta por su cargador (como un tablero publicado), se ve y se ajusta igual.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    import tareas_navegador as tn  # servidor(), sin_desborde(), sin_emojis()
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

RUTA = "/herramientas/plantilla-tablero.html"
PLANTILLA = Path(__file__).resolve().parents[2] / "herramientas" / "plantilla-tablero.html"
TABLERO = "a1-pase-por-favor"  # cualquier cargador publicado sirve
CLAVE = os.urandom(32)
ESTRUCTURA = ["app", "top", "bMenu", "lado", "indice", "escena", "lamina", "velo", "popup", "popC", "prog", "crono", "guard"]

# Una sala falsa: window.claude.use('db') con documentos en memoria y oyentes
SALA_FALSA = """
window.__docs = {}; window.__oyentes = {};
window.claude = { use: async n => n !== 'db' ? null : ({
  doc: ruta => ({
    set: async d => { window.__docs[ruta] = JSON.parse(JSON.stringify(d)); },
    get: async () => ({ exists: ruta in window.__docs, data: () => window.__docs[ruta] }),
    onSnapshot: cb => { (window.__oyentes[ruta] = window.__oyentes[ruta] || []).push(cb);
      cb({ exists: ruta in window.__docs, data: () => window.__docs[ruta] }); return () => {}; }
  })
}) };
window.__empujar = (ruta, d) => { window.__docs[ruta] = d;
  (window.__oyentes[ruta] || []).forEach(cb => cb({ exists: true, data: () => d })); };
"""


def titulo(page) -> str:
    return page.locator("#lamina h2").first.inner_text().strip()


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()

            # 1 · escritorio, sin sala
            page = b.new_page(viewport={"width": 1366, "height": 768})
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))
            page.goto(base + RUTA)
            for i in ESTRUCTURA:
                assert page.locator("#" + i).count() == 1, f"falta #{i}"
            bosque = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--bosque').trim()")
            assert bosque.upper() == "#1E3F2F", f"no carga tokens.css: {bosque!r}"
            assert page.locator("#lado .etiqueta[data-nivel]").count() == 1, "falta la etiqueta de nivel"
            fondo = page.evaluate("getComputedStyle(document.querySelector('#lado .etiqueta')).backgroundColor")
            assert fondo not in ("rgba(0, 0, 0, 0)", ""), "la etiqueta de nivel no toma componentes.css"
            assert page.locator("#bMenu img[src*='logo']").count() == 1, "falta el búho en el botón del menú"
            assert page.locator(".figura").count() >= 1, "faltan las figuras decorativas"
            expect(page.locator("#guard")).to_have_text("Solo esta sesión")

            n = page.locator("#indice button").count()
            assert n >= 4, f"el índice tiene {n} secciones"
            primero = titulo(page)
            page.click("#bSig")
            assert titulo(page) != primero, "«Siguiente» no avanza"
            page.keyboard.press("ArrowLeft")
            assert titulo(page) == primero, "la flecha ← no vuelve"
            page.keyboard.press("ArrowRight")
            assert page.locator("#prog .hecha").count() >= 1, "el progreso no marca la sección vista"
            page.locator("#indice button").nth(n - 1).click()
            assert page.locator("#indice button").nth(n - 1).get_attribute("aria-current") == "step"
            page.click("#bInicio")
            assert titulo(page) == primero, "«Inicio» no vuelve a la primera sección"

            page.keyboard.press("s")
            assert "plegado" in (page.get_attribute("#app", "class") or ""), "la tecla S no pliega el menú"
            assert page.get_attribute("#bMenu", "aria-expanded") == "false"
            page.click("#bMenu")
            assert "plegado" not in (page.get_attribute("#app", "class") or "")

            antes = page.inner_text("#crono")
            page.click("#crono")
            page.wait_for_timeout(1300)
            assert page.inner_text("#crono") != antes, "el cronómetro no corre"
            page.click("#crono")

            page.locator("#indice button").nth(2).click()
            page.locator("#lamina [data-ventana]").first.click()
            expect(page.locator("#velo")).to_be_visible()
            for _ in range(4):
                page.keyboard.press("Tab")
            assert page.evaluate("!!document.activeElement.closest('#popup')"), "Tab se sale de la ventana abierta"
            page.keyboard.press("Escape")
            expect(page.locator("#velo")).to_be_hidden()
            foco = page.evaluate("document.activeElement && document.activeElement.hasAttribute('data-ventana')")
            assert foco, "al cerrar la ventana el foco no vuelve al botón que la abrió"

            sobra = page.evaluate("(() => { const e = document.getElementById('escena'); return e.scrollWidth - e.clientWidth; })()")
            assert sobra <= 0, f"#escena tiene barra horizontal ({sobra}px)"

            # teclado: el foco no se pierde al cambiar de sección
            page.locator("#indice button").nth(0).click()
            assert page.evaluate("document.activeElement.getAttribute('aria-current')") == "step", "tras elegir en el índice, el foco se pierde"
            page.locator("#lamina [data-ir='sig']").focus()
            page.keyboard.press("Enter")
            assert page.evaluate("document.activeElement.matches('#lamina h2')"), "tras «Siguiente» en la lámina, el foco no va al título"
            assert page.get_attribute("#lamina", "aria-live") is None, "la lámina entera se lee en voz alta en cada cambio"

            # número de una sección hecha: se lee sobre su fondo (también la «Tarea», en bosque)
            for i in range(n):
                page.locator("#indice button").nth(i).click()
            page.locator("#indice button").nth(0).click()
            colores = page.evaluate("[...document.querySelectorAll('#indice .hecha .num')].map(e => [getComputedStyle(e).color, getComputedStyle(e).backgroundColor])")
            assert colores and all(c != f for c, f in colores), f"número invisible en una sección hecha: {colores}"

            tn.sin_desborde(page, "plantilla 1366")
            tn.sin_emojis(page, "plantilla 1366")
            assert not errores, errores
            page.close()

            # 1b · un título con < y & se muestra tal cual (no se interpreta como HTML)
            page = b.new_page(viewport={"width": 1366, "height": 768})
            raro = PLANTILLA.read_text(encoding="utf-8").replace('data-titulo="¿Cómo te llamas?"', 'data-titulo="Uno &lt; dos &amp; tres"', 1)
            page.route("**" + RUTA, lambda r: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=raro))
            page.goto(base + RUTA)
            assert titulo(page) == "Uno < dos & tres", f"título mal mostrado: {titulo(page)!r}"
            page.close()

            # 2 · celular
            page = b.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
            page.goto(base + RUTA)
            tn.sin_desborde(page, "plantilla 390")
            assert "plegado" in (page.get_attribute("#app", "class") or ""), "en celular el menú empieza plegado"
            page.set_viewport_size({"width": 1366, "height": 768})
            page.wait_for_timeout(150)
            assert "plegado" not in (page.get_attribute("#app", "class") or ""), "al pasar a pantalla ancha, el menú no se despliega"
            page.close()

            # 3 · sala en vivo: guarda el estado y sigue al profe
            page = b.new_page(viewport={"width": 1366, "height": 768})
            page.add_init_script(SALA_FALSA)
            page.goto(base + RUTA)
            expect(page.locator("#guard")).to_have_text("Guardado")
            page.click("#bSig")
            page.wait_for_function("window.__docs['sesion/estado'] && window.__docs['sesion/estado'].pantalla === 1")
            page.evaluate("window.__empujar('sesion/estado', {pantalla: 3})")
            expect(page.locator("#indice button").nth(3)).to_have_attribute("aria-current", "step")
            page.close()

            # 4 · reducir movimiento
            ctx = b.new_context(viewport={"width": 1366, "height": 768}, reduced_motion="reduce")
            page = ctx.new_page()
            page.goto(base + RUTA)
            dur = page.evaluate("getComputedStyle(document.getElementById('lamina')).animationDuration")
            assert dur in ("0s", "1e-05s", "0.00001s"), f"con «reducir movimiento» la lámina sigue animada ({dur})"
            ctx.close()

            # 5 · cifrada y abierta por el cargador, como un tablero publicado (profe con sesión)
            import base64
            iv = os.urandom(12)
            binario = iv + AESGCM(CLAVE).encrypt(iv, PLANTILLA.read_bytes(), None)
            tn.api(base, "semilla", {"arbol": {"admins": {}, "claves": {TABLERO: base64.urlsafe_b64encode(CLAVE).decode().rstrip("=")},
                                               "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}}}})
            ctx = tn.contexto(b, base, usuario=tn.PROFE, ancho=1920, alto=1080)
            ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin$"), lambda r: r.fulfill(status=200, content_type="application/octet-stream", body=binario))
            page = ctx.new_page()
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))
            page.goto(base + "/" + TABLERO + ".html")
            expect(page.locator("#lamina h2")).to_be_visible()
            page.wait_for_function("getComputedStyle(document.getElementById('lamina')).zoom !== '1'")  # la plantilla pide el ajuste
            fondo = page.evaluate("getComputedStyle(document.querySelector('#lado .etiqueta')).backgroundColor")
            assert fondo not in ("rgba(0, 0, 0, 0)", ""), "publicada, la etiqueta de nivel pierde componentes.css"
            page.mouse.move(960, 4)  # en computador la barra aparece al acercar el ratón arriba (tablero-ajustes.js)
            page.click("#bSig")
            assert page.locator("#indice button").nth(1).get_attribute("aria-current") == "step"
            tn.sin_desborde(page, "plantilla publicada 1920")
            assert not errores, errores
            ctx.close()
            b.close()
    finally:
        proc.terminate()
    print("OK: plantilla base de los tableros")
    return 0


if __name__ == "__main__":
    sys.exit(main())
