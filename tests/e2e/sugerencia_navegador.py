#!/usr/bin/env python3
"""Sugerencia de tableros según el desempeño (22-dic-2026): lo que ve el profe en la ficha y en el selector.

Uso: python3 tests/e2e/sugerencia_navegador.py [--capturas /tmp/sug]
Estudiantes ficticios en la base emulada (helpers/rtdb-servidor.mjs). La regla, caso por caso, está en progreso.test.mjs;
aquí se comprueba que el panel la muestra con su porqué. Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "google.com", "email": "ana@ejemplo.co", "displayName": "Ana Gómez"}
DIA = 86400000
# Relativa a hoy: con una fecha fija, a los 30 días sin actividad la ficha propone un repaso y esta prueba vencía (31-dic-2026).
T0 = int(time.time() * 1000) - 20 * DIA


def entrega(a, b, fecha, errores=0):
    return {"nombre": "x", "fecha": fecha, "puntaje": {"aciertos": a, "total": b}, "lengua": "es",
            "errores": [{"escrito": f"mal {i}", "correcto": f"bien {i}"} for i in range(errores)]}


def tarea(tablero, est, a, b, fecha, errores=0):
    return {"dueno": "profe1", "tablero": tablero, "creada": fecha - DIA, "para": est, "entregas": {est: entrega(a, b, fecha, errores)}}


def hecho(titulo, t):
    return {"titulo": titulo, "t": t, "paso": 9, "de": 9}


def media_ruta(nivel):
    """La primera mitad (o un tablero más) de la ruta del nivel, leída de assets/progreso.js: crece al publicar tableros."""
    js = (Path(__file__).resolve().parents[2] / "assets" / "progreso.js").read_text(encoding="utf-8")
    ruta = re.findall(rf"'({nivel}-[a-z0-9-]+)'", js[js.index("var ORDEN = ["):].split("];", 1)[0])
    assert len(ruta) >= 6, ruta
    return ruta[:(len(ruta) + 1) // 2]


def semilla(base):
    tn.api(base, "semilla", {"arbol": {
        "admins": {},
        "profes": {"profe1": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "alumnos": {"profe1": {
            "nueva": {"nombre": "Estudiante Nueva", "unido": T0, "idioma": "es", "nivel": "A2"},
            "floja": {"nombre": "Estudiante Refuerzo", "unido": T0, "idioma": "es", "nivel": "A2"},
            "pocos": {"nombre": "Estudiante Pocos", "unido": T0, "idioma": "es", "nivel": "A2"},
            "bien": {"nombre": "Estudiante Avanza", "unido": T0, "idioma": "es", "nivel": "B1"}}},
        "avance": {"profe1": {
            "floja": {"a2-en-el-medico": hecho("En el médico", T0), "a2-me-encanta-esa-cancion": hecho("Me encanta esa canción", T0 + 7 * DIA)},
            "pocos": {"a2-en-el-medico": hecho("En el médico", T0)},
            "bien": {n: hecho(n, T0 + 7 * i * DIA) for i, n in enumerate(media_ruta("b1"))}}},
        "tareasPorProfe": {"profe1": {f"t00000000{i}": True for i in range(1, 7)}},
        "tareas": {
            "t000000001": tarea("a2-en-el-medico", "floja", 9, 10, T0 + DIA, 1),
            "t000000002": tarea("a2-me-encanta-esa-cancion", "floja", 4, 10, T0 + 8 * DIA, 6),
            "t000000003": tarea("a2-en-el-medico", "pocos", 10, 10, T0 + DIA),
            "t000000004": tarea("b1-asi-se-prepara", "bien", 9, 10, T0 + DIA, 1),
            "t000000005": tarea("b1-para-donde-va", "bien", 9, 10, T0 + 8 * DIA, 1),
            "t000000006": tarea("b1-la-entrevista", "bien", 10, 10, T0 + 15 * DIA)},
    }})


def sugerido(page, base, est, tablero):
    """Abre la ficha y espera a que la sugerencia sea la esperada (las tareas llegan después del primer pintado)."""
    page.goto(base + "/panel.html#e=" + est)
    expect(page.locator("[data-ficha]")).to_be_visible()
    caja = page.locator("[data-fi-proxima], [data-fi-primeros]").first
    expect(caja.locator("[data-sugerido]").first).to_have_attribute("data-sugerido", tablero)
    return caja


def main():
    capturas = None
    if "--capturas" in sys.argv:
        capturas = Path(sys.argv[sys.argv.index("--capturas") + 1]); capturas.mkdir(parents=True, exist_ok=True)
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)
            semilla(base)
            ctx = tn.contexto(browser, base, PROFE)
            ctx.set_default_timeout(8000)
            page = ctx.new_page()
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))
            foto = lambda n: capturas and page.screenshot(path=str(capturas / f"{n}.png"))

            caja = sugerido(page, base, "nueva", "a2-en-el-medico")
            expect(caja).to_contain_text("Aún no tiene clases ni tareas")
            foto("1-nueva")
            print("[OK] 1 estudiante nueva: primero de la ruta y dice que no hay datos")

            caja = sugerido(page, base, "floja", "a2-me-encanta-esa-cancion")
            expect(caja).to_contain_text("Sacó 40 % en la tarea de este tablero")
            foto("2-refuerzo")
            tn.sin_desborde(page, "ficha refuerzo")
            # «Otra opción» ofrece seguir la ruta: el profe decide
            caja.locator("[data-otra]").click()
            expect(page.locator("[data-fi-proxima] [data-sugerido]")).to_have_attribute("data-sugerido", "a2-este-bus-me-sirve")
            # el selector recomienda el que quedó a la vista (Arley, 25-dic-2026: antes volvía al primero)
            page.locator('[data-fi-proxima] [data-prep-abrir]').first.click()
            d = page.locator("dialog[data-selector][open]")
            expect(d.locator("[data-sel-sug]")).to_have_attribute("data-sel-sug", "a2-este-bus-me-sirve")
            foto("3-selector")
            d.locator(".sel__x").click()
            # «Ver el tablero» lo abre en otra pestaña, igual que al preparar
            ver = page.locator("[data-fi-proxima] [data-ver-tablero]")
            expect(ver).to_have_attribute("href", "a2-este-bus-me-sirve.html")
            expect(ver).to_have_attribute("target", "_blank")
            print("[OK] 2 tarea floja sin superar: retomar ese tablero, con su porqué; «Otra opción» sigue la ruta; el selector coincide")

            caja = sugerido(page, base, "pocos", "a2-me-encanta-esa-cancion")
            expect(caja).to_contain_text("Todavía son pocos datos")
            foto("4-pocos")
            print("[OK] 3 una sola tarea, aunque perfecta: sigue la ruta y avisa que hay pocos datos")

            caja = sugerido(page, base, "bien", "b2-se-estima-que")
            expect(caja).to_contain_text("está listo para B2")
            foto("5-sube")
            # la cabecera sigue a «Otra opción» y «Preparar clase» no sale dos veces
            page.goto(base + "/panel.html#e=nueva")
            expect(page.locator("[data-ficha]")).to_have_attribute("data-ficha", "nueva")
            expect(page.locator("[data-ficha]").get_by_role("button", name="Preparar clase")).to_have_count(1)
            print("[OK] 4 tres tareas recientes altas y media ruta vista: sugiere el primero de la ruta del nivel siguiente")

            # la lista de estudiantes ofrece preparar con la misma sugerencia
            page.goto(base + "/panel.html#estudiantes")
            expect(page.locator('[data-al-preparar="a2-en-el-medico"]').first).to_be_visible()
            page.set_viewport_size({"width": 390, "height": 800})
            sugerido(page, base, "pocos", "a2-me-encanta-esa-cancion")
            tn.sin_desborde(page, "ficha 390")
            foto("6-celular")
            print("[OK] 5 lista de estudiantes y celular (390 px) sin desborde")
            assert not errores, errores
            browser.close()
    finally:
        proc.terminate()
    return 0


if __name__ == "__main__":
    sys.exit(main())
