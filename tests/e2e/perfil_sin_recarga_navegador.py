#!/usr/bin/env python3
"""Perfil del estudiante (Arley, 27-dic-2026): una sola tarea por tablero y sin recargar la página en cada clic.

Uso: python3 tests/e2e/perfil_sin_recarga_navegador.py [--capturas /tmp/perfil]
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
    import inicio_navegador as ini
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

ok = ini.ok
T = "b1-la-entrevista"
OTRA = "a2-en-el-medico"
ENCLASE = "b1-ya-supiste"   # tablero sin terminar: su tarea todavía no aparece


def auto(tablero, dias, entregas=None):
    return dict(ini.tarea(tablero, "e1", dias, entregas), etiqueta="Desde el tablero · Valentina")


def sembrar(base):
    ini.sembrar(base, {"e1": ("Valentina Ríos", "B1")}, {
        "t000000001": auto(T, 6), "t000000002": auto(T, 5), "t000000003": auto(T, 5), "t000000004": auto(T, 4),
        "t000000005": auto(OTRA, 9, ini.entrega("e1", 8, 10, 7, ini.ERRS)), "t000000006": auto(OTRA, 2),
        "t000000007": auto("b1-asi-se-prepara", 9, ini.entrega("e1", 8, 10, 7)), "t000000008": ini.tarea("b1-asi-se-prepara", "e1", 1),
        "t000000010": auto(ENCLASE, 1)},
        av={"e1": {T: ini.avance("La entrevista", 4, 9), OTRA: ini.avance("En el médico", 2, 9), ENCLASE: ini.avance("En clase", 1, 4)}})


def marcar(page):
    page.evaluate("window.__misma = 1")


def misma(page, donde):
    assert page.evaluate("window.__misma") == 1, donde + ": la página se recargó"


def recorrido(b, base, ancho, movil):
    sembrar(base)
    ctx, page = ini.abrir(b, base, ini.EST, "/estudiantes.html?perfil=1", ancho=ancho, movil=movil, local=json.dumps({"apoyo": "es", "nivel": "B1"}))
    vistas = lambda v: page.locator(f"[data-pf-v={v}]:visible").first
    enV = lambda v: page.locator(f"[data-perfil][data-pf-vista={v}]")
    expect(enV("inicio")).to_be_visible()
    marcar(page)
    vistas("tareas").click()
    expect(page.locator("[data-pf-porhacer] .pf__tarea")).to_have_count(2)
    expect(page.locator(f"[data-pf-porhacer] a[href*='{T}']")).to_have_attribute("href", f"estudiantes.html?t={T}&tarea=t000000004")
    expect(page.locator("[data-pf-porhacer] [data-pf-tarea=t000000008]")).to_have_count(1)
    expect(page.locator("[data-pf-hechas] .pf__tarea")).to_have_count(2)
    ini.foto(page, f"tareas-{ancho}")
    ok(f"{ancho}: cuatro tareas iguales salen como una; la ya entregada no vuelve; la que el profe dejó otra vez, sí")

    # el profe llega a la última página: la tarea aparece sola; volver atrás en el índice no la quita (avance.js)
    a = tn.api(base, "arbol"); a["avance"]["profe1"]["e1"][ENCLASE] = ini.avance("En clase", 0, 9)
    assert page.locator("[data-pf-tarea=t000000010]").count() == 0
    tn.api(base, "semilla", {"arbol": a})
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    expect(page.locator("[data-pf-porhacer] [data-pf-tarea=t000000010]")).to_be_visible()
    ok(f"{ancho}: la tarea aparece al terminar el tablero, no antes")

    page.locator(f"[data-pf-porhacer] a[href*='{T}']").click()
    expect(page.locator(".pr-practica[data-fase=inicio]")).to_be_visible()
    assert page.url.endswith(f"?t={T}&tarea=t000000004"), page.url
    assert page.evaluate("document.documentElement.dataset.fuente") == "arial"
    misma(page, "hacer la tarea")
    page.locator(".pb--main").click()
    expect(page.locator(".pr-practica[data-fase=inicio]")).to_have_count(0)
    page.locator(".pr-nav [data-pf-v=inicio]").click()
    expect(enV("inicio")).to_be_visible()
    expect(page.locator(".pr-nav [data-pf-v=inicio]")).to_have_attribute("aria-current", "page")
    assert page.evaluate("document.documentElement.dataset.fuente") is None
    assert not page.evaluate("document.body.matches('.pr-libro, .pr-v2')")
    misma(page, "de la práctica al inicio")
    page.locator("[data-practicar-link]:visible, .pf-vistas a[href*='repaso=1']:visible").first.click()   # en el celular está en las pestañas
    expect(page.locator("[data-practica], .pr-tema, .pr-barra").first).to_be_visible()
    misma(page, "practicar")
    ok(f"{ancho}: tarea, inicio y practicar sin recargar")

    page.go_back(); expect(enV("inicio")).to_be_visible()
    page.go_back(); expect(page.locator(".pr-practica")).to_be_visible()
    page.go_back(); expect(enV("tareas")).to_be_visible()
    page.go_forward(); expect(page.locator(".pr-practica")).to_be_visible()
    misma(page, "atrás y adelante")
    page.go_back(); expect(enV("tareas")).to_be_visible()
    ok(f"{ancho}: atrás y adelante llevan a donde estaba")

    # «Atrás» con una grabación sin enviar: pregunta, y al decir que no se queda donde estaba
    page.go_forward(); expect(page.locator(".pr-practica")).to_be_visible()
    page.evaluate("window.__se = LinguasPractica.sinEnviar; LinguasPractica.sinEnviar = () => true")
    preguntas = []
    page.once("dialog", lambda d: (preguntas.append(d.message), d.dismiss()))
    page.go_back(); page.wait_for_timeout(300)
    assert len(preguntas) == 1 and "grabación" in preguntas[0], preguntas
    expect(page.locator(".pr-practica")).to_be_visible()
    assert page.url.endswith(f"?t={T}&tarea=t000000004"), page.url
    page.evaluate("LinguasPractica.sinEnviar = window.__se")
    page.go_back(); expect(enV("tareas")).to_be_visible()
    ok(f"{ancho}: atrás con una grabación sin enviar pregunta antes de perderla")

    vistas("inicio").click()
    page.locator("[data-practicar-link]:visible, .pf-vistas a[href*='repaso=1']:visible").first.click()   # en el celular está en las pestañas
    tn.api(base, "semilla", {"arbol": arbol_con(base)})
    page.locator("[data-pf-v=inicio]:visible").first.click()   # en el celular, «Practicar» lleva las mismas pestañas del perfil
    vistas("tareas").click()
    expect(page.locator("[data-pf-porhacer] .pf__tarea")).to_have_count(4)
    misma(page, "tarea nueva mientras practicaba")
    ok(f"{ancho}: lo que dejó el profe mientras practicaba aparece al volver")

    # clic y otra vista antes de que termine de cargar
    page.goto(base + "/estudiantes.html?perfil=1", wait_until="domcontentloaded")
    marcar(page)
    page.locator("[data-practicar-link]:visible, .pf-vistas a[href*='repaso=1']:visible").first.click()   # en el celular está en las pestañas
    page.wait_for_timeout(1500)
    expect(page.locator("[data-perfil]")).to_have_count(0)
    misma(page, "practicar durante la carga")
    ok(f"{ancho}: cambiar de vista mientras carga no la pisa")
    ini.cerrar(ctx, page, f"perfil {ancho}")


def arbol_con(base):
    a = tn.api(base, "arbol")
    a["tareas"]["t000000009"] = ini.tarea("b1-si-llueve", "e1", 0)
    a["tareasPorProfe"]["profe1"]["t000000009"] = True
    a["tareasDe"]["e1"]["t000000009"] = True
    return a


def entregar(b, base):
    """Entrega la tarea, vuelve al perfil y ya no figura como pendiente. La práctica repetida no lleva el código viejo."""
    C = tn.TABLERO
    ini.sembrar(base, {"e1": ("Valentina Ríos", "A1")}, {"t000000003": auto(C, 5), "t000000004": auto(C, 4)}, av={"e1": {C: ini.avance("En el café", 4, 9)}})
    ctx, page = ini.abrir(b, base, ini.EST, "/estudiantes.html?perfil=1&v=tareas", local=json.dumps({"apoyo": "es", "nivel": "A1"}))
    href = page.locator("[data-pf-porhacer] .pf__hacer").get_attribute("href")
    tn.hacer_practica(page, base, base + "/" + href)
    marcar(page)
    page.locator("#pr-ent-nombre").fill("Valentina")
    page.locator("#pr-ent-nombre").press("Enter")
    expect(page.locator(".pr-enviado").first).to_contain_text("revisará")
    page.locator(".pr-nav [data-pf-v=tareas]").click()
    expect(page.locator("[data-pf-hechas] [data-pf-tarea=t000000004]")).to_be_visible()
    expect(page.locator(f"[data-pf-porhacer] a[href*='{C}']")).to_have_count(0)
    page.locator(f"[data-pf-tarea=t000000004] [data-pf-repetir]").click()
    expect(page.locator(".pr-practica")).to_be_visible()
    assert "tarea=" not in page.url
    misma(page, "entrega completa")
    ok("Entregada una, las repetidas desaparecen; repetir la actividad no vuelve a entregar")
    ini.cerrar(ctx, page, "entrega")


def main():
    if "--capturas" in sys.argv:
        ini.CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1]); ini.CAPTURAS.mkdir(parents=True, exist_ok=True)
    srv, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for ancho, movil in ((1366, False), (820, True), (390, True)):
                recorrido(b, base, ancho, movil)
            entregar(b, base)
            b.close()
    finally:
        srv.terminate()
    print("Todo pasa.")


if __name__ == "__main__":
    main()
