#!/usr/bin/env python3
"""Prueba de navegador del espacio del profe (panel.html) y del perfil del estudiante (estudiantes.html).

Uso: python3 tests/e2e/espacio_navegador.py [--capturas /tmp/espacio-capturas]
Levanta helpers/rtdb-servidor.mjs (emula Realtime Database con database.rules.json) y sustituye el
SDK de Firebase por helpers/firebase-falso.js. Crece con cada tarea del plan:
  estudiantes()  invitación, lista vacía, idioma y nivel, quitar con confirmación (Tarea 3)
  unirse()       el estudiante abre la invitación, entra con Google y ve a su profe (Tarea 4)
Sin desborde a 390 y 1366. Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn  # servidor(), api(), contexto(), sin_desborde(), sin_emojis()
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "google.com", "email": "ana@ejemplo.co", "displayName": "Ana Gómez"}
EST = {"uid": "est1", "isAnonymous": False, "provider": "google.com", "email": "vale@ejemplo.co", "displayName": "Valentina Ríos"}
COD, VIEJO = "abc123def456", "old000old000"
LARGO = "Maximiliano Alejandro de la Santísima Trinidad Fernández-Villavicencio Ortega"[:80]
CAPTURAS: Path | None = None


def foto(page, nombre):
    if CAPTURAS:
        page.screenshot(path=str(CAPTURAS / f"{nombre}.png"), full_page=True)


def sin_desborde(page, donde):
    """Como tn.sin_desborde, pero contra el ancho pedido: en el teléfono emulado la ventana se ensancha con el contenido."""
    ancho = page.evaluate("document.documentElement.scrollWidth") - page.viewport_size["width"]
    assert ancho <= 1, f"{donde}: desborde horizontal de {ancho}px"


def semilla(base, **extra):
    arbol = {"admins": {}, "profes": {"profe1": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": "aprobado"},
                                      "profe2": {"nombre": "Bea", "correo": "bea@ejemplo.co", "estado": "aprobado"}}}
    arbol.update(extra)
    tn.api(base, "semilla", {"arbol": arbol})


def arbol(base, ruta=""):
    v = tn.api(base, "arbol")
    for p in [x for x in ruta.split("/") if x]:
        v = (v or {}).get(p) if isinstance(v, dict) else None
    return v


def esperar(page, base, ruta, valor, ms=4000):
    """Espera a que la base tenga `valor` en `ruta` (las escrituras van por la red del servidor de pruebas)."""
    for _ in range(ms // 100):
        if arbol(base, ruta) == valor:
            return
        page.wait_for_timeout(100)
    assert arbol(base, ruta) == valor, (ruta, arbol(base, ruta), valor)


def pestana(page, nombre):
    tab = page.get_by_role("tab", name=nombre)
    tab.click()
    expect(tab).to_have_attribute("aria-selected", "true")


def estudiantes(browser, base):
    """Tarea 3 · invitación y lista de estudiantes."""
    semilla(base)
    ctx = tn.contexto(browser, base, PROFE)
    page = ctx.new_page()
    page.goto(base + "/panel.html")
    expect(page.get_by_role("tab", name="Estudiantes")).to_have_attribute("aria-selected", "true")
    url = page.locator("[data-inv-url]")
    expect(url).to_contain_text("estudiantes.html?invita=")
    codigo = arbol(base, "invitacionDe/profe1")
    assert re.fullmatch(r"[0-9a-z]{12}", codigo or ""), codigo
    expect(page.locator("[data-al-vacio]")).to_contain_text("Comparte tu enlace para que tus estudiantes se unan")
    page.get_by_role("button", name="Copiar enlace").click()
    expect(page.locator("[data-aviso]")).to_contain_text("Enlace copiado")
    assert page.evaluate("navigator.clipboard.readText()") == base + "/estudiantes.html?invita=" + codigo
    sin_desborde(page, "estudiantes vacío 1366")
    foto(page, "estudiantes-vacio-1366")

    # enlace nuevo: pide confirmación y el viejo deja de servir
    page.get_by_role("button", name="Crear un enlace nuevo").click()
    dlg = page.locator("#dlg-confirmar")
    expect(dlg).to_be_visible()
    expect(dlg).to_contain_text("dejará de servir")
    dlg.locator("[data-si]").click()
    expect(page.locator("[data-aviso]")).to_contain_text("Enlace nuevo")
    nuevo = arbol(base, "invitacionDe/profe1")
    assert nuevo != codigo and arbol(base, "invitaciones/" + codigo) is None
    expect(url).to_contain_text(nuevo)

    # dos estudiantes sembrados: nivel e idioma editables
    t = tn.api(base, "arbol")
    t["alumnos"] = {"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1764000000000, "idioma": "en", "nivel": "A2"},
                               "est2": {"nombre": LARGO, "unido": 1764100000000}}}
    tn.api(base, "semilla", {"arbol": t})
    page.reload()
    filas = page.locator("[data-alumno]")
    expect(filas).to_have_count(2)
    expect(filas.nth(0)).to_contain_text(LARGO[:20])  # «Maximiliano» antes que «Valentina»
    val = page.locator("[data-alumno='est1']")
    val.get_by_label("Nivel").select_option("B1")
    expect(page.locator("[data-aviso]")).to_contain_text("Guardado")
    esperar(page, base, "alumnos/profe1/est1/nivel", "B1")
    val.get_by_label("Idioma").select_option("pt")
    esperar(page, base, "alumnos/profe1/est1/idioma", "pt")
    sin_desborde(page, "estudiantes con nombre largo 1366")
    foto(page, "estudiantes-1366")

    # quitar: cancelar no cambia nada; confirmar lo saca
    val.get_by_role("button", name=re.compile("Quitar")).click()
    expect(dlg).to_be_visible()
    expect(dlg).to_contain_text("Valentina Ríos")
    dlg.locator("[data-no]").click()
    expect(dlg).to_be_hidden()
    assert arbol(base, "alumnos/profe1/est1") is not None
    val.get_by_role("button", name=re.compile("Quitar")).click()
    dlg.locator("[data-si]").click()
    expect(page.locator("[data-alumno]")).to_have_count(1)
    assert arbol(base, "alumnos/profe1/est1") is None

    # las tareas siguen en su pestaña
    pestana(page, "Tareas")
    expect(page.locator("#p-tareas h2").first).to_be_visible()
    expect(page.locator("#p-estudiantes")).to_be_hidden()
    ctx.close()

    # teléfono
    ctx = tn.contexto(browser, base, PROFE, ancho=390, alto=844, movil=True)
    page = ctx.new_page()
    page.goto(base + "/panel.html")
    expect(page.locator("[data-alumno]")).to_have_count(1)
    sin_desborde(page, "estudiantes 390")
    tn.sin_emojis(page, "estudiantes 390")
    foto(page, "estudiantes-390")
    ctx.close()


def con_google(ctx, cuenta):
    """La próxima «Entrar con Google» de este contexto entra con `cuenta` (firebase-falso.js)."""
    import json
    ctx.add_init_script("sessionStorage.setItem('__fb_google', " + json.dumps(json.dumps(cuenta)) + ")")


def unirse(browser, base):
    """Tarea 4 · unirse con la invitación y perfil base."""
    semilla(base, invitaciones={COD: {"profe": "profe1", "nombreProfe": "Ana Gómez", "creada": 1764000000000}},
            invitacionDe={"profe1": COD})
    ctx = tn.contexto(browser, base, ancho=390, alto=844, movil=True)
    con_google(ctx, EST)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?invita=" + COD)
    boton = page.get_by_role("button", name="Entrar con Google para unirte a la clase de Ana Gómez")
    expect(boton).to_be_visible()
    sin_desborde(page, "invitación 390")
    foto(page, "invitacion-390")
    boton.click()
    expect(page.locator("[data-perfil]")).to_contain_text("Tu profe: Ana Gómez")
    expect(page.locator("h1")).to_contain_text("Valentina")
    assert arbol(base, "alumnos/profe1/est1/nombre") == "Valentina Ríos"
    assert "invita=" not in page.url, page.url
    sin_desborde(page, "perfil 390")
    foto(page, "perfil-base-390")
    # al volver sin parámetros, el perfil
    page.goto(base + "/estudiantes.html")
    expect(page.locator("[data-perfil]")).to_contain_text("Tu profe: Ana Gómez")
    # la práctica sigue a mano
    page.goto(base + "/estudiantes.html?t=a1-esta-es-mi-familia")
    expect(page.locator(".pr-practica[data-fase='inicio']")).to_be_visible()
    ctx.close()

    # código viejo: un mensaje claro y nada más
    ctx = tn.contexto(browser, base)
    con_google(ctx, EST)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?invita=" + VIEJO)
    expect(page.locator("h1")).to_contain_text("Este enlace ya no sirve")
    assert page.get_by_role("button", name=re.compile("Google")).count() == 0
    sin_desborde(page, "invitación vencida 1366")
    ctx.close()

    # sin invitación y sin sesión: la página de repaso de siempre
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    expect(page.locator("#pr-app h1")).to_be_visible()
    assert page.locator("[data-perfil]").count() == 0
    ctx.close()


def main():
    global CAPTURAS
    if "--capturas" in sys.argv:
        CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1]); CAPTURAS.mkdir(parents=True, exist_ok=True)
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)
            estudiantes(browser, base)
            unirse(browser, base)
            browser.close()
        print("OK · espacio del profe y perfil del estudiante")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
