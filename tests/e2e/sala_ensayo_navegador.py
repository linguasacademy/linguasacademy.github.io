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
Auditoría de acceso y clases en vivo (21-dic):
 11. (3.1) el estudiante recarga con el profe en otra página → nunca ve la página 1: queda en «Preparando tu
     clase…» hasta tener página y respuestas, y el indicador no dice «Sincronizado/Conectado» antes de eso.
 12. (6.1) el profe recarga justo cuando el estudiante responde → la respuesta no se pierde.
 13. (6.1) un texto largo escrito por partes → llega entero (la presencia cabe en el límite de las reglas).
 14. (6.1) el profe pierde la conexión mientras el estudiante hace 25 acciones → al volver llegan las 25.
 15. (6.2) el estudiante se queda sin conexión mientras el profe hace 25 cambios → al volver se pone al día
     sin perder lo que él escribió entretanto.
Clase en vivo (25-dic): 16 a 24, descritas en su sitio.
 25. (1-ene-2027) los dos escriben a la vez en la misma casilla → queda lo de ambos, también con corte y recarga.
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
  <button class="marca-si" id="m1">listo</button></div>
  <div class="pz" id="pz" style="--r:1.5;width:300px;height:200px"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">
  <button class="pto" id="q1" data-w="el mesero" style="left:30%;top:40%">1</button><span class="rot" style="left:30%;top:40%">el mesero</span>
  <button class="pto" id="q2" data-w="la taza" style="left:70%;top:60%">2</button><span class="rot" style="left:70%;top:60%">la taza</span></div></section>
<section class="doble" data-n="2"><div class="ej"><p class="t">Completa.</p>
  <input class="hueco" data-a="quiero" id="h1" aria-label="hueco 1"> <button class="comp" id="c1">Comprobar</button>
  <textarea class="escribe" id="ta" aria-label="escribe"></textarea><span class="contador"></span></div></section>
<section class="doble" data-n="3"><div class="ej"><p class="t">Marca.</p>
  <a class="lima t" id="lima" href="https://linguasacademy.github.io/estudiantes.html?t=a1-en-el-cafe" target="_blank" data-en="Open the practice" data-pt="Abrir a prática">Abrir la práctica</a>
  <button class="marca-si" id="m3a">a</button><button class="marca-si" id="m3b">b</button>
  <div class="it"><div class="t" id="tb" data-en='<button class="op" data-g="9" data-ok id="t1">la taza</button><button class="op" data-g="9" id="t2">the cup</button>'><button class="op" data-g="9" data-ok id="t1">la taza</button><button class="op" data-g="9" id="t2">la xícara</button></div></div></div></section>
