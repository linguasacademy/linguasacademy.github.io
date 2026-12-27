#!/usr/bin/env python3
"""El avance de cada tablero se guarda a nombre del estudiante y se continúa después.

Uso: python3 tests/e2e/avance_navegador.py
Desde el 20 dic. 2026 el tablero ya no tiene botón «Estudiante» (lo quitó Arley): el estudiante llega
elegido desde Mi espacio con <tablero>.html?con=<ficha> («Continuar» o «Dejarlo de tarea»).
- Sin ?con= nada se guarda a nombre de nadie.
- Con ?con=<ficha>, lo que el tablero guarda con claude.use('db') queda en avanceD/<profe>/<ficha>/<tablero>,
  con el índice avance/<profe>/<ficha>/<tablero> = {t, titulo, paso, de}, y la clase de hoy en su historial.
- Volver a abrirlo con ?con= arranca donde quedó.
- Abrir la sala en vivo desde ahí: la sala arranca con ese avance y la dirección conserva ?con=.
- Un tablero sin vivo.js también guarda (abrir.js deja un window.claude mínimo).
- Si lo guardado no se puede leer, no se guarda encima y la barra lo dice.
- Mi espacio: #agenda lleva a Estudiantes (lo que era «Avance»); la ficha muestra la última clase con «Continuar clase» y el historial.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import json
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

import base64
import os

TABLERO = "a1-en-el-cafe"
TITULO_CATALOGO = "En el café"
CLAVE = os.urandom(32)
DOC = "sesion~estado"


def html(con_vivo: bool, libro: bool = False) -> bytes:
    vivo = '<script src="vivo.js"></script>' if con_vivo else ''
    if libro:   # como libro.js: dobles páginas en #mesa y el estado {p, ...} en sesion/estado
        return ('<!doctype html><html lang="es"><head><title>Mucho gusto</title></head><body><div id="mesa">'
                + '<section class="doble"><p>d</p></section>' * 6 +
                '</div><span id="pantalla">0</span><button id="sig" type="button">Siguiente</button><span id="guard"></span>' + vivo +
                '<script>let db=null,estado={p:0,l:0};const P=document.getElementById("pantalla");const pinta=()=>{P.textContent=estado.p;};'
                'document.getElementById("sig").onclick=()=>{estado.p++;pinta();if(db)db.doc("sesion/estado").set(estado);};'
                '(async()=>{try{db=window.claude&&window.claude.use?await window.claude.use("db"):null;}catch(e){db=null;}'
                'document.getElementById("guard").textContent=db?"guarda":"local";})();'
                '</script></body></html>').encode()
    return ('<!doctype html><html lang="es"><head><title>Mucho gusto</title></head><body><div id="app"><main id="escena"><div id="lamina">'
            '<h1 id="tablero-ok">Mucho gusto</h1><p>Pantalla <span id="pantalla">0</span></p>'
            '<button id="sig" type="button">Siguiente</button><span id="guard"></span>'
            '<nav id="indice">' + '<button type="button">s</button>' * 8 + '</nav>'
            '<a id="practica" href="estudiantes.html?t=a1-en-el-cafe">Practicar en casa</a></div></main></div>' + vivo +
            '<script>let db=null,estado={pantalla:0};const P=document.getElementById("pantalla");const pinta=()=>{P.textContent=estado.pantalla;};'
            'document.getElementById("sig").onclick=()=>{estado.pantalla++;pinta();if(db)db.doc("sesion/estado").set(estado);};'
            '(async()=>{try{db=window.claude&&window.claude.use?await window.claude.use("db"):null;}catch(e){db=null;}'
            'document.getElementById("guard").textContent=db?"guarda":"local";'
            'if(db)db.doc("sesion/estado").onSnapshot(s=>{if(!s.exists)return;const d=s.data();if(d&&d.pantalla!==estado.pantalla){estado=d;pinta();}});})();'
            '</script></body></html>').encode()


def abrir(browser, base, consulta="", con_vivo=True, libro=False):
    ctx = tn.contexto(browser, base, usuario=tn.PROFE)
    cuerpo = html(con_vivo, libro)

    def binario(r):
        iv = os.urandom(12)
        r.fulfill(status=200, content_type="application/octet-stream", body=iv + AESGCM(CLAVE).encrypt(iv, cuerpo, None))
    ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin$"), binario)
    page = ctx.new_page()
    errores = []
    page.on("pageerror", lambda e: errores.append(str(e)))
    page.goto(base + "/" + TABLERO + ".html" + consulta)
    expect(page.locator("#guard")).to_have_text("guarda")
    return ctx, page, errores


def avance(base):
    return ((tn.api(base, "arbol").get("avance") or {}).get("profe1") or {})


def pantalla_guardada(base, ficha="est1"):
    docs = ((((tn.api(base, "arbol").get("avanceD") or {}).get("profe1") or {}).get(ficha) or {}).get(TABLERO)) or {}
    d = docs.get(DOC)
    return json.loads(d["j"])["pantalla"] if d else None


def esperar(cond, que, s=6.0):
    fin = time.time() + s
    while time.time() < fin:
        if cond():
            return
        time.sleep(0.15)
    raise AssertionError("no pasó: " + que)


def semilla(base):
    tn.api(base, "semilla", {"arbol": {
        "admins": {},
        "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "claves": {TABLERO: base64.urlsafe_b64encode(CLAVE).decode().rstrip("=")},
        "alumnos": {"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1764000000000},
                               "est2": {"nombre": "Mateo Gil", "unido": 1764000000000}}}}})


def desplegar(page):
    """La barra de la sala arranca plegada (solo el botón redondo): se despliega para ver la sala."""
    page.wait_for_function("document.querySelector('#vivoChip.plegado') || document.body.classList.contains('vivo-abierta')")
    if page.locator("#vivoChip.plegado").count():
        page.locator("#vivoChip .x").click()
        page.wait_for_function("!document.querySelector('#vivoChip.plegado')")


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None)
            semilla(base)

            # 1 · sin ?con= nada se guarda a nombre de nadie; tampoco hay botón «Estudiante»
            ctx, page, errores = abrir(b, base)
            page.click("#sig"); page.click("#sig")
            time.sleep(1)
            assert avance(base) == {}, avance(base)
            desplegar(page)
            assert page.locator("[data-la-estudiante], #laEst").count() == 0, "volvió el botón «Estudiante»"
            assert not errores, errores
            ctx.close()

            # 2 · con ?con= se guarda lo que lleva, con la clase de hoy en su historial
            ctx, page, errores = abrir(b, base, "?con=est1")
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("Valentina Ríos")
            # auditoría integral §7.2: abrir el tablero deja la clase «en curso»; no cuenta como hecha hasta que se trabaja en él
            esperar(lambda: (tn.api(base, "arbol").get("clasesDe") or {}).get("est1"), "la clase de hoy queda apuntada al abrir")
            time.sleep(1.5)
            clases_ = lambda: list((tn.api(base, "arbol").get("clases") or {}).get("profe1", {}).values())
            assert len(clases_()) == 1 and "hecha" not in clases_()[0], clases_()
            page.click("#sig"); page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 2, "se guarda la pantalla 2")
            esperar(lambda: clases_()[0].get("hecha") is True, "al trabajar en el tablero la clase pasa a hecha")
            t = avance(base)["est1"][TABLERO]
            assert t["titulo"] == "Mucho gusto" and isinstance(t["t"], (int, float)) and set(t) == {"t", "titulo", "paso", "de"}, t
            assert t["paso"] == 3 and t["de"] == 8, t   # pantalla 2 (desde 0) de las 8 del índice
            esperar(lambda: (tn.api(base, "arbol").get("clasesDe") or {}).get("est1"), "clase de hoy en su historial")
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 3, "se guarda la pantalla 3")
            assert not errores, errores
            ctx.close()

            # 3 · «Continuar»: arranca donde quedó
            ctx, page, errores = abrir(b, base, "?con=est1")
            expect(page.locator("#pantalla")).to_have_text("3")
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 4, "sigue guardando")

            # 4 · la sala en vivo arranca con el avance y conserva ?con=
            desplegar(page)
            page.locator("#vivoChip").get_by_role("button", name=re.compile("Abrir sala en vivo")).click()
            page.wait_for_url(re.compile(r"\?sala=[a-z0-9]+&con=est1$"))
            expect(page.locator("#pantalla")).to_have_text("4")
            sala = re.search(r"sala=([a-z0-9]+)", page.url).group(1)
            d = tn.api(base, "arbol")["salas"][sala]["d"][DOC]
            assert json.loads(d["j"])["pantalla"] == 4, d
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 5, "en la sala también se guarda el avance")
            assert not errores, errores
            ctx.close()

            # 5 · un tablero sin vivo.js también guarda
            ctx, page, errores = abrir(b, base, "?con=est1", con_vivo=False)
            expect(page.locator("#pantalla")).to_have_text("5")
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 6, "sin vivo.js")
            assert not errores, errores
            ctx.close()

            # 6 · si no se puede leer lo guardado, no se guarda encima y se avisa
            ctx = tn.contexto(b, base, usuario=tn.PROFE)
            cuerpo = html(True)

            def binario(r):
                iv = os.urandom(12)
                r.fulfill(status=200, content_type="application/octet-stream", body=iv + AESGCM(CLAVE).encrypt(iv, cuerpo, None))
            ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin$"), binario)

            def sin_avance(r):
                if "avanceD/" in (r.request.post_data or ""):
                    r.abort()
                else:
                    r.continue_()
            ctx.route("**/__rtdb/leer", sin_avance)
            page = ctx.new_page()
            page.goto(base + "/" + TABLERO + ".html?con=est1")
            expect(page.locator("#guard")).to_have_text("guarda")
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("avance no se está guardando")
            page.click("#sig")
            time.sleep(1.2)
            assert pantalla_guardada(base) == 6, ("se pisó el avance sin haberlo leído", pantalla_guardada(base))
            ctx.close()

            # 7 · Mi espacio: lo que era «Avance» vive en Estudiantes (filtro «Tablero sin terminar») y en la ficha
            ctx = tn.contexto(b, base, usuario=tn.PROFE)
            page = ctx.new_page()
            page.goto(base + "/panel.html#agenda")
            expect(page.locator('.nav__links a[data-fila="estudiantes"]')).to_have_attribute("aria-current", "page")
            assert page.locator('[data-fila="agenda"], [data-fila="avance"]').count() == 0
            expect(page.get_by_text("Valentina Ríos").first).to_be_visible()
            page.goto(base + "/panel.html#e=est1")
            # Resumen · «Última clase»: el tablero y por dónde va; «Continuar clase» abre el tablero con ?con=
            expect(page.locator("main")).to_contain_text("Última clase")
            expect(page.locator("main")).to_contain_text(TITULO_CATALOGO)
            expect(page.locator("main")).to_contain_text("Actividad 7 de 8")   # pantalla 6 (desde 0) de 8
            seguir = page.get_by_role("link", name=re.compile("Continuar clase"))
            expect(seguir).to_have_attribute("href", re.compile(re.escape(TABLERO) + r"\.html\?con=est1"))
            tn.sin_desborde(page, "ficha con avance 1366")
            # Historial: la clase de hoy con el tablero y «Continuar»
            page.get_by_role("tab", name="Historial").click()
            clase = page.locator('.hi__fila[data-tipo="clase"]').first
            expect(clase).to_contain_text(TITULO_CATALOGO)
            expect(clase.get_by_role("link", name="Continuar")).to_have_attribute("href", TABLERO + ".html?con=est1")
            page.set_viewport_size({"width": 390, "height": 844})
            tn.sin_desborde(page, "ficha 390")
            ctx.close()

            # 8 · tablero de libro (libro.js): el paso sale de «p» y el total de las dobles páginas
            ctx, page, errores = abrir(b, base, "?con=est2", libro=True)
            page.click("#sig"); page.click("#sig")
            esperar(lambda: (avance(base).get("est2") or {}).get(TABLERO, {}).get("paso") == 3, "paso 3 del libro")
            t = avance(base)["est2"][TABLERO]
            assert t["de"] == 6, t   # doble 2 (desde 0) de las 6 dobles
            assert not errores, errores
            ctx.close()

            # 9 · terminado una vez, volver atrás a repasar no lo deja a medias (la tarea del estudiante depende de esto)
            a = tn.api(base, "arbol")
            a["avance"]["profe1"]["est2"][TABLERO].update(paso=6)
            # 10 · con más de 80 tareas, abrir el tablero otra vez reutiliza la de ese estudiante (27-dic-2026)
            a["tareas"] = {}
            a["tareas"].update({f"z{i:09d}": {"dueno": "profe1", "tablero": "a1-otro", "creada": 5} for i in range(120)})
            a["tareas"]["b000000001"] = {"dueno": "profe1", "tablero": TABLERO, "creada": 9, "para": "est2", "etiqueta": "Desde el tablero · Mateo Gil"}
            a["tareas"]["b000000002"] = {"dueno": "profe1", "tablero": TABLERO, "creada": 9, "etiqueta": "Desde el tablero"}
            a["tareasPorProfe"] = {"profe1": {k: True for k in sorted(a["tareas"])}}   # Firebase las da por orden de código
            tn.api(base, "semilla", {"arbol": a})
            ctx, page, errores = abrir(b, base, "?con=est2")
            expect(page.locator("#practica")).to_have_attribute("href", re.compile("tarea=b000000001"))
            antes = avance(base)["est2"][TABLERO]["t"]
            page.click("#sig")
            esperar(lambda: avance(base)["est2"][TABLERO]["t"] > antes, "se guarda al pasar de página")
            t = avance(base)["est2"][TABLERO]
            assert t["paso"] == t["de"], ("volver atrás dejó a medias un tablero terminado", t)
            nuevas = set(tn.api(base, "arbol")["tareas"]) - set(a["tareas"])
            assert not nuevas, ("se creó otra tarea igual", nuevas)
            assert not errores, errores
            ctx.close()
            b.close()
    finally:
        proc.terminate()
    print("OK: el avance de los tableros se guarda por estudiante y se continúa")
    return 0


if __name__ == "__main__":
    sys.exit(main())
