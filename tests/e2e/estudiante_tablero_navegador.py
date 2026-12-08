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
- En Mi espacio aparece en la lista y su ficha muestra la clase hecha con ese tablero.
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

TABLERO = "a1-mucho-gusto"
CLAVE = os.urandom(32)
HTML = b'<!doctype html><html lang="es"><body><div id="app"><main id="escena"><div id="lamina"><h1 id="tablero-ok">Mucho gusto</h1></div></main></div></body></html>'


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


def guardar(page, nombre):
    page.locator("[data-la-estudiante]").click()
    campo = page.get_by_role("combobox", name="¿Con quién es esta clase?")
    expect(campo).to_be_visible()
    expect(campo).to_be_focused()
    campo.fill(nombre)
    campo.press("Enter")
    expect(page.locator("[data-la-estudiantes]")).to_contain_text(nombre.split()[0], ignore_case=True)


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
            expect(page.locator("#vivoChip [data-la-estudiante]")).to_have_text(re.compile("Estudiante"))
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

            # la lista del profe se ofrece al escribir
            page.locator("[data-la-estudiante]").click()
            page.wait_for_function("document.querySelectorAll('#laEstLista option').length >= 2")
            opciones = page.evaluate("[...document.querySelectorAll('#laEstLista option')].map(o => o.value)")
            assert "Valentina Ríos" in opciones and "Julián Pérez" in opciones, opciones
            page.keyboard.press("Escape")
            expect(page.get_by_role("combobox", name="¿Con quién es esta clase?")).to_be_hidden()
            expect(page.locator("[data-la-estudiante]")).to_be_focused()

            guardar(page, "valentina rios")
            guardar(page, "Julián Pérez")
            arbol = tn.api(base, "arbol")
            assert len(arbol["alumnos"]["profe1"]) == 2, arbol["alumnos"]["profe1"]
            (cid2, c), = arbol["clases"]["profe1"].items()
            assert cid2 == cid and c["estudiantes"] == {mid: True, "est1": True}, c
            assert arbol["clasesDe"]["est1"]["profe1"][cid] is True
            # un nombre que solo se parece: pregunta antes de crear
            page.locator("[data-la-estudiante]").click()
            campo = page.get_by_role("combobox", name="¿Con quién es esta clase?")
            campo.fill("valentina")
            campo.press("Enter")
            es_ella = page.get_by_role("button", name="Es Valentina Ríos")
            expect(es_ella).to_be_visible()
            expect(page.get_by_role("button", name="Es otra persona")).to_be_visible()
            es_ella.click()
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("Valentina Ríos")
            assert len(tn.api(base, "arbol")["alumnos"]["profe1"]) == 2, "se creó un duplicado"
            page.locator("[data-la-estudiante]").click()
            campo.fill("Sofía Ruiz")
            campo.press("Enter")
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("Sofía Ruiz")
            page.locator("[data-la-estudiante]").click()
            campo.fill("julian")
            campo.press("Enter")
            page.get_by_role("button", name="Es otra persona").click()
            expect(page.locator("[data-la-estudiantes]")).to_contain_text("julian")
            assert len(tn.api(base, "arbol")["alumnos"]["profe1"]) == 4, tn.api(base, "arbol")["alumnos"]["profe1"]

            tn.sin_desborde(page, "tablero con la ventana del estudiante 1366")
            assert not errores, errores
            ctx.close()

            # 2 · Mi espacio: está en la lista y su ficha tiene la clase hecha
            ctx = tn.contexto(b, base, usuario=tn.PROFE)
            page = ctx.new_page()
            page.goto(base + "/panel.html")
            fila = page.locator("[data-alumno]").filter(has_text="Julián Pérez")
            expect(fila).to_contain_text("Sin cuenta")
            expect(page.locator("[data-alumno='est1']")).to_contain_text("Se unió")
            page.get_by_role("button", name="Ver la ficha de Julián Pérez").click()
            expect(page.locator("[data-ficha] [data-fi-hechas]")).to_contain_text("Mucho gusto")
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
