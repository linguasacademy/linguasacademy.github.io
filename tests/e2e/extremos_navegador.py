#!/usr/bin/env python3
"""Prueba de navegador con datos extremos (rediseño, fase 7, porción 1).

Uso: python3 tests/e2e/extremos_navegador.py [--capturas /tmp/extremos]
Nombres larguísimos sin espacios, correos raros, nombres con < > & y listas vacías en
entrar.html, panel.html (espacio del profe) y estudiantes.html (perfil del estudiante),
en 390×844 y 1366×800:
- nada desborda a lo ancho;
- los nombres se muestran como texto (no se interpretan como HTML);
- las listas vacías dicen qué hacer, sin «undefined» ni «null».
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

SIN_ESPACIOS = "Maximilianoalejandrodelasantisimatrinidadfernandezvillavicencioortega"[:80]
CORREO = "maximiliano.alejandro+clases-de-espanol-avanzado@subdominio.universidad-nacional.edu.co"
MARCADO = '<img src=x onerror="window.__xss=1"><b>Ana</b> & «Bea»'
PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "google.com", "email": CORREO, "displayName": SIN_ESPACIOS}
EST = {"uid": "est1", "isAnonymous": False, "provider": "google.com", "email": CORREO, "displayName": SIN_ESPACIOS}
TAMANOS = ((390, 844, True), (1366, 800, False))
CAPTURAS: Path | None = None


def sin_desborde(page, donde):
    ancho = page.evaluate("document.documentElement.scrollWidth") - page.viewport_size["width"]
    assert ancho <= 1, f"{donde}: desborde horizontal de {ancho}px"


def sin_vacios_raros(page, donde):
    texto = page.locator("body").inner_text()
    for malo in ("undefined", "null", "NaN", "[object Object]"):
        assert malo not in texto, f"{donde}: aparece «{malo}»"
    assert not page.evaluate("window.__xss"), f"{donde}: un nombre se interpretó como HTML"


def foto(page, nombre):
    if CAPTURAS:
        page.screenshot(path=str(CAPTURAS / f"{nombre}.png"), full_page=True)


def revisar(page, donde):
    page.wait_for_timeout(300)
    sin_desborde(page, donde)
    sin_vacios_raros(page, donde)
    foto(page, donde.replace(" ", "-"))


def entrar(nav, base):
    """Cuenta en revisión con nombre sin espacios y correo larguísimo."""
    for ancho, alto, movil in TAMANOS:
        tn.api(base, "semilla", {"arbol": {"profes": {"profe1": {"nombre": SIN_ESPACIOS, "correo": CORREO, "estado": "pendiente"}}}})
        ctx = tn.contexto(nav, base, PROFE, ancho, alto, movil)
        page = ctx.new_page()
        page.goto(base + "/entrar.html")
        expect(page.locator("[data-estado-linea]")).to_contain_text(CORREO)
        revisar(page, f"entrar estado {ancho}")
        ctx.close()


def panel(nav, base):
    """Espacio del profe: lista vacía, luego estudiantes con nombres extremos."""
    for ancho, alto, movil in TAMANOS:
        tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {"profe1": {"nombre": SIN_ESPACIOS, "correo": CORREO, "estado": "aprobado"}}}})
        ctx = tn.contexto(nav, base, PROFE, ancho, alto, movil)
        page = ctx.new_page()
        page.goto(base + "/panel.html#estudiantes")
        expect(page.locator("[data-al-vacio]")).to_be_visible()
        revisar(page, f"panel vacio {ancho}")
        # las secciones del panel están en la fila de arriba: se llega por el hash (revisión del 20-dic-2026)
        for pestana in ("inicio", "tareas"):
            page.goto(base + "/panel.html#" + pestana)
            expect(page.locator("#p-" + pestana)).to_be_visible()
            revisar(page, f"panel {pestana} vacio {ancho}")

        t = tn.api(base, "arbol")
        t["alumnos"] = {"profe1": {"est1": {"nombre": SIN_ESPACIOS, "unido": 1764000000000},
                                   "est2": {"nombre": MARCADO, "unido": 1764100000000}}}
        tn.api(base, "semilla", {"arbol": t})
        page.goto(base + "/panel.html#estudiantes")
        page.reload()
        expect(page.locator("[data-alumno]")).to_have_count(2)
        expect(page.locator("[data-alumno='est2']")).to_contain_text("<b>Ana</b>")
        revisar(page, f"panel estudiantes {ancho}")
        page.get_by_role("button", name="Ver la ficha de " + SIN_ESPACIOS).click()
        expect(page.locator("[data-ficha] h2").first).to_have_text(SIN_ESPACIOS)
        revisar(page, f"panel ficha {ancho}")
        ctx.close()


def perfil(nav, base):
    """Perfil del estudiante sin clases ni tareas y con profes de nombres extremos."""
    for ancho, alto, movil in TAMANOS:
        tn.api(base, "semilla", {"arbol": {
            "profes": {"profe1": {"nombre": SIN_ESPACIOS, "estado": "aprobado"}, "profe2": {"nombre": MARCADO, "estado": "aprobado"}},
            "alumnos": {"profe1": {"est1": {"nombre": SIN_ESPACIOS, "unido": 1764000000000}}, "profe2": {"est1": {"nombre": SIN_ESPACIOS, "unido": 1764000000000}}},
            "estudiantes": {"est1": {"nombre": SIN_ESPACIOS, "creado": 1, "profes": {"profe1": SIN_ESPACIOS, "profe2": MARCADO}}}}})
        ctx = tn.contexto(nav, base, EST, ancho, alto, movil)
        ctx.add_init_script("localStorage.setItem('la-estudiante', 'est1')")
        page = ctx.new_page()
        page.goto(base + "/estudiantes.html")
        expect(page.locator("[data-perfil]")).to_contain_text(SIN_ESPACIOS)
        revisar(page, f"perfil {ancho}")
        # sus profes están en «Mi cuenta» (perfil por vistas, revisión del 20-dic-2026)
        page.goto(base + "/estudiantes.html?perfil=1&v=cuenta")
        expect(page.locator("[data-perfil]")).to_contain_text("<b>Ana</b>")
        revisar(page, f"perfil cuenta {ancho}")
        ctx.close()


def main() -> int:
    global CAPTURAS
    if "--capturas" in sys.argv:
        CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1])
        CAPTURAS.mkdir(parents=True, exist_ok=True)
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            nav = p.chromium.launch()
            entrar(nav, base)
            panel(nav, base)
            perfil(nav, base)
            nav.close()
    finally:
        proc.terminate()
    print("OK: extremos_navegador")
    return 0


if __name__ == "__main__":
    sys.exit(main())
