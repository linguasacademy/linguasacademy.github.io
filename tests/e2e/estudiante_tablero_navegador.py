#!/usr/bin/env python3
"""El profe escribe el nombre de su estudiante al abrir un tablero y la clase queda en su historial (8 dic. 2026).

Uso: python3 tests/e2e/estudiante_tablero_navegador.py
- En la barra del profe (abajo a la izquierda) está «Estudiante». Abre una ventanita: «¿Con quién es esta clase?».
- Un nombre nuevo crea un estudiante sin cuenta (alumnos/<profe>/m…, manual: true): muchos estudiantes nunca
  han entrado a la plataforma. Un nombre que ya está en su lista (sin importar mayúsculas ni tildes) usa ese.
- La clase se guarda hecha, con el tablero y la hora: clases/<profe>/<id> y clasesDe/<est>/<profe>/<id>.
  Varios nombres en la misma apertura van a la misma clase; repetir un nombre no lo duplica.
- Un nombre que solo se parece a alguien de la lista («valentina» y «Valentina Ríos») no crea a nadie sin
  preguntar: «¿Es Valentina Ríos?» o «Es otra persona».
- En Mi espacio, quien no tiene cuenta dice «Sin cuenta», no «Se unió».
- El enlace de la práctica del tablero pasa a ser una tarea dirigida a ese estudiante (para: <id>, en tareasDe/<id>),
  con su nombre en la etiqueta; si son varios, cada uno recibe la suya y el enlace del tablero sigue siendo el general.
- Lo que el estudiante entregue en esa tarea, aunque sea sin cuenta, aparece en su ficha.
- En Mi espacio aparece en la lista y su ficha muestra la clase hecha con ese tablero.
- Con alguien ya en la clase, otro nombre pregunta: «Clase en grupo» (comparten clase y avance) o «Cambiar de estudiante».
- Teclado (Enter guarda, Escape cierra y devuelve el foco) y sin desborde a 390 ni a 1366.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import base64
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    import tareas_navegador as tn  # servidor(), api(), contexto(), sin_desborde(), PROFE
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

TABLERO = "a1-pase-por-favor"
CLAVE = os.urandom(32)
HTML = (b'<!doctype html><html lang="es"><body><div id="app"><main id="escena"><div id="lamina"><h1 id="tablero-ok">Pase, por favor</h1>'
        b'<a id="practica" href="estudiantes.html?t=a1-pase-por-favor">Practicar en casa</a></div></main></div>'
        b'<script src="vivo.js"></script></body></html>')   # el vivo.js real: repinta la barra del profe


def binario() -> bytes:
    iv = os.urandom(12)
    return iv + AESGCM(CLAVE).encrypt(iv, HTML, None)


def semilla(base):
    tn.api(base, "semilla", {"arbol": {
        "admins": {},
        "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "claves": {TABLERO: base64.urlsafe_b64encode(CLAVE).decode().rstrip("=")},
        "alumnos": {"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1764000000000}}}}})


def abrir(browser, base, ancho=1366, alto=800, movil=False):
    ctx = tn.contexto(browser, base, usuario=tn.PROFE, ancho=ancho, alto=alto, movil=movil)
    ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin$"), lambda r: r.fulfill(status=200, content_type="application/octet-stream", body=binario()))
    page = ctx.new_page()
    page.goto(base + "/" + TABLERO + ".html")
    expect(page.locator("#tablero-ok")).to_be_visible()
    return ctx, page


def desplegar(page):
    """La barra de la sala arranca plegada (solo el botón redondo): se despliega para ver «Estudiante» y la sala."""
    page.wait_for_function("document.querySelector('#vivoChip.plegado') || document.body.classList.contains('vivo-abierta')")
    if page.locator("#vivoChip.plegado").count():
        page.locator("#vivoChip .x").click()
        page.wait_for_function("!document.querySelector('#vivoChip.plegado')")


def abrir_ventana(page):
    """Pulsa «Estudiante». Si vivo.js repinta la barra justo en el clic, este se pierde: se pulsa otra vez."""
    desplegar(page)
    if page.evaluate("!document.getElementById('laEst').hidden"):
        return
    for _ in range(3):
        page.locator("[data-la-estudiante]").click()
        try:
            page.wait_for_function("!document.getElementById('laEst').hidden", timeout=2000)
            return
        except Exception:
            continue
    raise AssertionError("la ventana «Estudiante» no se abre")


def guardar(page, nombre, grupo=False):
    """grupo=True: ya hay alguien en la clase y este nombre es nuevo → responde «Clase en grupo»."""
    abrir_ventana(page)
    campo = page.get_by_role("combobox", name="¿Con quién es esta clase?")
    expect(campo).to_be_visible()
    expect(campo).to_be_focused()
    campo.fill(nombre)
    campo.press("Enter")
    if grupo:
        b = page.get_by_role("button", name="Clase en grupo")
        expect(b).to_be_focused()
        expect(page.get_by_role("button", name="Cambiar de estudiante")).to_be_visible()
        b.click()
    expect(page.locator("[data-la-estudiantes]")).to_contain_text(nombre.split()[0], ignore_case=True)
    # el enlace de su tarea aparece en la misma ventana en cuanto se escribe el nombre (9 dic. 2026)
    expect(page.locator("#laEstTareaUrl")).to_contain_text(re.compile(r"estudiantes\.html\?t=[a-z0-9-]+&tarea=[0-9a-z]{10}"))
    expect(page.get_by_role("button", name="Copiar enlace de la tarea")).to_be_visible()
    page.locator("#laEst form > .fila > .cerrar").click()
    expect(page.locator("#laEst")).to_be_hidden()


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()

            # 1 · escritorio: un nombre nuevo, uno de la lista (escrito distinto) y uno repetido
            semilla(base)
            ctx, page = abrir(b, base)
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))
            # la barra arranca plegada: «Estudiante» está, pero escondido hasta desplegarla
            page.wait_for_function("document.querySelector('#vivoChip.plegado')")
            expect(page.locator("#vivoChip [data-la-estudiante]")).to_be_hidden()
            desplegar(page)
            # vivo.js pinta «Abrir sala en vivo» en la misma barra: el botón «Estudiante» tiene que seguir ahí
            expect(page.locator("#vivoChip").get_by_role("button", name=re.compile("Abrir sala en vivo"))).to_be_visible()
            expect(page.locator("#vivoChip [data-la-estudiante]")).to_have_text(re.compile("Estudiante"))
            expect(page.locator("#practica")).to_have_attribute("href", re.compile(r"&tarea=[0-9a-z]{10}$"))
            general = page.get_attribute("#practica", "href").rsplit("=", 1)[1]
            guardar(page, "Julián Pérez")
            arbol = tn.api(base, "arbol")
            nuevos = {k: v for k, v in arbol["alumnos"]["profe1"].items() if k != "est1"}
            assert len(nuevos) == 1, nuevos
            (mid, ficha), = nuevos.items()
            assert re.fullmatch(r"m[0-9a-z]{9}", mid) and ficha["nombre"] == "Julián Pérez" and ficha["manual"] is True, (mid, ficha)
            clases = arbol["clases"]["profe1"]
            assert len(clases) == 1, clases
            (cid, c), = clases.items()
            assert c["tablero"] == TABLERO and c["hecha"] is True and c["estudiantes"] == {mid: True}, c
            assert arbol["clasesDe"][mid]["profe1"][cid] is True

            # el enlace de la práctica del tablero ahora es la tarea de Julián
            page.wait_for_function("!document.getElementById('practica').href.endsWith('" + general + "')")
            suya = page.get_attribute("#practica", "href").rsplit("=", 1)[1]
            arbol = tn.api(base, "arbol")
            t = arbol["tareas"][suya]
            assert t["para"] == mid and t["tablero"] == TABLERO and "Julián Pérez" in t["etiqueta"], t
            assert arbol["tareasDe"][mid][suya] is True
            assert arbol["tareasPara"]["profe1"][mid][suya] is True

            # la lista del profe se ofrece al escribir
            abrir_ventana(page)
            page.wait_for_function("document.querySelectorAll('#laEstLista option').length >= 2")
            opciones = page.evaluate("[...document.querySelectorAll('#laEstLista option')].map(o => o.value)")
            assert "Valentina Ríos" in opciones and "Julián Pérez" in opciones, opciones
            page.keyboard.press("Escape")
            expect(page.get_by_role("combobox", name="¿Con quién es esta clase?")).to_be_hidden()
            expect(page.locator("[data-la-estudiante]")).to_be_focused()

            guardar(page, "valentina rios", grupo=True)
            guardar(page, "Julián Pérez")   # ya está en la clase: no pregunta
            arbol = tn.api(base, "arbol")
            assert len(arbol["alumnos"]["profe1"]) == 2, arbol["alumnos"]["profe1"]
            (cid2, c), = arbol["clases"]["profe1"].items()
            assert cid2 == cid and c["estudiantes"] == {mid: True, "est1": True}, c
            assert arbol["clasesDe"]["est1"]["profe1"][cid] is True
            # un nombre que solo se parece: pregunta antes de crear
            abrir_ventana(page)
            campo = page.get_by_role("combobox", name="¿Con quién es esta clase?")
            campo.fill("valentina")
            campo.press("Enter")
            es_ella = page.get_by_role("button", name="Es Valentina Ríos")
            expect(es_ella).to_be_visible()
            expect(page.get_by_role("button", name="Es otra persona")).to_be_visible()
            es_ella.click()   # ya está en la clase: no pregunta por el grupo
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("Valentina Ríos")
            expect(page.locator("#laEstTarea")).to_contain_text("Tarea de la clase")
            expect(page.locator("#laEstTareaUrl")).to_contain_text("&tarea=")
            assert len(tn.api(base, "arbol")["alumnos"]["profe1"]) == 2, "se creó un duplicado"
            abrir_ventana(page)
            campo.fill("Sofía Ruiz")
            campo.press("Enter")
            page.get_by_role("button", name="Clase en grupo").click()
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("Sofía Ruiz")
            expect(page.locator("#laEstTareaUrl")).to_contain_text("&tarea=")
            abrir_ventana(page)
            campo.fill("julian")
            campo.press("Enter")
            page.get_by_role("button", name="Es otra persona").click()
            page.get_by_role("button", name="Clase en grupo").click()
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("julian")
            assert len(tn.api(base, "arbol")["alumnos"]["profe1"]) == 4, tn.api(base, "arbol")["alumnos"]["profe1"]

            # varios estudiantes: cada uno con su tarea; el enlace del tablero vuelve a la general
            arbol = tn.api(base, "arbol")
            dirigidas = {c: x["para"] for c, x in arbol["tareas"].items() if x.get("para")}
            assert set(dirigidas.values()) >= {mid, "est1"}, dirigidas
            expect(page.locator("#practica")).to_have_attribute("href", re.compile("tarea=" + general + "$"))

            tn.sin_desborde(page, "tablero con la ventana del estudiante 1366")
            assert not errores, errores
            ctx.close()

            # al reabrir el tablero con un solo estudiante, se reutiliza su tarea (no se duplica)
            antes = len(tn.api(base, "arbol")["tareas"])
            ctx, page = abrir(b, base)
            page.evaluate("sessionStorage.clear()")
            guardar(page, "Julián Pérez")
            page.wait_for_function("document.getElementById('practica').href.endsWith('" + suya + "')")
            assert len(tn.api(base, "arbol")["tareas"]) == antes, "se duplicó la tarea de Julián"
            ctx.close()

            # una entrega sin cuenta en su tarea aparece en su ficha
            arbol = tn.api(base, "arbol")
            arbol["tareas"][suya]["entregas"] = {"anon9": {"nombre": "Julián", "clave": "julian", "fecha": 1765000000000,
                                                          "puntaje": {"aciertos": 6, "total": 8}, "lengua": "es"}}
            tn.api(base, "semilla", {"arbol": arbol})

            # 2 · Mi espacio: está en la lista y su ficha tiene la clase hecha
            ctx = tn.contexto(b, base, usuario=tn.PROFE)
            page = ctx.new_page()
            page.goto(base + "/panel.html")
            fila = page.locator("[data-alumno]").filter(has_text="Julián Pérez")
            expect(fila).to_contain_text("Sin registrarse")
            expect(page.locator("[data-alumno='est1']")).to_contain_text("Registrado")
            page.get_by_role("button", name="Ver la ficha de Julián Pérez").click()
            expect(page.locator("[data-ficha] [data-fi-hechas]")).to_contain_text("Pase, por favor")
            expect(page.locator("[data-ficha]")).to_contain_text("6/8")
            ctx.close()

            # 3 · celular
            semilla(base)
            ctx, page = abrir(b, base, 390, 844, True)
            guardar(page, "Sofía")
            tn.sin_desborde(page, "tablero con la ventana del estudiante 390")
            ctx.close()
            b.close()
    finally:
        proc.terminate()
    print("OK: el nombre del estudiante se guarda en su historial al abrir un tablero")
    return 0


if __name__ == "__main__":
    sys.exit(main())
