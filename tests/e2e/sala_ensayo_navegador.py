#!/usr/bin/env python3
"""Auditoría integral (21-dic), sección 8: las diez pruebas de la sala en vivo, en un entorno de ensayo.

Entorno de ensayo = el sitio servido en local con helpers/rtdb-servidor.mjs (base emulada con las reglas reales
de database.rules.json) y el SDK falso de Firebase. Nada toca la base de producción.
El tablero es uno de prueba, cifrado con una clave de prueba como los reales, y usa el motor REAL de los tableros
estilo libro (assets/libro.js) con vivo.js, abrir.js y tablero-ajustes.js reales:
  1. el profe cambia de página → el estudiante la recibe;
  2. el estudiante responde → el profe ve la respuesta correspondiente;
  3. el estudiante pierde la conexión → se reincorpora sin perder el estado confirmado;
  4. el profe recarga → recupera su sala, la página y las respuestas;
  5. el estudiante gira la tablet → conserva la actividad;
  6. dos profes usan el mismo tablero → sus salas son independientes;
  7. el profe reinicia una página → solo esa página vuelve a empezar;
  8. se cierra la sala → los participantes reciben un aviso claro;
  9. un estudiante entra tarde → recibe el estado actual de la clase;
 10. varias respuestas seguidas → se conservan en orden y quedan coherentes.
Sale con 0 si todo pasa; 77 si falta Playwright.
"""
from __future__ import annotations

import base64
import json
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
    import sala_vivo_navegador as sv
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

PROFE2 = {"uid": "profe2", "isAnonymous": False, "provider": "password", "email": "beto@ejemplo.co", "displayName": "Beto Profe"}

sv.HTML = """<!doctype html><html lang="es"><head><meta charset="utf-8"><title>En el café</title>
<link rel="stylesheet" href="assets/libro.css"></head><body>
<div id="barra"><b id="tablero-ok">Lingua's Academy · Ensayo</b><span id="cuenta">1 / 3</span>
<div class="der"><span id="vivo" hidden></span><button id="reini" type="button">Reiniciar página</button>
<div id="lenguas"><button data-l="es" class="on">ES</button><button data-l="en">EN</button><button data-l="pt">PT</button></div></div></div>
<main id="mesa">
<button class="flecha" id="ant" aria-label="Anterior">‹</button>
<section class="doble activa" data-n="1"><div class="ej"><p class="t">¿Qué pides?</p>
  <button class="op" data-g="1" id="o1">un tinto</button><button class="op" data-g="1" data-ok id="o2">un café</button><button class="op" data-g="1" id="o3">una arepa</button>
  <button class="marca-si" id="m1">listo</button></div></section>
<section class="doble" data-n="2"><div class="ej"><p class="t">Completa.</p>
  <input class="hueco" data-a="quiero" id="h1" aria-label="hueco 1"> <button class="comp" id="c1">Comprobar</button>
  <textarea class="escribe" id="ta" aria-label="escribe"></textarea><span class="contador"></span></div></section>
<section class="doble" data-n="3"><div class="ej"><p class="t">Marca.</p>
  <button class="marca-si" id="m3a">a</button><button class="marca-si" id="m3b">b</button></div></section>
<button class="flecha" id="sig" aria-label="Siguiente">›</button>
</main>
<div id="velo"><div id="vent"><b id="vt"></b><span id="vs"></span></div></div>
<script>window.LIBRO = { gl: {} };</script>
<script src="vivo.js"></script>
<script src="assets/libro.js"></script>
</body></html>""".encode("utf-8")


def cuenta(pg):
    return pg.locator("#cuenta")


def abrir_sala(browser, base, usuario, errores, nombre):
    c = sv.contexto(browser, base, usuario)
    pg = c.new_page()
    pg.on("pageerror", lambda e: errores.append(f"{nombre}: {e}"))
    pg.goto(f"{base}/{sv.TABLERO}.html")
    expect(pg.locator("#tablero-ok")).to_be_visible()
    sv.desplegar(pg, ".abre")
    pg.locator("#vivoChip .abre").click()
    pg.wait_for_url(re.compile(r"\?sala=[0-9a-z]+"))
    expect(pg.locator("#tablero-ok")).to_be_visible()
    sala = re.search(r"sala=([0-9A-Za-z]+)", pg.url).group(1)
    return pg, sala