<button class="flecha" id="sig" aria-label="Siguiente">›</button>
</main>
<div id="velo"><div id="vent"><b id="vt"></b><span id="vs"></span></div></div>
<script>window.LIBRO = { gl: {} };</script>
<script src="vivo.js"></script>
<script src="assets/libro.js"></script>
</body></html>""".encode("utf-8")


# Vigía (3.1): en cada cuadro anota qué página se ve con el tablero a la vista y, mientras está tapado,
# qué dice el indicador de conexión del estudiante.
VIGIA = """(() => {
  window.__vistas = []; window.__redTapado = []; let n = 0;
  const f = () => {
    const m = document.querySelector('#mesa'), a = m && m.querySelector('.doble.activa'), r = document.getElementById('vivoRed');
    const tapado = !m || document.documentElement.classList.contains('lb-prep') || getComputedStyle(m).visibility === 'hidden';
    if (a && !tapado) { const i = [...m.querySelectorAll('.doble')].indexOf(a); if (__vistas[__vistas.length - 1] !== i) __vistas.push(i); }
    if (r && tapado) { const e = r.getAttribute('data-estado'); if (__redTapado[__redTapado.length - 1] !== e) __redTapado.push(e); }
    if (++n < 900) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
})();"""


CORTES: list[tuple[str, str]] = []   # peticiones que no terminaron, por pantalla


def anota_error(errores, nombre, e):
    # WebKit avisa como error de la página la petición al servidor de pruebas (/__rtdb/, transporte del SDK falso)
    # que la propia recarga corta; con Firebase real no hay tal petición. Cualquier otro error cuenta.
    if "/__rtdb/" in str(e) and "access control checks" in str(e):
        return
    errores.append(f"{nombre}: {e}")


def vigila_cortes(pg, cortes, nombre):
    pg.on("requestfailed", lambda r: cortes.append((nombre, r.url)))


def sin_cortes_de_prueba(errores, cortes):
    """WebKit a veces da ese mismo corte sin decir la dirección («Load failed»): se descarta solo si en esa pantalla
    lo único que se cortó fueron peticiones al servidor de pruebas (/__rtdb/)."""
    def de_prueba(x):
        n, _, m = x.partition(": ")
        urls = [u for q, u in cortes if q == n]
        return m in ("Load failed", "TypeError: Load failed") and urls and all("/__rtdb/" in u for u in urls)
    return [x for x in errores if not de_prueba(x)]


def cuenta(pg):
    return pg.locator("#cuenta")


def abrir_sala(browser, base, usuario, errores, nombre):
    c = sv.contexto(browser, base, usuario)
    pg = c.new_page()
    vigila_cortes(pg, CORTES, nombre)
    pg.on("pageerror", lambda e: anota_error(errores, nombre, e))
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
    vigila_cortes(pg, CORTES, nombre)
    pg.on("pageerror", lambda e: anota_error(errores, nombre, e))
    pg.goto(f"{base}/{sv.TABLERO}.html?sala={sala}")
    expect(pg.locator("#tablero-ok")).to_be_visible()
    expect(pg.locator("body")).to_have_class(re.compile(r"\balumno\b"))
    expect(pg.locator("#vivo")).to_have_text(re.compile("profe está en línea"))   # ya tiene el registro de la página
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


def iguales(a, b, sel, cond, que):
    """Espera a que la casilla diga lo mismo en las dos pantallas y cumpla la condición."""
    va = vb = None
    for _ in range(80):
        va, vb = a.locator(sel).input_value(), b.locator(sel).input_value()
        if va == vb and cond(va):
            return va
        time.sleep(0.1)
    raise AssertionError((que, va, vb))


def escribir_a_la_vez(profe, est, browser, base, sala, errores):
    while not cuenta(profe).inner_text().startswith("1 "):
        profe.locator("#ant").click()
    profe.locator("#sig").click()
    expect(cuenta(est)).to_have_text("2 / 3")
    profe.locator("#reini").click()
    if profe.locator("#lbReini").count() and profe.locator("#lbReini").is_visible():
        profe.locator("#reini").click()
    for pg in (profe, est):
        expect(pg.locator("#ta")).to_have_value("")
    time.sleep(0.6)
    # 0) lo que se escribe nada más llegar a la página, antes de tener su registro (red lenta), tampoco se pierde
    est.evaluate("""() => { const f = window.fetch; window.__f = f;
        window.fetch = (u, o) => String(u).includes('/__rtdb/leer') ? new Promise(r => setTimeout(r, 900)).then(() => f(u, o)) : f(u, o); }""")
    est.locator("#ta").focus()
    profe.locator("#reini").click()
    est.wait_for_function("document.activeElement.id !== 'ta'")          # la página se rehízo
    est.locator("#ta").press_sequentially("rápido")
    iguales(profe, est, "#ta", lambda v: v == "rápido", "escribir nada más llegar")
    est.evaluate("window.fetch = window.__f")
    est.locator("#ta").press("Control+A")
    est.keyboard.press("Delete")
    iguales(profe, est, "#ta", lambda v: v == "", "vacía otra vez")
    # a) parten del mismo texto; el profe escribe al principio y el estudiante al final, letra a letra y a la vez
    est.locator("#ta").click()
    est.keyboard.type("Ayer fui al mercado")
    iguales(profe, est, "#ta", lambda v: v == "Ayer fui al mercado", "texto de partida")
    profe.locator("#ta").click()
    profe.keyboard.press("Control+Home")
    for p, e in zip("Mira: otra vez. ", " y compré ñame. "):
        profe.keyboard.type(p)
        est.keyboard.type(e)
    v = iguales(profe, est, "#ta", lambda v: len(v) == 51, "principio y final")
    assert v == "Mira: otra vez. Ayer fui al mercado y compré ñame. ", v
    # b) los dos al final, en el mismo punto: cada uno sigue su propia frase, sin mezclarse letra a letra
    profe.keyboard.press("Control+End")
    for p, e in zip("PROFE1234", "alumno567"):
        profe.keyboard.type(p)
        est.keyboard.type(e)
    v = iguales(profe, est, "#ta", lambda v: len(v) == 69, "los dos al final")
    assert "PROFE1234" in v and "alumno567" in v, v
    # c) uno borra mientras el otro escribe
    est.keyboard.press("Control+Home")
    for e in "Oye, ":
        est.keyboard.type(e)
        profe.keyboard.press("Backspace")
    v = iguales(profe, est, "#ta", lambda v: len(v) == 69, "uno borra y otro escribe")
    assert v.startswith("Oye, Mira: otra vez."), v
    # d) el estudiante se queda sin conexión, los dos siguen, y al volver se juntan
    antes = v
    est.evaluate("__fbRed(false)")
    est.keyboard.press("Control+Home")
    est.keyboard.type("[sin red] ")
    profe.keyboard.press("Control+End")
    profe.keyboard.type(" [profe sigue]")
    time.sleep(0.5)
    est.evaluate("__fbRed(true)")
    v = iguales(profe, est, "#ta", lambda v: "sin red" in v and "profe sigue" in v, "corte del estudiante")
    assert sorted(v) == sorted(antes + "[sin red] " + " [profe sigue]"), v
    # e) recarga el estudiante y, después, el profe: queda lo mismo y se puede seguir escribiendo a la vez
    time.sleep(0.8)
    for pg in (est, profe):
        pg.reload()
        expect(pg.locator("#tablero-ok")).to_be_visible()
        iguales(profe, est, "#ta", lambda x: x == v, "recarga")
    expect(est.locator("#vivo")).to_have_text(re.compile("online|línea"))
    time.sleep(0.6)
    est.locator("#ta").click(); est.keyboard.press("Control+Home")
    profe.locator("#ta").click(); profe.keyboard.press("Control+End")
    for p, e in zip("12345", "abcde"):
        profe.keyboard.type(p)
        est.keyboard.type(e)
    w = iguales(profe, est, "#ta", lambda x: len(x) == len(v) + 10, "tras recargar")
    assert w == "abcde" + v + "12345", w
    # quien entra después ve el texto junto
    tarde = sv.contexto(browser, base).new_page()
    tarde.on("pageerror", lambda e: anota_error(errores, "tarde25", e))
    tarde.goto(f"{base}/{sv.TABLERO}.html?sala={sala}")
    expect(tarde.locator("#ta")).to_have_value(w)
    tarde.context.close()


# Uso: python3 tests/e2e/sala_ensayo_navegador.py [chromium|firefox|webkit]   (por defecto, chromium)
NAV = next((a for a in sys.argv[1:] if a in ("chromium", "firefox", "webkit")), "chromium")


def main():
    proc, base = tn.servidor()
    errores: list[str] = []
    hechas: list[str] = []
    try:
        with sync_playwright() as p:
            browser = getattr(p, NAV).launch()
            tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {
                "profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"},
                "profe2": {"nombre": "Beto Profe", "correo": "beto@ejemplo.co", "estado": "aprobado"}},
                "claves": {sv.TABLERO: base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")}}})
            profe, sala = abrir_sala(browser, base, tn.PROFE, errores, "profe")
            est = entrar(browser, base, sala, errores, "est", 1024, 768)   # tablet horizontal
            expect(est.locator("#vivo")).to_have_text(re.compile("profe está en línea"))
            expect(profe.locator("#vivo")).to_have_text(re.compile("Estudiante en línea"))

            # 2. el estudiante responde y el profe ve esa misma respuesta
            est.locator("#o1").click()
            clase(profe, "#o1", "mal")
            est.locator("#o2").click()
            clase(profe, "#o2", "ok")
            sin_clase(profe, "#o1", "mal")
            hechas.append("2 el estudiante responde y el profe ve la respuesta")

            # 16. círculos de la foto (Arley, 22-dic): en pantallas estrechas el motor añade a la foto una capa de
            # fondo (img.pz-fondo) solo en ese aparato; el clic en un círculo tiene que llegar igual, en los dos sentidos
            est.evaluate("""() => { const z = document.querySelector('#pz'); if (!z.querySelector('.pz-fondo')) {
                const f = document.createElement('img'); f.className = 'pz-fondo'; f.alt = ''; f.style.display = 'none'; z.insertBefore(f, z.firstChild); } }""")
            assert profe.locator("#pz .pz-fondo").count() == 0, "el profe no debía tener la capa de fondo"
            est.locator("#q1").click()
            clase(profe, "#q1", "visto")
            expect(profe.locator("#vt")).to_have_text("el mesero")
            profe.locator("#velo").click()
            expect(est.locator("#velo")).not_to_have_class(re.compile(r"\bver\b"))
            profe.locator("#q2").click()
            clase(est, "#q2", "visto")
            expect(est.locator("#vt")).to_have_text("la taza")
            est.locator("#velo").click()
            expect(profe.locator("#velo")).not_to_have_class(re.compile(r"\bver\b"))
            # la foto cambia de tamaño sin que cambie la ventana (hoja de estilos tardía): los círculos se recolocan
            antes = profe.evaluate("""() => { const z = document.querySelector('#pz'), q = document.querySelector('#q1');
                const a = { estilo: z.getAttribute('style'), x: parseFloat(q.style.left), w: z.clientWidth, h: z.clientHeight };
                z.style.width = a.w / 2 + 'px'; z.style.height = a.h / 2 + 'px'; return a; }""")
            profe.wait_for_function("x => Math.abs(parseFloat(document.querySelector('#q1').style.left) - x / 2) < 2", arg=antes["x"])
            profe.evaluate("e => document.querySelector('#pz').setAttribute('style', e)", antes["estilo"])
            profe.wait_for_function("x => Math.abs(parseFloat(document.querySelector('#q1').style.left) - x) < 2", arg=antes["x"])
            hechas.append("16 los círculos de la foto se sincronizan aunque un aparato tenga la capa de fondo")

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
            est.add_init_script(VIGIA)
            est.reload()
            expect(cuenta(est)).to_have_text("2 / 3")
            expect(est.locator("#h1")).to_have_value("quiero")
            expect(est.locator("#ta")).to_have_value("uno dos tres")
            hechas.append("3 el estudiante pierde la conexión y se reincorpora")
            # 11. (3.1) al recargar no se ve la página 1 ni «Conectado» antes de tener la página y las respuestas
            est.wait_for_timeout(300)
            vistas = est.evaluate("window.__vistas")
            assert vistas == [1], f"al recargar el estudiante vio las páginas {[v + 1 for v in vistas]} (solo debía ver la 2)"
            red = est.evaluate("window.__redTapado")
            assert "ok" not in red, f"el indicador dijo «Conectado» con el tablero aún tapado: {red}"
            expect(est.locator("#lbPrep")).to_have_count(0)
            hechas.append("11 al recargar entra directo en la página del profe")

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

            # 12. (6.1) el profe recarga en el mismo instante en que el estudiante responde: la respuesta no se pierde
            est.locator("#ta").fill("cinco seis")
            profe.reload()
            expect(cuenta(profe)).to_have_text("2 / 3")
            expect(profe.locator("#ta")).to_have_value("cinco seis")
            expect(est.locator("#ta")).to_have_value("cinco seis")
            hechas.append("12 el profe recarga justo cuando el estudiante responde y no se pierde")

            # 13. (6.1) un texto largo escrito por partes llega entero (la cola de la presencia cabe en las reglas)
            largo = " ".join(f"palabra{n}" for n in range(170))
            for k in range(1, 11):
                est.locator("#ta").fill(largo[: len(largo) * k // 10])
            expect(profe.locator("#ta")).to_have_value(largo)
            assert tn.api(base, "rechazos") == [], tn.api(base, "rechazos")
            hechas.append("13 un texto largo llega entero")

            # 14. (6.1) el profe pierde la conexión mientras el estudiante hace 25 acciones: al volver llegan todas
            antes = len(registro(base, sala, largo[-12:]) or [])
            profe.evaluate("__fbRed(false)")
            for _ in range(25):
                est.locator("#c1").click()
            profe.evaluate("__fbRed(true)")
            for _ in range(60):
                acts = registro(base, sala, largo[-12:]) or []
                if len(acts) >= antes + 25:
                    break
                time.sleep(0.25)
            assert len(acts) == antes + 25, f"de 25 acciones llegaron {len(acts) - antes}"
            hechas.append("14 sin conexión del profe, ninguna acción del estudiante se pierde")

            # 15. (6.2) el estudiante se queda sin conexión (otra app, tablet bloqueada) mientras el profe hace
            # 25 cambios; al volver se pone al día sin perder lo que él escribió entretanto
            est.evaluate("__fbRed(false)")
            for n in range(25):
                profe.locator("#h1").fill(f"quiero{n}")
            est.locator("#ta").fill("escrito sin red")
            est.evaluate("__fbRed(true)")
            est.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
            expect(est.locator("#h1")).to_have_value("quiero24")
            expect(est.locator("#ta")).to_have_value("escrito sin red")
            expect(profe.locator("#ta")).to_have_value("escrito sin red")
            expect(profe.locator("#h1")).to_have_value("quiero24")
            hechas.append("15 el estudiante vuelve tras una caída y se pone al día sin perder lo suyo")

            # 20. (25-dic) con texto escrito, el primer toque de «Reiniciar página» solo avisa: nada se borra ni se mueve
            lugar = "() => { const r = document.querySelector('#h1').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }"
            antes_r = profe.evaluate(lugar)
            profe.locator("#reini").click()
            expect(profe.locator("#lbReini")).to_be_visible()
            expect(profe.locator("#lbReini")).to_contain_text("texto escrito")
            assert profe.evaluate(lugar) == antes_r, "el aviso movió la página"
            assert est.locator("#lbReini").count() == 0, "el aviso es solo del profe"
            expect(profe.locator("#ta")).to_have_value("escrito sin red")
            expect(est.locator("#ta")).to_have_value("escrito sin red")
            profe.locator("#ant").click()                           # al cambiar de página se olvida el primer toque
            expect(profe.locator("#lbReini")).to_be_hidden()
            profe.locator("#sig").click()
            expect(cuenta(est)).to_have_text("2 / 3")
            profe.locator("#reini").click()
            expect(profe.locator("#lbReini")).to_be_visible()
            expect(profe.locator("#ta")).to_have_value("escrito sin red")
            hechas.append("20 reiniciar una página con texto escrito pide un segundo toque")

            # 7. el profe reinicia una página: solo esa vuelve a empezar
            profe.locator("#reini").click()
            expect(profe.locator("#lbReini")).to_be_hidden()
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

            # 17. (22-dic) un ejercicio dentro de un bloque traducido (.t), como la página de contraste: la respuesta
            # no se borra al pasar de página y volver, ni en el profe ni en el estudiante
            # (27-dic) el renglón lleva .it, como en los tableros de niños: el estudiante debe poder tocarlo en la sala
            profe.locator("#sig").click()
            profe.locator("#sig").click()
            expect(cuenta(est)).to_have_text("3 / 3")
            est.locator("#t2").click()
            clase(profe, "#t2", "mal")
            profe.locator("#ant").click()
            expect(cuenta(est)).to_have_text("2 / 3")
            profe.locator("#sig").click()
            expect(cuenta(est)).to_have_text("3 / 3")
            clase(profe, "#t2", "mal")
            clase(est, "#t2", "mal")
            profe.locator("#lenguas [data-l=en]").click()          # al cambiar de lengua el bloque sí se reescribe
            expect(est.locator("#t2")).to_have_text("the cup")
            profe.locator("#lenguas [data-l=es]").click()
            expect(est.locator("#t2")).to_have_text("la xícara")
            profe.locator("#ant").click()
            profe.locator("#ant").click()
            expect(cuenta(est)).to_have_text("1 / 3")
            hechas.append("17 la respuesta dentro de un bloque traducido no se borra al pasar de página")

            # 18. (25-dic) lo que el profe señala con la selección llega al mismo texto aunque el aparato del estudiante
            # tenga la capa de fondo de la foto (img.pz-fondo, solo en pantallas estrechas): antes llegaba corrido al círculo vecino
            est.evaluate("""() => { const z = document.querySelector('#pz'); if (!z.querySelector('.pz-fondo')) {
                const f = document.createElement('img'); f.className = 'pz-fondo'; f.alt = ''; f.style.display = 'none'; z.insertBefore(f, z.firstChild); } }""")
            assert profe.locator("#pz .pz-fondo").count() == 0, "el profe no debía tener la capa de fondo"
            expect(est.locator("#pz .rot.ver").last).to_have_text("la taza")   # el rótulo ya se ve (prueba 16)
            profe.evaluate("""() => { const s = [...document.querySelectorAll('#pz .rot')].find(x => x.textContent === 'la taza');
                const r = document.createRange(); r.selectNodeContents(s); const g = getSelection(); g.removeAllRanges(); g.addRange(r); }""")
            est.wait_for_function("""() => { const d = document.querySelector('.vivoSel'); if (!d) return false;
                const s = [...document.querySelectorAll('#pz .rot')].find(x => x.textContent === 'la taza');
                const r = d.getBoundingClientRect(), t = s.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
                return r.width > 20 && x > t.left && x < t.right && y > t.top && y < t.bottom; }""")   # el resaltado cae sobre el rótulo
            profe.evaluate("() => getSelection().removeAllRanges()")
            est.wait_for_function("() => !document.querySelector('.vivoSel')")
            hechas.append("18 lo que el profe señala llega al mismo texto aunque un aparato tenga la capa de fondo")

            # 23. (25-dic) un clic del profe sobre una palabra o una foto pone un punto un momento en el mismo lugar de la otra
            # pantalla, aunque mida distinto; también en botones, campos y espacios vacíos; el del estudiante no viaja
            centro = """([sel, i, fx, fy]) => { const e = document.querySelector(sel); let b = e.getBoundingClientRect();
                if (i != null) { const r = document.createRange(); r.setStart(e.firstChild, i); r.setEnd(e.firstChild, i + 1); b = r.getBoundingClientRect(); }
                return [b.left + b.width * fx, b.top + b.height * fy]; }"""
            punto = """() => { const d = document.querySelector('.vivoPunto'); if (!d) return null; const b = d.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }"""
            for pg in (profe, est):   # la foto de ensayo es un cuadrado de 1 px: sin recorte, el lugar es la misma fracción de la caja
                pg.evaluate("() => { document.querySelector('#pz img:not(.pz-fondo)').style.objectFit = 'fill'; }")
            for lugar in (["#pz img:not(.pz-fondo)", None, 0.2, 0.8], [".doble.activa .t", 5, 0.5, 0.5]):
                profe.mouse.click(*profe.evaluate(centro, lugar))
                est.wait_for_function(punto)
                est.wait_for_timeout(300)   # termina la entrada del punto
                a, b = est.evaluate(punto), est.evaluate(centro, lugar)
                assert abs(a[0] - b[0]) < 3 and abs(a[1] - b[1]) < 3, f"el punto no cae donde el profe hizo clic: {lugar} {a} {b}"
                assert profe.evaluate(punto), "el profe también ve su punto"
                est.wait_for_function("() => !document.querySelector('.vivoPunto')", timeout=5000)   # se quita solo
            # una foto con un velo que la oscurece (.foto:after de las portadas y misiones) también se puede señalar
            profe.evaluate("""() => { const z = document.querySelector('#pz'); z.style.background = '#ddd'; const e = document.createElement('style'); e.id = 'velo-ensayo';
                e.textContent = '#pz:after{content:"";position:absolute;inset:0;z-index:5;background:rgba(0,0,0,.4)}#pz{position:relative}'; document.head.append(e); }""")
            profe.mouse.click(*profe.evaluate(centro, ["#pz img:not(.pz-fondo)", None, 0.2, 0.8]))
            est.wait_for_function(punto)
            profe.evaluate("() => { document.querySelector('#velo-ensayo').remove(); document.querySelector('#pz').style.background = ''; }")
            est.wait_for_function("() => !document.querySelector('.vivoPunto')", timeout=5000)
            est.mouse.click(*est.evaluate(centro, [".doble.activa .t", 5, 0.5, 0.5]))
            profe.wait_for_timeout(600)
            assert not profe.evaluate(punto) and not est.evaluate(punto), "el clic del estudiante no pone punto"
            # también en un botón (que sigue funcionando), en un espacio vacío y en un campo para escribir
            def en_los_dos(lugar, margen):
                profe.mouse.click(*profe.evaluate(centro, lugar))
                est.wait_for_function(punto)
                est.wait_for_timeout(300)
                a, b = est.evaluate(punto), est.evaluate(centro, lugar)
                assert abs(a[0] - b[0]) < margen and abs(a[1] - b[1]) < margen, f"el punto no cae en el mismo lugar: {lugar} {a} {b}"
                est.wait_for_function("() => !document.querySelector('.vivoPunto')", timeout=5000)
            antes = profe.locator("#o3").get_attribute("class")
            en_los_dos(["#o3", 1, 0.5, 0.5], 3)
            assert profe.locator("#o3").get_attribute("class") != antes, "el botón señalado también se pulsa"
            expect(est.locator("#o3")).to_have_class(profe.locator("#o3").get_attribute("class"))
            b = profe.evaluate("""() => { const d = document.querySelector('.doble.activa').getBoundingClientRect();
                for (let y = d.top + 6; y < d.bottom - 4; y += 6) for (let x = d.left + 6; x < d.right - 4; x += 6)
                    if (document.elementsFromPoint(x, y).every(e => !e.closest('button,img,.t,.rot,#vivoChip,.flecha')) && document.elementFromPoint(x, y).closest('.doble')) return [x, y]; }""")
            assert b, "la página de ensayo no tiene ningún espacio vacío"
            profe.mouse.click(*b)
            est.wait_for_function(punto)
            est.wait_for_function("() => !document.querySelector('.vivoPunto')", timeout=5000)
            profe.locator("#sig").click()
            expect(cuenta(est)).to_have_text("2 / 3")
            en_los_dos(["#ta", None, 0.7, 0.5], 3)
            # lo que solo ve el profe no se señala
            profe.evaluate("() => { const g = document.createElement('p'); g.className = 'solo-profe'; g.id = 'guion'; g.textContent = 'guion del profe'; document.querySelector('.doble.activa .ej').prepend(g); }")
            profe.mouse.click(*profe.evaluate(centro, ["#guion", 2, 0.5, 0.5]))
            profe.wait_for_timeout(600)
            assert not profe.evaluate(punto) and not est.evaluate(punto), "en el guion del profe no hay punto"
            profe.evaluate("() => document.querySelector('#guion').remove()")
            profe.locator("#ant").click()
            expect(cuenta(est)).to_have_text("1 / 3")
            hechas.append("23 el clic del profe pone un punto en el mismo lugar: palabra, foto, botón, campo o espacio vacío")

            # 24. (25-dic) al subrayar varias frases solo se pinta el texto subrayado, no las cajas que abarca (antes el estudiante
            # veía pintadas palabras que el profe no había tocado); sigue al texto si la página se reacomoda o cambia de
            # lengua, y al pasar de página no queda nada pintado
            elige = """([a, b]) => { const t = e => document.querySelector(e).firstChild, r = document.createRange();
                r.setStart(t(a), 1); r.setEnd(t(b), 2); const g = getSelection(); g.removeAllRanges(); g.addRange(r); }"""
            calza = """sel => { const p = [...document.querySelectorAll('.vivoSel')].map(d => d.getBoundingClientRect());
                const t = sel.flatMap(([q, i, f]) => { const x = document.querySelector(q).firstChild, r = document.createRange();
                    r.setStart(x, i); r.setEnd(x, f == null ? x.length : f); return [...r.getClientRects()].filter(c => c.width > 1); });
                const igual = (a, b) => ['left', 'top', 'width', 'height'].every(k => Math.abs(a[k] - b[k]) < 1.5);
                return t.length > 0 && p.length === t.length && t.every(a => p.some(b => igual(a, b))); }"""
            pide = [[".doble.activa .t", 1, None], ["#o1", 0, None], ["#o2", 0, 2]]
            profe.evaluate(elige, [".doble.activa .t", "#o2"])
            est.wait_for_function(calza, arg=pide)
            est.evaluate("() => { document.querySelector('.doble.activa').style.paddingTop = '70px'; }")
            est.wait_for_function(calza, arg=pide)
            est.evaluate("() => { document.querySelector('.doble.activa').style.paddingTop = ''; }")
            profe.locator("#sig").click()
            expect(cuenta(est)).to_have_text("2 / 3")
            est.wait_for_function("() => !document.querySelector('.vivoSel')")
            profe.locator("#sig").click()
            expect(cuenta(est)).to_have_text("3 / 3")
            profe.evaluate(elige, ["#lima", "#lima"])
            est.wait_for_function(calza, arg=[["#lima", 1, 2]])
            profe.locator("#lenguas [data-l=en]").evaluate("b => b.click()")     # sin tocar la selección
            expect(est.locator("#lima")).to_have_text("Open the practice")
            est.wait_for_timeout(700)
            n = profe.evaluate("() => getSelection().toString().trim().length")
            assert bool(est.locator(".vivoSel").count()) == bool(n), "tras cambiar de lengua, el estudiante ve lo mismo que el profe"
            profe.evaluate("() => getSelection().removeAllRanges()")
            est.wait_for_function("() => !document.querySelector('.vivoSel')")
            profe.locator("#lenguas [data-l=es]").click()
            profe.locator("#ant").click()
            profe.locator("#ant").click()
            expect(cuenta(est)).to_have_text("1 / 3")
            hechas.append("24 al subrayar varias frases se pinta solo ese texto, y sigue en su sitio")

            # 19. (25-dic) los avisos de la sala que lee el estudiante siguen la lengua del tablero (la que conduce el
            # profe), no solo la de su navegador: el indicador de conexión y la pantalla de cierre
            profe.locator("#lenguas [data-l=en]").click()
            expect(est.locator("#vivo")).to_have_text(re.compile("Your teacher is online"))
            expect(est.locator("#vivoRed")).to_have_attribute("title", re.compile("Connected"))

            # 25. (1-ene-2027) los dos escriben a la vez en la misma casilla: no se pierde ni una letra de ninguno
            escribir_a_la_vez(profe, est, browser, base, sala, errores)
            hechas.append("25 los dos escriben a la vez en la misma casilla y queda lo de ambos")

            assert tn.api(base, "rechazos") == [], tn.api(base, "rechazos")

            # 8. se cierra la sala: aviso claro para los participantes; la otra sala sigue
            sv.desplegar(profe, ".sale")
            profe.locator("#vivoChip .sale").click()
            expect(profe.locator("#vivoPregunta")).to_contain_text("no está a nombre de ningún estudiante")   # 21: sala sin ?con=
            hechas.append("21 al cerrar una sala sin estudiante elegido se avisa que no se guarda")
            profe.locator("#vivoChip .si").click()
            for pg in (est, tarde):
                expect(pg.get_by_text(re.compile("cerr", re.I)).first).to_be_visible()
            expect(est.locator("#vivoFin")).to_contain_text("Your teacher ended the class")   # 19: tablero en inglés
            pr = est.locator("#vivoFin a.practica")                                                           # 22
            expect(pr).to_be_visible()
            expect(pr).to_have_text("Open the practice")
            # con el código de la tarea (tablero-ajustes.js) y en la lengua de la clase, también en el momento del clic
            con_todo = re.compile(r"estudiantes\.html\?t=a1-en-el-cafe&tarea=[0-9a-z]{10}&l=en$")
            expect(pr).to_have_attribute("href", con_todo)
            est.evaluate("""() => window.addEventListener('click', e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); window.__ira = a.href; } })""")
            pr.click()
            assert con_todo.search(est.evaluate("window.__ira") or ""), est.evaluate("window.__ira")
            hechas.append("22 la pantalla de cierre lleva a la práctica del tablero")
            hechas.append("19 los avisos de la sala siguen la lengua del tablero")
            profe2.locator("#ant").click()
            expect(cuenta(est2)).to_have_text("2 / 3")
            hechas.append("8 se cierra la sala y los participantes lo ven")

            errores = sin_cortes_de_prueba(errores, CORTES)
            assert not errores, (errores, CORTES[-5:])
            browser.close()
    finally:
        proc.terminate()
        for h in hechas:
            print("[OK]", h)
    print(f"OK: sala_ensayo_navegador [{NAV}] ({len(hechas)} de 25 pruebas: sección 8, auditoría de acceso 3.1 y 6 y auditoría de la clase en vivo del 25-dic)")


if __name__ == "__main__":
    main()
