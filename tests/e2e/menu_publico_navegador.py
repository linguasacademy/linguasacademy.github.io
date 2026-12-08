#!/usr/bin/env python3
"""Prueba de navegador del menú de las páginas públicas (index, entrar, suscripción, 404).

Uso: python3 tests/e2e/menu_publico_navegador.py
- El menú de arriba (escritorio y teléfono) solo ofrece «Estudiante» y «Profesor»: «Tableros»
  queda dentro del espacio del profe.
- Sin sesión se ve «Registrarse»; con la sesión abierta desaparece del menú de escritorio y del
  menú del teléfono, también en la 404 (que no carga Firebase y se guía por el perfil guardado).
  Con sesión tampoco queda el enlace de la cuenta («Entrar» / «Mis tableros»): sobra junto a «Profesor».
- Catálogo y Mi espacio son del profe: sin enlace a la zona de estudiantes y sin «Inicio» en el
  menú del teléfono (el logo ya lleva al inicio).
- En todas las páginas, el botón del menú del teléfono es el ícono (tres rayas), sin la palabra «Menú»,
  y cabe en su caja también a 320 px; al abrirlo cambia su etiqueta para el lector de pantalla.
- En el espacio del profe, las tres pestañas (Estudiantes, Agenda, Tareas) caben enteras a 320 px.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn  # servidor(), contexto(), api(), PROFE
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PAGINAS = ["/index.html", "/entrar.html", "/suscripcion.html", "/404.html"]
# Con sesión aprobada, entrar.html redirige sola al espacio del profe: no entra en ese recorrido.
CON_SESION = ["/index.html", "/suscripcion.html", "/404.html"]
REGISTRO = ".nav a[href$='entrar.html#crear'], #menu a[href$='entrar.html#crear'], [data-cuenta-link]"


def solo_perfiles(browser, base):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    for ruta in PAGINAS:
        page.goto(base + ruta)
        textos = page.locator(".nav__links a").all_inner_texts()
        assert textos == ["Estudiante", "Profesor"], f"{ruta}: menú de arriba {textos}"
        en_hoja = [t.strip() for t in page.locator("#menu > a:not(.btn):not(.sheet__sec)").all_text_contents()]
        assert en_hoja == ["Estudiante", "Profesor"], f"{ruta}: menú del teléfono {en_hoja}"
        expect(page.locator(".nav .nav__registro")).to_be_visible()
    ctx.close()


def sin_registro_con_sesion(browser, base):
    tn.api(base, "semilla", {"arbol": {"profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}}}})
    for ancho, movil in ((1366, False), (390, True)):
        ctx = tn.contexto(browser, base, usuario=tn.PROFE, ancho=ancho, alto=844, movil=movil)
        page = ctx.new_page()
        for ruta in CON_SESION:
            page.goto(base + ruta)
            if movil:
                page.locator(".menu-btn").click()
                expect(page.locator("#menu")).to_be_visible()
            regs = page.locator(REGISTRO)
            for i in range(regs.count()):
                expect(regs.nth(i)).to_be_hidden(timeout=4000)
        ctx.close()


def espacio_del_profe(browser, base):
    for ancho, movil in ((1366, False), (390, True)):
        ctx = tn.contexto(browser, base, usuario=tn.PROFE, ancho=ancho, alto=844, movil=movil)
        page = ctx.new_page()
        for ruta in ("/tableros.html", "/panel.html"):
            page.goto(base + ruta)
            n = page.locator(".nav a[href*='estudiantes.html'], #menu a[href*='estudiantes.html']").count()
            assert n == 0, f"{ruta}: no debe enlazar la zona de estudiantes ({n})"
            n = page.locator("#menu a[href='./']").count()
            assert n == 0, f"{ruta}: «Inicio» sobra en el menú del teléfono ({n})"
        ctx.close()


def boton_del_menu(browser, base):
    for usuario, rutas in ((None, PAGINAS + ["/tableros.html"]), (tn.PROFE, ["/tableros.html", "/panel.html"])):
        for ancho in (320, 390):
            ctx = tn.contexto(browser, base, usuario=usuario, ancho=ancho, alto=740, movil=True)
            page = ctx.new_page()
            for ruta in rutas:
                page.goto(base + ruta)
                b = page.locator(".menu-btn")
                expect(b).to_be_visible()
                donde = f"{ruta} {ancho}{' (profe)' if usuario else ''}"
                assert b.locator("svg.menu-btn__ico").count() == 1, f"{donde}: el botón del menú no es el ícono"
                assert b.inner_text().strip() == "", f"{donde}: el botón del menú lleva texto: {b.inner_text()!r}"
                cabe = page.evaluate("(() => { const e = document.querySelector('.menu-btn'); return e.scrollWidth <= e.clientWidth + 1; })()")
                assert cabe, f"{donde}: el contenido se sale del botón del menú"
                b.click()
                assert b.get_attribute("aria-expanded") == "true", f"{donde}: el menú no abre"
                assert "Cerrar" in (b.get_attribute("aria-label") or ""), f"{donde}: la etiqueta no cambia al abrir"
                b.click()
            ctx.close()


def pestanas_caben(browser, base):
    for ancho, lengua in ((320, "es"), (390, "es"), (320, "en"), (320, "pt")):
        ctx = tn.contexto(browser, base, usuario=tn.PROFE, ancho=ancho, alto=740, movil=True)
        page = ctx.new_page()
        page.goto(base + "/panel.html?lang=" + lengua)
        expect(page.locator(".pest__tab").last).to_be_visible()
        r = page.evaluate("(() => { const p = document.querySelector('.pest'); const q = p.getBoundingClientRect();"
                          " return [...p.querySelectorAll('.pest__tab')].map(t => { const b = t.getBoundingClientRect();"
                          " return [t.textContent.trim(), b.left >= q.left - 1 && b.right <= q.right + 1]; }); })()")
        cortadas = [t for t, cabe in r if not cabe]
        assert not cortadas, f"panel {ancho} {lengua}: pestañas cortadas {cortadas}"
        ctx.close()


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            solo_perfiles(browser, base)
            sin_registro_con_sesion(browser, base)
            espacio_del_profe(browser, base)
            boton_del_menu(browser, base)
            pestanas_caben(browser, base)
            browser.close()
    finally:
        proc.terminate()
    print("OK: menú público")
    return 0


if __name__ == "__main__":
    sys.exit(main())
