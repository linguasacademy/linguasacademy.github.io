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
- Con la sala ya abierta, elegir al estudiante trae su avance a la sala. «Ocultar la barra» la pliega del todo.
- Otro nombre en la misma pestaña pregunta «Clase en grupo» o «Cambiar de estudiante»; el cambio abre el
  tablero para el otro (su avance, su clase aparte) sin tocar el del primero. En la sala solo cabe el grupo.
- Si lo guardado no se puede leer, no se guarda encima y la barra lo dice.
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
            '<nav id="indice">' + '<button type="button">s</button>' * 8 + '</nav>'
            '<a id="practica" href="estudiantes.html?t=a1-pase-por-favor">Practicar en casa</a></div></main></div>' + vivo +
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
            assert t["titulo"] == "Mucho gusto" and isinstance(t["t"], (int, float)) and set(t) == {"t", "titulo", "paso", "de"}, t
            assert t["paso"] == 3 and t["de"] == 8, t   # pantalla 2 (desde 0) de las 8 del índice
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
            et.desplegar(page)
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

            # 4b · con la sala ya abierta, elegirla trae su avance a la sala (no lo pisa)
            ctx, page, errores = abrir(b, base)
            et.desplegar(page)
            page.locator("#vivoChip").get_by_role("button", name=re.compile("Abrir sala en vivo")).click()
            page.wait_for_url(re.compile(r"\?sala=[a-z0-9]+$"))
            expect(page.locator("#guard")).to_have_text("guarda")
            page.click("#sig")
            expect(page.locator("#pantalla")).to_have_text("1")
            et.guardar(page, "Valentina Ríos")
            expect(page.locator("#pantalla")).to_have_text("6")
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("sigue donde quedó")
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base) == 7, "sigue desde su avance en la sala")
            # «Ocultar la barra» la pliega del todo: «Estudiante» no vuelve a la barra plegada
            page.locator("#vivoChip").get_by_role("button", name="Ocultar la barra de la sala").click()
            expect(page.locator("#vivoChip [data-la-estudiante]")).to_be_hidden()
            page.locator("#vivoChip .x").click()
            expect(page.locator("#vivoChip [data-la-estudiante]")).to_be_visible()
            # con la sala abierta, otro nombre solo puede sumarse al grupo
            et.abrir_ventana(page)
            campo = page.get_by_role("combobox", name="¿Con quién es esta clase?")
            campo.fill("Beto Mora"); campo.press("Enter")
            expect(page.get_by_role("button", name="Clase en grupo")).to_be_visible()
            assert page.get_by_role("button", name="Cambiar de estudiante").count() == 0
            expect(page.locator("#laEstAviso")).to_contain_text("cierra la sala")
            assert not errores, errores
            ctx.close()

            # 4c · otra clase en la misma pestaña: «Cambiar de estudiante» no mezcla el avance de uno con el otro
            arbol = tn.api(base, "arbol")
            arbol["alumnos"]["profe1"]["est2"] = {"nombre": "Beto Mora", "unido": 1764000000000}
            arbol.setdefault("avance", {}).setdefault("profe1", {})["est2"] = {TABLERO: {"t": 1765000000000, "titulo": "Mucho gusto"}}
            arbol.setdefault("avanceD", {}).setdefault("profe1", {})["est2"] = {TABLERO: {DOC: {"j": json.dumps({"pantalla": 9}), "t": 1765000000000}}}
            arbol.pop("clases", None); arbol.pop("clasesDe", None)
            tn.api(base, "semilla", {"arbol": arbol})
            ctx, page, errores = abrir(b, base, "?con=est1")
            expect(page.locator("#pantalla")).to_have_text("7")
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("Valentina Ríos")
            et.abrir_ventana(page)
            campo = page.get_by_role("combobox", name="¿Con quién es esta clase?")
            campo.fill("Beto Mora"); campo.press("Enter")
            expect(page.locator("#laEstAviso")).to_contain_text("Clase en grupo con Valentina Ríos (comparten el avance de este tablero), o cambias de estudiante")
            page.get_by_role("button", name="Cambiar de estudiante").click()
            page.wait_for_url(re.compile(r"\?con=est2$"))
            expect(page.locator("#pantalla")).to_have_text("9")
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("Beto Mora")
            expect(page.locator("[data-la-estudiantes]")).not_to_contain_text("Valentina")
            page.click("#sig")
            esperar(lambda: pantalla_guardada(base, "est2") == 10, "Beto sigue desde lo suyo")
            assert pantalla_guardada(base) == 7, "el avance de Valentina no cambia"
            clases = tn.api(base, "arbol")["clases"]["profe1"]
            assert sorted(sorted(c["estudiantes"]) for c in clases.values()) == [["est1"], ["est2"]], clases
            assert not errores, errores
            ctx.close()

            # 4d · si no se puede leer lo guardado, no se guarda encima y se avisa
            for consulta in ("", "?con=est1"):
                ctx = tn.contexto(b, base, usuario=tn.PROFE)
                cuerpo = html(True)

                def binario(r):
                    iv = os.urandom(12)
                    r.fulfill(status=200, content_type="application/octet-stream", body=iv + AESGCM(et.CLAVE).encrypt(iv, cuerpo, None))
                ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin$"), binario)

                def sin_avance(r):
                    if "avanceD/" in (r.request.post_data or ""):
                        r.abort()
                    else:
                        r.continue_()
                ctx.route("**/__rtdb/leer", sin_avance)
                page = ctx.new_page()
                page.goto(base + "/" + TABLERO + ".html" + consulta)
                expect(page.locator("#guard")).to_have_text("guarda")
                if not consulta:
                    et.abrir_ventana(page)
                    campo = page.get_by_role("combobox", name="¿Con quién es esta clase?")
                    campo.fill("Valentina Ríos"); campo.press("Enter")
                expect(page.locator("[data-la-estudiantes]")).to_contain_text("avance no se está guardando")
                page.click("#sig")
                time.sleep(1.2)
                assert pantalla_guardada(base) == 7, ("se pisó el avance sin haberlo leído", consulta, pantalla_guardada(base))
                ctx.close()

            # 5 · Mi espacio · pestaña «Avance»
            ctx = tn.contexto(b, base, usuario=tn.PROFE)
            page = ctx.new_page()
            page.goto(base + "/panel.html#agenda")
            tab = page.get_by_role("tab", name="Avance")
            expect(tab).to_have_attribute("aria-selected", "true")
            assert page.get_by_role("tab", name="Agenda").count() == 0
            expect(page.locator("[data-avance]")).to_have_count(2)
            fila = page.locator("[data-avance='est1/" + TABLERO + "']")
            expect(page.locator("#p-avance section").filter(has=fila)).to_contain_text("Valentina Ríos")
            expect(fila).to_contain_text("Pase, por favor")
            expect(fila).to_contain_text("Completado")   # llegó a la última pantalla (8 de 8)
            expect(fila.get_by_role("link", name=re.compile("Continuar"))).to_have_attribute("href", TABLERO + ".html?con=est1")
            tn.sin_desborde(page, "pestaña Avance 1366")
            fila.get_by_role("button", name=re.compile("Quitar")).click()
            page.get_by_role("dialog").get_by_role("button", name=re.compile("Quitar")).click()
            # la clase dada sigue en su historial: el tablero queda sin completar y sin avance guardado que quitar
            expect(fila.get_by_role("button", name=re.compile("Quitar"))).to_have_count(0)
            expect(fila).not_to_contain_text("Va en")
            esperar(lambda: "est1" not in avance(base) and pantalla_guardada(base) is None, "se quitó el avance")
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
