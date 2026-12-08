#!/usr/bin/env python3
"""El avance de cada tablero se guarda a nombre del estudiante y se continúa después (8 dic. 2026).

Uso: python3 tests/e2e/avance_navegador.py
- Sin estudiante elegido nada se guarda. Al escribir su nombre, lo que el tablero guarda con
  claude.use('db') (aquí, la pantalla) queda en avanceD/<profe>/<ficha>/<tablero>, con el índice
  avance/<profe>/<ficha>/<tablero> = {t, titulo}, y la dirección pasa a llevar ?con=<ficha>.
- Elegirlo a mano en un tablero que ya tenía avance no lo pisa: el tablero sigue desde ahí.
- Abrir <tablero>.html?con=<ficha> arranca donde quedó, con el estudiante ya elegido y la clase de hoy
  apuntada en su historial.
- Abrir la sala en vivo desde ahí: la sala arranca con ese avance y la dirección conserva ?con=.
- Un tablero sin vivo.js también guarda (abrir.js deja un window.claude mínimo).
- Mi espacio: la pestaña «Avance» (antes «Agenda») lista el tablero con «Continuar» y «Quitar»;
  #agenda lleva a «Avance».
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
    import estudiante_tablero_navegador as et  # semilla(), abrir_ventana(), guardar(), CLAVE, TABLERO
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

import os

TABLERO = et.TABLERO
DOC = "sesion~estado"


def html(con_vivo: bool) -> bytes:
    vivo = '<script src="vivo.js"></script>' if con_vivo else ''
    return ('<!doctype html><html lang="es"><head><title>Mucho gusto</title></head><body><div id="app"><main id="escena"><div id="lamina">'
            '<h1 id="tablero-ok">Mucho gusto</h1><p>Pantalla <span id="pantalla">0</span></p>'
            '<button id="sig" type="button">Siguiente</button><span id="guard"></span>'
            '<a id="practica" href="estudiantes.html?t=a1-mucho-gusto">Practicar en casa</a></div></main></div>' + vivo +
            '<script>let db=null,estado={pantalla:0};const P=document.getElementById("pantalla");const pinta=()=>{P.textContent=estado.pantalla;};'
            'document.getElementById("sig").onclick=()=>{estado.pantalla++;pinta();if(db)db.doc("sesion/estado").set(estado);};'
            '(async()=>{try{db=window.claude&&window.claude.use?await window.claude.use("db"):null;}catch(e){db=null;}'
            'document.getElementById("guard").textContent=db?"guarda":"local";'
            'if(db)db.doc("sesion/estado").onSnapshot(s=>{if(!s.exists)return;const d=s.data();if(d&&d.pantalla!==estado.pantalla){estado=d;pinta();}});})();'
            '</script></body></html>').encode()


def abrir(browser, base, consulta="", con_vivo=True):
    ctx = tn.contexto(browser, base, usuario=tn.PROFE)
    cuerpo = html(con_vivo)

    def binario(r):
        iv = os.urandom(12)
        r.fulfill(status=200, content_type="application/octet-stream", body=iv + AESGCM(et.CLAVE).encrypt(iv, cuerpo, None))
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


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            et.semilla(base)

            # 1 · sin estudiante no se guarda nada; al elegirlo se guarda lo que lleva y lo que sigue
            ctx, page, errores = abrir(b, base)
            page.click("#sig"); page.click("#sig")
            time.sleep(1)
            assert avance(base) == {}, avance(base)
            et.guardar(page, "Valentina Ríos")
            esperar(lambda: pantalla_guardada(base) == 2, "se guarda la pantalla 2")
            t = avance(base)["est1"][TABLERO]
            assert t["titulo"] == "Mucho gusto" and isinstance(t["t"], (int, float)) and set(t) == {"t", "titulo"}, t
            page.wait_for_function("new URLSearchParams(location.search).get('con') === 'est1'")
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 3, "se guarda la pantalla 3")
            assert not errores, errores
            ctx.close()

            # 2 · «Continuar»: arranca donde quedó, con el estudiante elegido y la clase de hoy apuntada
            arbol = tn.api(base, "arbol"); arbol.pop("clases", None); arbol.pop("clasesDe", None)
            tn.api(base, "semilla", {"arbol": arbol})
            ctx, page, errores = abrir(b, base, "?con=est1")
            expect(page.locator("#pantalla")).to_have_text("3")
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("Valentina Ríos")
            esperar(lambda: (tn.api(base, "arbol").get("clasesDe") or {}).get("est1"), "clase de hoy en su historial")
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 4, "sigue guardando")

            # 3 · la sala en vivo arranca con el avance y conserva ?con=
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

            # 3b · elegirla a mano desde el catálogo (sin ?con=) no pisa lo de la vez pasada: sigue desde ahí
            ctx, page, errores = abrir(b, base)
            page.click("#sig")
            et.guardar(page, "Valentina Ríos")
            expect(page.locator("#pantalla")).to_have_text("5")
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("sigue donde quedó")
            time.sleep(1.2)
            assert pantalla_guardada(base) == 5, pantalla_guardada(base)
            assert not errores, errores
            ctx.close()

            # 4 · un tablero sin vivo.js también guarda
            ctx, page, errores = abrir(b, base, "?con=est1", con_vivo=False)
            expect(page.locator("#pantalla")).to_have_text("5")
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 6, "sin vivo.js")
            assert not errores, errores
            ctx.close()

            # 5 · Mi espacio · pestaña «Avance»
            ctx = tn.contexto(b, base, usuario=tn.PROFE)
            page = ctx.new_page()
            page.goto(base + "/panel.html#agenda")
            tab = page.get_by_role("tab", name="Avance")
            expect(tab).to_have_attribute("aria-selected", "true")
            assert page.get_by_role("tab", name="Agenda").count() == 0
            fila = page.locator("[data-avance]").filter(has_text="Mucho gusto")
            expect(fila).to_contain_text("Valentina Ríos")
            expect(fila.get_by_role("link", name=re.compile("Continuar"))).to_have_attribute("href", TABLERO + ".html?con=est1")
            tn.sin_desborde(page, "pestaña Avance 1366")
            fila.get_by_role("button", name=re.compile("Quitar")).click()
            page.get_by_role("dialog").get_by_role("button", name=re.compile("Quitar")).click()
            expect(page.locator("[data-avance]")).to_have_count(0)
            esperar(lambda: avance(base) == {} and pantalla_guardada(base) is None, "se quitó el avance")
            page.set_viewport_size({"width": 390, "height": 844})
            tn.sin_desborde(page, "pestaña Avance 390")
            ctx.close()
            b.close()
    finally:
        proc.terminate()
    print("OK: el avance de los tableros se guarda por estudiante y se continúa")
    return 0


if __name__ == "__main__":
    sys.exit(main())
