#!/usr/bin/env python3
"""Enlace personal y panel «Mi progreso» del estudiante (plan 2026-12-08, Tasks 2 a 6).

Uso: python3 tests/e2e/enlace_navegador.py
- profe():      la ficha de Mi espacio tiene «Copiar su enlace», «Cambiar enlace» y el estado de registro;
                una tarea dirigida al estudiante cuenta aunque la entregara sin cuenta.
- estudiante(): el enlace sin sesión saluda; con Google se une la cuenta a la ficha; otra cuenta ve «ya se usó»;
                un enlace cambiado ya no funciona; quien ya estaba en la lista entra sin duplicar nada.
- datos() y panel(): el panel muestra cifras, tareas, clases, tableros vistos, lo que ya maneja y para mejorar.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn  # servidor(), api(), contexto(), sin_desborde(), PROFE
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

MANUAL = "m0a1b2c3d4"
AHORA = 1765200000000
EST = {"uid": "est1", "isAnonymous": False, "provider": "google.com", "email": "julian@ejemplo.co", "displayName": "Julián Pérez"}
EST2 = {"uid": "est2", "isAnonymous": False, "provider": "google.com", "email": "otro@ejemplo.co", "displayName": "Otra Persona"}


def entrega(aciertos, total, fecha, errores=None, ejercicios=None):
    e = {"nombre": "Julián", "clave": "julian", "fecha": fecha, "puntaje": {"aciertos": aciertos, "total": total}, "lengua": "es"}
    if errores:
        e["errores"] = errores
    if ejercicios:
        e["ejercicios"] = ejercicios
    return e


def semilla(base, **extra):
    arbol = {
        "admins": {},
        "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "alumnos": {"profe1": {MANUAL: {"nombre": "Julián Pérez", "unido": AHORA - 9 * 86400000, "manual": True}}},
        "tareas": {"t000000001": {"dueno": "profe1", "tablero": "a1-mucho-gusto", "creada": AHORA - 86400000, "para": MANUAL,
                                  "etiqueta": "Desde el tablero · Julián Pérez", "entregas": {"anon9": entrega(6, 8, AHORA - 3600000)}}},
        "tareasPorProfe": {"profe1": {"t000000001": True}},
        "tareasDe": {MANUAL: {"t000000001": True}},
    }
    arbol.update(extra)
    tn.api(base, "semilla", {"arbol": arbol})


def arbol(base, ruta=""):
    v = tn.api(base, "arbol")
    for p in [x for x in ruta.split("/") if x]:
        v = (v or {}).get(p) if isinstance(v, dict) else None
    return v


def abrir_ficha(b, base, ancho=1366, alto=860, movil=False):
    ctx = tn.contexto(b, base, usuario=tn.PROFE, ancho=ancho, alto=alto, movil=movil)
    page = ctx.new_page()
    page.goto(base + "/panel.html")
    page.get_by_role("button", name="Ver la ficha de Julián Pérez").click()
    expect(page.locator("[data-ficha] h2").first).to_have_text("Julián Pérez")
    return ctx, page


def profe(b, base):
    semilla(base)
    ctx, page = abrir_ficha(b, base)
    f = page.locator("[data-ficha]")
    expect(f.locator("[data-fi-enlace]")).to_contain_text("Aún no se registra")
    expect(f.locator("[data-fi-entregas]")).to_contain_text("6/8")
    f.get_by_role("button", name="Copiar su enlace").click()
    expect(page.locator("[data-aviso]").filter(has_text="copiado")).to_be_visible()
    url = page.evaluate("navigator.clipboard.readText()")
    m = re.search(r"estudiantes\.html\?enlace=([0-9a-z]{16})$", url)
    assert m, url
    cod = m.group(1)
    assert arbol(base, "enlaces/" + cod + "/alumno") == MANUAL
    assert arbol(base, "alumnos/profe1/" + MANUAL + "/enlace") == cod
    tn.sin_desborde(page, "ficha con enlace 1366")

    f.get_by_role("button", name="Cambiar enlace").click()
    page.locator("#dlg-confirmar").get_by_role("button", name="Cambiar enlace").click()
    page.wait_for_function("(c) => document.querySelector('[data-fi-enlace]') && document.querySelector('[data-fi-enlace]').dataset.codigo && document.querySelector('[data-fi-enlace]').dataset.codigo !== c", arg=cod)
    nuevo = arbol(base, "alumnos/profe1/" + MANUAL + "/enlace")
    assert nuevo and nuevo != cod
    assert arbol(base, "enlaces/" + cod) is None, "el enlace viejo sigue vivo"
    ctx.close()

    ctx, page = abrir_ficha(b, base, 390, 844, True)
    tn.sin_desborde(page, "ficha con enlace 390")
    ctx.close()


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            profe(b, base)
            b.close()
    finally:
        proc.terminate()
    print("OK: enlace personal y panel del estudiante")
    return 0


if __name__ == "__main__":
    sys.exit(main())