def entrar(browser, base, sala, errores, nombre, ancho=1366, alto=800):
    c = sv.contexto(browser, base)
    pg = c.new_page()
    pg.set_viewport_size({"width": ancho, "height": alto})
    pg.on("pageerror", lambda e: errores.append(f"{nombre}: {e}"))
    pg.goto(f"{base}/{sv.TABLERO}.html?sala={sala}")
    expect(pg.locator("#tablero-ok")).to_be_visible()
    expect(pg.locator("body")).to_have_class(re.compile(r"\balumno\b"))
    expect(pg.locator("#vivo")).to_have_text(re.compile("profe conduce"))   # ya tiene el registro de la página
    return pg


def clase(pg, sel, nombre):
    expect(pg.locator(sel)).to_have_class(re.compile(rf"\b{nombre}\b"))


def sin_clase(pg, sel, nombre):
    expect(pg.locator(sel)).not_to_have_class(re.compile(rf"\b{nombre}\b"))


def registro(base, sala, fin):
    """Las acciones del registro de la página (salas/<s>/d/vivo_*) que ya contiene `fin` (cada página tiene el suyo)."""
    for _ in range(40):
        d = tn.api(base, "arbol")["salas"][sala].get("d") or {}
        for k, v in d.items():
            if k.startswith("vivo") and isinstance(v, dict) and v.get("j"):
                acts = json.loads(v["j"]).get("acts") or []
                if any(str(a.get("p", "")).endswith(fin) for a in acts):
                    return acts
        time.sleep(0.25)
    return None


