#!/usr/bin/env python3
"""Prueba de navegador: entrada y primer día (propuestas 2, 4, 5, 10, 11 y 13 de la revisión del 31-dic-2026).

Uso: python3 tests/e2e/primer_dia_navegador.py [--capturas DIR]
- Acceso: «Iniciar sesión» y «Crear cuenta» a la vista sin bajar (1366×650 y celular), en ES, EN y PT.
- Solicitud en revisión: ofrece la clase de muestra, y esa clase abre con la cuenta sin aprobar; otro tablero no.
- Estudiante sin sesión: sin menú; al entrar, el menú vuelve.
- Profe sin estudiantes y estudiante recién llegado: foto cargada y un solo botón principal.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import inicio_navegador as I
    import prueba_navegador as Pr
except ImportError:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

tn = I.tn
DIR = Path(sys.argv[sys.argv.index("--capturas") + 1]) if "--capturas" in sys.argv else None
TITULO = {"es": "Iniciar sesión", "en": "Log in", "pt": "Entrar"}
NUEVO = {"uid": "n1", "isAnonymous": False, "provider": "google.com", "email": "luz@ejemplo.co", "displayName": "Luz Marín"}
VISTAS = ((1366, 650), (390, 844))


def foto(page, nombre):
    if DIR:
        DIR.mkdir(parents=True, exist_ok=True)
        page.wait_for_timeout(500)
        page.screenshot(path=str(DIR / f"{nombre}.png"))


def pagina(b, base, usuario, ancho, alto, crear=tn.contexto, lengua=None):
    ctx = crear(b, base, usuario=usuario, ancho=ancho, alto=alto, movil=ancho < 700)
    ctx.set_default_timeout(10000)
    if lengua:   # el perfil del estudiante toma la lengua guardada, no ?lang=
        ctx.add_init_script(f"localStorage.setItem('la-lang', '{lengua}')")
    page = ctx.new_page()
    page.fallos = []
    # el tablero de mentira no declara la transición entre páginas del sitio: Chrome la cancela y lo dice, sin más efecto
    page.on("pageerror", lambda e: None if "ViewTransition opt-in" in str(e) else page.fallos.append(str(e)))
    return ctx, page


def cerrar(ctx, page, donde):
    tn.sin_desborde(page, donde)
    assert not page.fallos, (donde, page.fallos)
    ctx.close()


def cargada(page, sel):
    page.wait_for_function("s => { const i = document.querySelector(s); return i && i.complete && i.naturalWidth > 0; }", arg=sel)


def recorrer(b, base, lengua, ancho, alto):
    n, q = f"{lengua}-{ancho}", "&lang=" + lengua
    I.sembrar(base, {})
    ctx, page = pagina(b, base, None, ancho, alto)
    page.goto(base + "/entrar.html?rol=profe" + q)
    m = page.locator('[data-modo="entrar"]')
    expect(m.locator("h1")).to_have_text(TITULO[lengua])
    expect(m.locator(".lead")).to_be_hidden()
    crear = m.locator('[data-ir="crear"]')
    expect(crear).to_have_count(1)
    expect(crear).to_be_visible()   # el formulario aparece un instante después; sin esperarlo, la medida sale vacía
    c = crear.bounding_box()
    assert c["y"] + c["height"] < alto, (n, "«Crear cuenta» queda fuera de la vista", c)
    foto(page, "acceso-" + n)
    cerrar(ctx, page, "acceso " + n)

    ctx, page = pagina(b, base, None, ancho, alto, lengua=lengua)
    page.goto(base + "/estudiantes.html?perfil=1")
    expect(page.locator(".perfil__google")).to_be_visible()
    expect(page.locator(".perfil h1")).to_have_text({"es": "Tu perfil", "en": "Your profile", "pt": "Seu perfil"}[lengua])
    expect(page.locator(".pr-nav .est-fila")).to_be_hidden()
    foto(page, "estudiante-sin-sesion-" + n)
    cerrar(ctx, page, "estudiante sin sesión " + n)

    for vista, sel in (("inicio", "[data-ini-vacio]"), ("estudiantes", "[data-al-vacio]"), ("tareas", "[data-te-vacio]")):
        ctx, page = pagina(b, base, I.PROFE, ancho, alto)
        page.goto(base + "/panel.html?lang=" + lengua + "#" + vista)
        expect(page.locator(sel)).to_be_visible()
        expect(page.locator(sel + " .btn--primary")).to_have_count(1)
        cargada(page, sel + " img")
        foto(page, f"profe-{vista}-{n}")
        if vista != "estudiantes" and lengua == "es":
            page.locator(sel + " .btn--primary").click()
            expect(page.locator("#al-nuevo")).to_be_focused()
        cerrar(ctx, page, f"profe {vista} {n}")

    I.sembrar(base, {"e1": ("Valentina Ríos", "A2")})
    ctx, page = pagina(b, base, I.EST, ancho, alto, lengua=lengua)
    page.goto(base + "/estudiantes.html?perfil=1")
    expect(page.locator(".pf-paso [data-pf-explorar]")).to_be_visible()
    expect(page.locator(".perfil .pb--pri")).to_have_count(1)
    cargada(page, ".pf-paso__foto img")
    if ancho > 700:
        expect(page.locator(".pr-nav .est-fila")).to_be_visible()
    foto(page, "estudiante-nuevo-" + n)
    cerrar(ctx, page, "estudiante nuevo " + n)

    tn.api(base, "semilla", {"arbol": {
        "admins": {}, "claves": {Pr.PRUEBA: Pr.CLAVE_TXT, Pr.OTRO: Pr.CLAVE_TXT},
        "profes": {"n1": {"nombre": "Luz Marín", "correo": "luz@ejemplo.co", "estado": "pendiente"}}}})
    ctx, page = pagina(b, base, NUEVO, ancho, alto, Pr.contexto)
    page.goto(base + "/entrar.html?rol=profe" + q)
    probar = page.locator("[data-estado-probar]")
    expect(probar).to_be_visible()
    foto(page, "en-revision-" + n)
    tn.sin_desborde(page, "en revisión " + n)
    if n == "es-1366":
        probar.click()
        expect(page.locator("#tablero-ok")).to_have_text(Pr.PRUEBA)
        assert page.evaluate("window.LA_PRUEBA") is True, "la muestra abre como prueba, no como profe aprobado"
        page.goto(base + f"/{Pr.OTRO}.html?probar=1")
        expect(page.locator('a[href="entrar.html"]')).to_be_visible()
        assert page.locator("#tablero-ok").count() == 0, "una cuenta sin aprobar abre otro tablero"
    assert not page.fallos, page.fallos
    ctx.close()


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for lengua in ("es", "en", "pt"):
                for ancho, alto in VISTAS:
                    recorrer(b, base, lengua, ancho, alto)
                print("ok  ", lengua, flush=True)
            b.close()
        print("OK: entrada y primer día")
        return 0
    finally:
        proc.terminate()


if __name__ == "__main__":
    sys.exit(main())
