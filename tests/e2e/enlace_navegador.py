#!/usr/bin/env python3
"""Enlace personal y panel «Mi progreso» del estudiante (plan 2026-12-08, Tasks 2 a 6).

Uso: python3 tests/e2e/enlace_navegador.py
- profe():      el menú «Más opciones» de la ficha copia el enlace de invitación y lo cambia;
                una tarea dirigida al estudiante cuenta aunque la entregara sin cuenta.
- estudiante(): el enlace sin sesión saluda; con Google se une la cuenta a la ficha; otra cuenta ve «ya se usó»;
                un enlace cambiado ya no funciona; quien ya estaba en la lista entra sin duplicar nada.
- panel(): ya registrado, la ficha no ofrece invitación; Tareas muestra sus entregas; su perfil (Inicio, Mis tareas,
                Mi progreso) muestra cifras, tareas, tablero en curso, tableros vistos, lo que ya maneja y para mejorar.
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
        "tareas": {"t000000001": {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": AHORA - 86400000, "para": MANUAL,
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
    page.goto(base + "/panel.html#estudiantes")
    page.get_by_role("button", name="Ver la ficha de Julián Pérez").click()
    expect(page.locator("[data-ficha] h2").first).to_have_text("Julián Pérez")
    return ctx, page


def profe(b, base):
    semilla(base)
    ctx, page = abrir_ficha(b, base)
    f = page.locator("[data-ficha]")
    # con historial, el enlace de invitación está en el menú «Más opciones» de la ficha (revisión del 20-dic-2026)
    def menu(opcion):
        f.locator(".fmenu__btn").click()
        f.get_by_role("menuitem", name=opcion).click()
    # al abrir la ficha, sus tareas dirigidas de antes quedan en el índice que lee la cuenta unida
    for _ in range(20):
        if arbol(base, "tareasPara/profe1/" + MANUAL + "/t000000001"):
            break
        page.wait_for_timeout(250)
    assert arbol(base, "tareasPara/profe1/" + MANUAL + "/t000000001") is True
    for _ in range(20):
        if arbol(base, "alumnos/profe1/" + MANUAL + "/enlace"):
            break
        page.wait_for_timeout(250)
    menu("Copiar enlace de invitación")
    expect(page.locator("[data-aviso]").filter(has_text="copiado")).to_be_visible()
    url = page.evaluate("navigator.clipboard.readText()")
    m = re.search(r"estudiantes\.html\?enlace=([0-9a-z]{16})$", url)
    assert m, url
    cod = m.group(1)
    assert arbol(base, "enlaces/" + cod + "/alumno") == MANUAL
    assert arbol(base, "alumnos/profe1/" + MANUAL + "/enlace") == cod
    tn.sin_desborde(page, "ficha con enlace 1366")

    menu("Cambiar enlace")
    page.locator("#dlg-confirmar").get_by_role("button", name="Cambiar enlace").click()
    for _ in range(20):
        nuevo = arbol(base, "alumnos/profe1/" + MANUAL + "/enlace")
        if nuevo and nuevo != cod:
            break
        page.wait_for_timeout(250)
    assert nuevo and nuevo != cod
    assert arbol(base, "enlaces/" + cod) is None, "el enlace viejo sigue vivo"
    ctx.close()

    ctx, page = abrir_ficha(b, base, 390, 844, True)
    tn.sin_desborde(page, "ficha con enlace 390")
    ctx.close()


ENL = "enlace0000000001"


def con_enlace(base, **extra):
    """Ficha sin cuenta con su enlace, una clase hecha, una próxima y dos tareas dirigidas (una entregada sin cuenta)."""
    semilla(base,
            alumnos={"profe1": {MANUAL: {"nombre": "Julián Pérez", "unido": AHORA - 9 * 86400000, "manual": True, "enlace": ENL},
                                "est9": {"nombre": "Bruno", "unido": AHORA - 86400000}}},
            enlaces={ENL: {"profe": "profe1", "alumno": MANUAL, "nombre": "Julián Pérez", "nombreProfe": "Ana Profe", "creado": AHORA - 1000}},
            clases={"profe1": {"c000000001": {"inicio": AHORA - 86400000, "zona": "America/Bogota", "tablero": "a1-en-el-cafe", "estudiantes": {MANUAL: True}, "hecha": True},
                               "c000000002": {"inicio": 4102444800000, "zona": "America/Bogota", "tablero": "a1-en-el-cafe", "estudiantes": {MANUAL: True}}}},
            clasesDe={MANUAL: {"profe1": {"c000000001": True, "c000000002": True}}},
            tareas={"t000000001": {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": AHORA - 86400000, "para": MANUAL,
                                   "entregas": {"anon9": entrega(6, 8, AHORA - 3600000)}},
                    "t000000002": {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": AHORA - 1000, "para": MANUAL}},
            tareasPorProfe={"profe1": {"t000000001": True, "t000000002": True}},
            tareasDe={MANUAL: {"t000000001": True, "t000000002": True}},
            tareasPara={"profe1": {MANUAL: {"t000000001": True, "t000000002": True}}},
            **extra)


def estudiante(b, base):
    con_enlace(base)
    # sin sesión: saludo y entrar con Google
    ctx = tn.contexto(b, base, ancho=390, alto=844, movil=True)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?enlace=" + ENL)
    v = page.locator("[data-enlace]")
    expect(v).to_contain_text("Hola, Julián")
    expect(v).to_contain_text("Ana Profe")
    expect(v.get_by_role("button", name=re.compile("Google"))).to_be_visible()
    tn.sin_desborde(page, "enlace sin sesión 390")
    ctx.close()

    # con Google: se une la cuenta y ve su perfil con lo de su ficha
    ctx = tn.contexto(b, base, usuario=EST)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?enlace=" + ENL)
    page.locator("[data-enlace]").get_by_role("button", name=re.compile("Ver mi progreso")).click()
    expect(page.locator("[data-perfil]")).to_be_visible()
    assert "enlace=" not in page.url, page.url
    assert arbol(base, "alumnos/profe1/" + MANUAL + "/cuenta") == "est1"
    assert arbol(base, "cuentaEn/est1/profe1") == MANUAL
    pf = page.locator("[data-perfil]")
    expect(pf).to_contain_text("En el café")
    expect(pf.locator("[data-pf-pendiente]")).to_contain_text("Tarea de Ana")   # la t000000002, sin entregar
    # «Mis tareas» (perfil por vistas, 20-dic-2026): la pendiente y la entregada sin cuenta (6 de 8)
    page.goto(base + "/estudiantes.html?perfil=1&v=tareas")
    expect(pf.locator("[data-pf-tarea='t000000002']")).to_be_visible()
    expect(pf.locator("[data-pf-tarea='t000000001']")).to_contain_text("6")
    ctx.close()

    # otra cuenta con el mismo enlace: ya se usó, y no se escribe nada
    ctx = tn.contexto(b, base, usuario=EST2)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?enlace=" + ENL)
    page.locator("[data-enlace]").get_by_role("button", name=re.compile("Ver mi progreso")).click()
    expect(page.locator("[data-enlace]")).to_contain_text("ya se usó")
    assert arbol(base, "cuentaEn/est2") is None
    ctx.close()

    # enlace cambiado: ya no funciona
    ctx = tn.contexto(b, base, usuario=EST2)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?enlace=zzzzzzzzzzzzzzzz")
    expect(page.locator("main")).to_contain_text("ya no funciona")
    ctx.close()

    # quien ya estaba en la lista (ficha = su uid) entra con su enlace sin duplicar nada
    ENL9 = "enlace0000000009"
    EST9 = {"uid": "est9", "isAnonymous": False, "provider": "google.com", "email": "bruno@ejemplo.co", "displayName": "Bruno"}
    t = tn.api(base, "arbol")
    t["alumnos"]["profe1"]["est9"]["enlace"] = ENL9
    t.setdefault("enlaces", {})[ENL9] = {"profe": "profe1", "alumno": "est9", "nombre": "Bruno", "nombreProfe": "Ana Profe", "creado": AHORA}
    t.setdefault("estudiantes", {})["est9"] = {"nombre": "Bruno", "creado": AHORA, "profes": {"profe1": "Ana Profe"}}
    tn.api(base, "semilla", {"arbol": t})
    n = len(arbol(base, "alumnos/profe1"))
    ctx = tn.contexto(b, base, usuario=EST9)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?enlace=" + ENL9)
    page.locator("[data-enlace]").get_by_role("button", name=re.compile("Ver mi progreso")).click()
    expect(page.locator("[data-perfil]")).to_be_visible()
    assert len(arbol(base, "alumnos/profe1")) == n
    ctx.close()


def unido(base):
    """Lo de con_enlace, con la cuenta de EST ya unida a la ficha y una segunda tarea entregada (con errores)."""
    con_enlace(base)
    t = tn.api(base, "arbol")
    t["tareas"]["t000000001"]["entregas"]["anon9"] = entrega(
        6, 8, AHORA - 3600000,
        errores=[{"p": "¿De dónde eres?", "escrito": "Yo soy de Brasil", "correcto": "Soy de Brasil"}],
        ejercicios=[{"tipo": "completa", "aciertos": 1, "total": 4}, {"tipo": "elige", "aciertos": 5, "total": 4 + 0}])
    t["tareas"]["t000000003"] = {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": AHORA - 9 * 86400000, "para": MANUAL,
                                 "entregas": {"anon8": entrega(7, 8, AHORA - 8 * 86400000)}}
    t["tareasPorProfe"]["profe1"]["t000000003"] = True
    t["tareasDe"][MANUAL]["t000000003"] = True
    t["tareasPara"]["profe1"][MANUAL]["t000000003"] = True
    t["alumnos"]["profe1"][MANUAL]["cuenta"] = "est1"
    t["cuentaEn"] = {"est1": {"profe1": MANUAL}}
    t["estudiantes"] = {"est1": {"nombre": "Julián Pérez", "creado": AHORA, "enlace": ENL, "profes": {"profe1": "Ana Profe"}}}
    tn.api(base, "semilla", {"arbol": t})


def panel(b, base):
    unido(base)
    # el tablero que va trabajando con su profe: en la pantalla 3 de 8
    a = arbol(base)
    a["avance"] = {"profe1": {MANUAL: {"a1-en-el-cafe": {"t": AHORA - 3600000, "titulo": "En el café", "paso": 3, "de": 8}}}}
    tn.api(base, "semilla", {"arbol": a})
    # en Mi espacio, ya registrado: el menú de la ficha ya no ofrece el enlace de invitación
    ctx, page = abrir_ficha(b, base)
    f = page.locator("[data-ficha]")
    f.locator(".fmenu__btn").click()
    expect(f.get_by_role("menuitem", name="Editar estudiante")).to_be_visible()
    assert f.get_by_role("menuitem", name="Copiar enlace de invitación").count() == 0, "registrado y aún ofrece el enlace"
    assert page.locator("[data-nombre]").count() == 0, "el nombre de la persona ya no va en la barra de arriba"
    # Tareas: sus entregas por corregir, con el puntaje y el error
    page.goto(base + "/panel.html#tareas")
    t = page.locator("#p-tareas")
    expect(t).to_contain_text("Julián Pérez")
    expect(t).to_contain_text("6/8")
    expect(t).to_contain_text("Yo soy de Brasil")
    tn.sin_desborde(page, "tareas 1366")
    page.set_viewport_size({"width": 390, "height": 844})
    page.wait_for_timeout(500)   # la página se reacomoda al nuevo ancho
    tn.sin_desborde(page, "tareas 390")
    ctx.close()
    # el perfil del estudiante, por vistas (revisión del 20-dic-2026): Inicio · Mis tareas · Mi progreso
    for ancho, alto, movil in ((1366, 860, False), (390, 844, True), (320, 640, True)):
        ctx = tn.contexto(b, base, usuario=EST, ancho=ancho, alto=alto, movil=movil)
        ctx.add_init_script("localStorage.setItem('la-estudiante', 'est1')")
        page = ctx.new_page()
        errores = []
        page.on("pageerror", lambda e: errores.append(str(e)))
        page.goto(base + "/estudiantes.html")
        pf = page.locator("[data-perfil]")
        expect(pf.locator("[data-pf-sigue]")).to_contain_text("actividad 3 de 8")
        expect(pf.locator("[data-pf-pendiente]")).to_contain_text("Hacer la tarea")
        expect(pf.locator("[data-pf-repaso]")).to_be_visible()
        tn.sin_desborde(page, f"inicio {ancho}"); tn.sin_emojis(page, f"inicio {ancho}")
        page.goto(base + "/estudiantes.html?perfil=1&v=tareas")
        expect(pf.locator("[data-pf-porhacer] [data-pf-tarea='t000000002']")).to_contain_text("Hacer")
        expect(pf.locator("[data-pf-hechas]")).to_contain_text("6/8")
        expect(pf.locator("[data-pf-hechas]")).to_contain_text("7/8")
        tn.sin_desborde(page, f"mis tareas {ancho}")
        page.goto(base + "/estudiantes.html?perfil=1&v=progreso")
        c = pf.locator("[data-pf-cifras]")
        expect(c.locator("[data-cifra=clases]")).to_contain_text("1")
        expect(c.locator("[data-cifra=tareas]")).to_contain_text("2 de 3")
        expect(c.locator("[data-cifra=aciertos]")).to_contain_text("81")
        expect(pf.locator("[data-pf-manejas]")).to_contain_text("tinto")
        expect(pf.locator("[data-pf-mejorar]")).to_contain_text("Yo soy de Brasil")
        expect(pf.locator("[data-pf-mejorar]")).to_contain_text("Soy de Brasil")
        expect(pf.locator("[data-pf-serie] svg")).to_be_visible()
        expect(pf.locator("[data-pf-encurso]")).to_contain_text("Vas en la 3 de 8")
        expect(pf.locator("[data-pf-vistos]")).to_contain_text("En el café")
        tn.sin_desborde(page, f"mi progreso {ancho}")
        tn.sin_emojis(page, f"mi progreso {ancho}")
        assert not errores, errores
        ctx.close()

    # panel vacío: un estudiante unido sin clases ni tareas
    t = tn.api(base, "arbol")
    t["clases"] = {}
    t["clasesDe"] = {}
    t["tareas"] = {}
    t["tareasDe"] = {}
    t["tareasPara"] = {}
    tn.api(base, "semilla", {"arbol": t})
    ctx = tn.contexto(b, base, usuario=EST, ancho=390, alto=844, movil=True)
    ctx.add_init_script("localStorage.setItem('la-estudiante', 'est1')")
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?perfil=1&v=progreso")
    pf = page.locator("[data-perfil]")
    expect(pf.locator("[data-pf-cifras] [data-cifra=aciertos]")).to_contain_text("—")
    assert pf.locator("[data-pf-serie] svg").count() == 0
    assert "undefined" not in pf.inner_text() and "NaN" not in pf.inner_text()
    page.goto(base + "/estudiantes.html?perfil=1&v=tareas")
    expect(pf.locator("[data-pf-tareas]")).to_be_visible()
    assert "undefined" not in pf.inner_text()
    tn.sin_desborde(page, "panel vacío 390")
    ctx.close()


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            profe(b, base)
            estudiante(b, base)
            panel(b, base)
            b.close()
    finally:
        proc.terminate()
    print("OK: enlace personal y panel del estudiante")
    return 0


if __name__ == "__main__":
    sys.exit(main())
