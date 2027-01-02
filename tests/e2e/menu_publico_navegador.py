#!/usr/bin/env python3
"""Prueba de navegador del menú de las páginas públicas (index, entrar, suscripción, 404).

Uso: python3 tests/e2e/menu_publico_navegador.py
- Auditoría del 19-dic-2026: la cabecera pública no repite los botones de la portada. Sin sesión no
  tiene enlaces ni «Registrarse», solo «Entrar»; con la sesión del profe ofrece «Tableros».
- Con la sesión abierta desaparece el enlace de la cuenta («Entrar»), también en la 404 (que no carga
  Firebase y se guía por el perfil guardado).
- Catálogo y Mi espacio son del profe: sin enlace a la zona de estudiantes y sin «Inicio» en el
  menú del teléfono (el logo ya lleva al inicio).
- En todas las páginas, el botón del menú del teléfono es el ícono (tres rayas), sin la palabra «Menú»,
  y cabe en su caja también a 320 px; al abrirlo cambia su etiqueta para el lector de pantalla.
- El lado profe tiene una sola fila arriba: Inicio · Tableros · Estudiantes · Tareas (en el teléfono, en el menú).
  Estudiantes absorbe Avance (revisión de perfiles, 20 dic. 2026).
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

PAGINAS = ["/index.html", "/practicar.html", "/entrar.html", "/suscripcion.html", "/404.html"]
# Con sesión aprobada, entrar.html redirige sola al espacio del profe: no entra en ese recorrido.
CON_SESION = ["/index.html", "/practicar.html", "/suscripcion.html", "/404.html"]
REGISTRO = ".nav a[href$='entrar.html#crear'], #menu a[href$='entrar.html#crear'], [data-cuenta-link]"


def solo_perfiles(browser, base):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    for ruta in PAGINAS:
        page.goto(base + ruta)
        visibles = [a.inner_text().strip() for a in page.locator(".nav__links a").all() if a.is_visible()]
        if ruta == "/practicar.html":
            # La página del estudiante; la portada le habla al profe (Arley, 1-ene-2027, 22:34Z)
            assert visibles == ["Practicar", "Tableros", "Preguntas", "Para profes"], f"{ruta}: enlaces de la página del estudiante {visibles}"
        elif ruta == "/index.html":
            assert visibles == MENU, f"{ruta}: enlaces de la portada {visibles}"
        else:
            assert visibles == [], f"{ruta}: la cabecera pública sin sesión no lleva enlaces {visibles}"
        assert page.locator(".nav .nav__registro").count() == 0, f"{ruta}: «Registrarse» repetido"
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
            expect(page.locator("[data-fila='inicio']").first).not_to_have_attribute("hidden", "")
            if movil:
                page.locator(".menu-btn").click()
            n = sum(a.is_visible() for a in page.locator(".nav a[href*='estudiantes.html'], #menu a[href*='estudiantes.html']").all())
            assert n == 0, f"{ruta}: no debe enlazar la zona de estudiantes ({n})"
            n = sum(a.is_visible() for a in page.locator("#menu a[href='./']").all())
            assert n == 0, f"{ruta}: «Inicio» sobra en el menú del teléfono ({n})"
        ctx.close()


SITIO = """() => [...document.querySelectorAll('.nav .brand, .nav__links a, .nav .idioma-menu, .nav__entrar, .menu-btn')].filter(e => e.offsetParent)
  .map(e => { const r = e.getBoundingClientRect(); return [e.textContent.trim(), Math.round(r.left), Math.round(r.top), Math.round(r.right)]; })"""
MENU = ["Cómo funciona", "Explorar tableros", "Preguntas", "Para estudiantes"]


def menu_igual_en_el_catalogo(browser, base):
    """Visitante: al pasar de la portada a los tableros el menú sigue completo y nada se corre (Arley, 1-ene-2027)."""
    for ancho, movil in ((1366, False), (1200, False), (820, True), (390, True), (320, True)):
        ctx = tn.contexto(browser, base, ancho=ancho, alto=844, movil=movil)
        page = ctx.new_page()
        sitios = []
        for ruta in ("/index.html", "/tableros.html"):
            page.goto(base + ruta)
            expect(page.locator(".nav__entrar")).to_be_visible()
            sitios.append(page.evaluate(SITIO))
            if page.locator(".menu-btn").is_visible():
                page.locator(".menu-btn").click()
            textos = [a.inner_text().strip() for a in page.locator(".nav__links a, #menu a").all() if a.is_visible()]
            assert [t for t in textos if t != "Iniciar sesión"] == MENU, f"{ruta} {ancho}: menú {textos}"
        assert sitios[0] == sitios[1], f"{ancho}: el menú se corre de una página a otra: {sitios}"
        if movil:
            page.locator("#menu a", has_text="Preguntas").click()
        else:
            page.locator(".nav__links a", has_text="Preguntas").click()
        page.wait_for_url(lambda u: u.endswith(("/#preguntas", "/index.html#preguntas")))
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


def fila_del_profe(browser, base):
    """Inicio · Tableros · Estudiantes · Tareas arriba, la pestaña actual marcada, y el hash cambia la vista."""
    ctx = tn.contexto(browser, base, usuario=tn.PROFE, ancho=1366, alto=800, movil=False)
    page = ctx.new_page()
    for ruta, actual in (("/tableros.html", "Tableros"), ("/panel.html", "Inicio"), ("/panel.html#estudiantes", "Estudiantes"), ("/panel.html#tareas", "Tareas")):
        page.goto(base + ruta)
        fila = page.locator(".nav__links a[data-fila]")
        expect(fila.nth(3)).to_be_visible(timeout=6000)
        textos = [a.inner_text().strip() for a in fila.all() if a.is_visible()]
        assert textos == ["Inicio", "Tableros", "Estudiantes", "Tareas"], f"{ruta}: fila {textos}"
        expect(page.locator(".nav__links a[aria-current]:visible")).to_have_text(actual)
        if ruta.startswith("/panel.html#"):
            expect(page.locator("#p-" + ruta.split("#")[1])).to_be_visible()
    ctx.close()
    for ancho in (320, 390):
        ctx = tn.contexto(browser, base, usuario=tn.PROFE, ancho=ancho, alto=740, movil=True)
        page = ctx.new_page()
        page.goto(base + "/panel.html")
        page.locator(".menu-btn").click()
        textos = [a.inner_text().strip() for a in page.locator("#menu a[data-fila]").all() if a.is_visible()]
        assert textos == ["Inicio", "Tableros", "Estudiantes", "Tareas"], f"menú {ancho}: {textos}"
        ctx.close()


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            solo_perfiles(browser, base)
            sin_registro_con_sesion(browser, base)
            espacio_del_profe(browser, base)
            menu_igual_en_el_catalogo(browser, base)
            boton_del_menu(browser, base)
            fila_del_profe(browser, base)
            browser.close()
    finally:
        proc.terminate()
    print("OK: menú público")
    return 0


if __name__ == "__main__":
    sys.exit(main())