def main():
    proc, base = tn.servidor()
    errores: list[str] = []
    hechas: list[str] = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {
                "profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"},
                "profe2": {"nombre": "Beto Profe", "correo": "beto@ejemplo.co", "estado": "aprobado"}},
                "claves": {sv.TABLERO: base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")}}})
            profe, sala = abrir_sala(browser, base, tn.PROFE, errores, "profe")
            est = entrar(browser, base, sala, errores, "est", 1024, 768)   # tablet horizontal
            expect(est.locator("#vivo")).to_have_text(re.compile("profe conduce"))
            expect(profe.locator("#vivo")).to_have_text(re.compile("Estudiante en línea"))

            # 2. el estudiante responde y el profe ve esa misma respuesta
            est.locator("#o1").click()
            clase(profe, "#o1", "mal")
            est.locator("#o2").click()
            clase(profe, "#o2", "ok")
            sin_clase(profe, "#o1", "mal")
            hechas.append("2 el estudiante responde y el profe ve la respuesta")

            # 1. el profe cambia de página y el estudiante la recibe
            profe.locator("#sig").click()
            expect(cuenta(est)).to_have_text("2 / 3")
            expect(est.locator(".doble.activa #h1")).to_be_visible()
            hechas.append("1 el profe cambia de página y el estudiante la recibe")

            # 10. varias respuestas seguidas: orden y coherencia
            est.locator("#h1").press_sequentially("quiero", delay=15)
            est.locator("#c1").click()
            est.locator("#ta").press_sequentially("uno dos tres", delay=10)
            expect(profe.locator("#h1")).to_have_value("quiero")
            clase(profe, "#h1", "ok")
            expect(profe.locator("#ta")).to_have_value("uno dos tres")
            expect(profe.locator(".doble.activa .contador")).to_have_text("3 palabras")
            acts = registro(base, sala, "uno dos tres")
            assert acts, "el registro de la página no guardó las respuestas"
            gs = [a["g"] for a in acts]
            assert gs == sorted(gs) and len(set(gs)) == len(gs), f"registro desordenado o con repetidos: {gs}"
            escritos = [a["p"].split("\u0001", 1)[1] for a in acts if a["p"].startswith("I:") and "\u0001" in a["p"]]
            ta = [t for t in escritos if t and "uno dos tres".startswith(t)]
            assert ta == sorted(ta, key=len) and ta[-1] == "uno dos tres", f"lo escrito no quedó en orden: {ta}"
            hechas.append("10 varias respuestas seguidas, en orden")

            # 3. el estudiante pierde la conexión y vuelve sin perder lo confirmado
            est.evaluate("__fbRed(false)")
            profe.locator("#sig").click()
            est.evaluate("__fbRed(true)")
            expect(cuenta(est)).to_have_text("3 / 3")
            profe.locator("#ant").click()
            expect(cuenta(est)).to_have_text("2 / 3")
            expect(est.locator("#h1")).to_have_value("quiero")
            expect(est.locator("#ta")).to_have_value("uno dos tres")
            est.reload()
            expect(cuenta(est)).to_have_text("2 / 3")
            expect(est.locator("#h1")).to_have_value("quiero")
            expect(est.locator("#ta")).to_have_value("uno dos tres")
            hechas.append("3 el estudiante pierde la conexión y se reincorpora")

            # 5. el estudiante gira la tablet
            est.set_viewport_size({"width": 768, "height": 1024})
            expect(cuenta(est)).to_have_text("2 / 3")
            expect(est.locator("#ta")).to_have_value("uno dos tres")
            est.locator("#ta").fill("uno dos tres cuatro")
            expect(profe.locator("#ta")).to_have_value("uno dos tres cuatro")
            est.set_viewport_size({"width": 1024, "height": 768})
            expect(est.locator("#ta")).to_have_value("uno dos tres cuatro")
            hechas.append("5 el estudiante gira la tablet")

            # 4. el profe recarga y recupera su sala
            profe.reload()
            expect(profe.locator("#tablero-ok")).to_be_visible()
            assert f"sala={sala}" in profe.url, profe.url
            expect(cuenta(profe)).to_have_text("2 / 3")
            expect(profe.locator("#ta")).to_have_value("uno dos tres cuatro")
            expect(profe.locator("#vivo")).to_have_text(re.compile("Estudiante en línea"))
            profe.locator("#sig").click()
            expect(cuenta(est)).to_have_text("3 / 3")
            profe.locator("#ant").click()
            expect(cuenta(est)).to_have_text("2 / 3")
            hechas.append("4 el profe recarga y recupera la sesión")

            # 7. el profe reinicia una página: solo esa vuelve a empezar
            profe.locator("#reini").click()
            expect(profe.locator("#h1")).to_have_value("")
            expect(est.locator("#h1")).to_have_value("")
            expect(est.locator("#ta")).to_have_value("")
            sin_clase(est, "#h1", "ok")
            est.locator("#h1").fill("quiero")
            expect(profe.locator("#h1")).to_have_value("quiero")
            profe.locator("#ant").click()
            expect(cuenta(est)).to_have_text("1 / 3")
            clase(est, "#o2", "ok")
            clase(profe, "#o2", "ok")
            hechas.append("7 el profe reinicia solo una página")

            # 9. un estudiante entra tarde y recibe el estado actual
            tarde = entrar(browser, base, sala, errores, "tarde")
            expect(cuenta(tarde)).to_have_text("1 / 3")
            clase(tarde, "#o2", "ok")
            profe.locator("#sig").click()
            expect(cuenta(tarde)).to_have_text("2 / 3")
            expect(tarde.locator("#h1")).to_have_value("quiero")
            hechas.append("9 un estudiante entra tarde y recibe el estado actual")

            # 6. dos profes con el mismo tablero: salas independientes
            profe2, sala2 = abrir_sala(browser, base, PROFE2, errores, "profe2")
            assert sala2 != sala
            est2 = entrar(browser, base, sala2, errores, "est2")
            expect(cuenta(est2)).to_have_text("1 / 3")
            # recién llegado, el estudiante espera el registro de la página antes de que un toque cuente
            # (libro.js descarta el toque mientras tanto); se toca hasta que su pantalla lo muestra
            for _ in range(10):
                est2.locator("#o3").click()
                if "mal" in (est2.locator("#o3").get_attribute("class") or ""):
                    break
                est2.wait_for_timeout(200)
            clase(est2, "#o3", "mal")
            clase(profe2, "#o3", "mal")
            profe.locator("#ant").click()
            expect(cuenta(est)).to_have_text("1 / 3")
            sin_clase(profe, "#o3", "mal")
            sin_clase(est, "#o3", "mal")
            profe2.locator("#sig").click()
            profe2.locator("#sig").click()
            expect(cuenta(est2)).to_have_text("3 / 3")
            expect(cuenta(est)).to_have_text("1 / 3")
            clase(est, "#o2", "ok")
            arbol = tn.api(base, "arbol")
            assert arbol["salas"][sala]["dueno"] == "profe1" and arbol["salas"][sala2]["dueno"] == "profe2"
            hechas.append("6 dos profes con el mismo tablero, salas independientes")

            assert tn.api(base, "rechazos") == [], tn.api(base, "rechazos")

            # 8. se cierra la sala: aviso claro para los participantes; la otra sala sigue
            sv.desplegar(profe, ".sale")
            profe.locator("#vivoChip .sale").click()
            profe.locator("#vivoChip .si").click()
            for pg in (est, tarde):
                expect(pg.get_by_text(re.compile("cerr", re.I)).first).to_be_visible()
            profe2.locator("#ant").click()
            expect(cuenta(est2)).to_have_text("2 / 3")
            hechas.append("8 se cierra la sala y los participantes lo ven")

            assert not errores, errores
            browser.close()
    finally:
        proc.terminate()
        for h in hechas:
            print("[OK]", h)
    print(f"OK: sala_ensayo_navegador ({len(hechas)} de 10 pruebas de la sección 8)")


if __name__ == "__main__":
    main()
