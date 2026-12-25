#!/usr/bin/env python3
"""Inicio de los dos perfiles (Arley, 25-dic-2026): «Preparar la clase» (profe) y «Tu siguiente paso» (estudiante).

Recorre los estados reales con estudiantes ficticios: clase preparada, tablero sin terminar, sin tablero, por corregir, para
acompañar; y en el estudiante: tarea, varias tareas, corrección con y sin texto, repaso, práctica a medias, tema de clase
sin tarea, tema ya visto y recién llegado.
Uso: python3 tests/e2e/inicio_navegador.py [--capturas /tmp/inicio]
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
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
EST = {"uid": "e1", "isAnonymous": False, "provider": "google.com", "email": "v@ejemplo.co", "displayName": "Valentina Ríos"}
DIA = 86400000
AHORA = int(time.time() * 1000)
ERRS = [{"p": "___ de Brasil.", "escrito": "Yo soy", "correcto": "Soy"}, {"p": "Ella ___ médica.", "escrito": "está", "correcto": "es"}]
CAPTURAS = None


def ok(texto):
    print("ok  ", texto)


def foto(page, n):
    if CAPTURAS:
        page.wait_for_timeout(500)
        page.screenshot(path=str(CAPTURAS / (n + ".png")), full_page=True)


def entrega(uid, a, b, dias, errs=()):
    return {uid: {"nombre": "x", "fecha": AHORA - dias * DIA, "puntaje": {"aciertos": a, "total": b}, "lengua": "es", "errores": list(errs)}}


def tarea(tablero, uid, dias, entregas=None, comentario=None):
    r = {"dueno": "profe1", "tablero": tablero, "creada": AHORA - dias * DIA, "para": uid}
    if entregas:
        r["entregas"] = entregas
    if comentario:
        r["comentario"] = comentario
    return r


def avance(titulo, dias, paso, de=9):
    return {"titulo": titulo, "t": AHORA - dias * DIA, "paso": paso, "de": de}


def sembrar(base, alumnos, tareas=None, av=None, notas=None, estudiante=None):
    tareas = tareas or {}
    de = {}
    for k, v in tareas.items():
        de.setdefault(v["para"], {})[k] = True
    est = {"nombre": "Valentina Ríos", "creado": AHORA - 60 * DIA, "profes": {"profe1": "Ana Gómez"}}
    est.update(estudiante or {})
    tn.api(base, "semilla", {"arbol": {
        "admins": {}, "profes": {"profe1": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "alumnos": {"profe1": {k: {"nombre": n, "unido": AHORA - 60 * DIA, "idioma": "es", "nivel": nv} for k, (n, nv) in alumnos.items()}},
        "estudiantes": {"e1": est}, "tareasPorProfe": {"profe1": {k: True for k in tareas}}, "tareas": tareas, "tareasDe": de,
        "avance": {"profe1": av or {}}, "fichaNotas": {"profe1": notas or {}}}})


def abrir(b, base, usuario, url, ancho=1366, movil=False, local=None, lengua=None):
    ctx = tn.contexto(b, base, usuario, ancho=ancho, alto=844 if movil else 768, movil=movil)
    ctx.set_default_timeout(8000)
    if usuario is EST:
        ctx.add_init_script("localStorage.setItem('la-estudiante', 'e1')")
    if local:
        ctx.add_init_script("localStorage.setItem('la-practica', %r)" % local)
    page = ctx.new_page()
    page.fallos = []
    page.on("pageerror", lambda e: page.fallos.append(str(e)))
    page.goto(base + url)
    if lengua:
        page.locator(f"[data-lang='{lengua}'], [data-set-lang='{lengua}']").first.click()
    return ctx, page


def cerrar(ctx, page, donde):
    tn.sin_desborde(page, donde)
    tn.sin_emojis(page, donde)
    ancho, util = page.evaluate("[document.documentElement.scrollWidth, screen.width]") if "390" in donde else (0, 1)
    assert ancho <= util, f"{donde}: la página mide {ancho} px en una pantalla de {util}"
    assert "undefined" not in page.locator("main").inner_text(), donde + ": texto sin traducir"
    assert not re.search(r"\besp\d\.|\bini_", page.locator("main").inner_text()), donde + ": clave a la vista"
    assert not page.fallos, (donde, page.fallos)
    ctx.close()


def profe(b, base):
    al = {"e1": ("Valentina Ríos", "A2"), "e2": ("Bruno Alves", "A2"), "e3": ("Emma Clark", "B1"), "e5": ("Lívia Prado", "B1"), "e6": ("Oscar Lund", "A1"), "e7": ("Hana Mori", "B2")}
    ts = {"t000000001": tarea("b1-la-entrevista", "e3", 6, entrega("e3", 6, 10, 3, ERRS)),
          "t000000002": tarea("a2-has-acampado", "e2", 9, entrega("e2", 8, 10, 6)),
          "t000000003": tarea("a2-en-el-medico", "e2", 5, entrega("e2", 8, 10, 4)),
          "t000000004": tarea("b1-asi-se-prepara", "e5", 15)}
    av = {"e1": {"a2-este-bus-me-sirve": avance("¿Este bus me sirve?", 2, 5)},
          "e3": {"b1-la-entrevista": avance("La entrevista", 6, 4)},
          "e5": {"b1-asi-se-prepara": avance("Así se prepara", 15, 9)},
          "e7": {"b2-la-resena": avance("La reseña", 40, 4)}}
    notas = {"e3": {"proxima": "Llevar el audio", "prep": {"tablero": "b1-ojala-que-se-adapte", "nota": "Retomar «me gustaría»", "t": AHORA - DIA}}}
    sembrar(base, al, ts, av, notas)
    ctx, page = abrir(b, base, PROFE, "/panel.html#inicio")
    d = page.locator("[data-ini-destacado]")
    expect(d).to_have_attribute("data-ini-destacado", "e3")   # la clase preparada va primero
    expect(d.locator("[data-ini-clase]")).to_have_attribute("href", "b1-ojala-que-se-adapte.html?con=e3")
    expect(d.locator("[data-ini-clase]")).to_have_text("Comenzar la clase")
    expect(d.locator("[data-ini-nota]")).to_have_text("Llevar el audio Retomar «me gustaría»")   # una sola nota: la de la próxima clase y la antigua de la preparación
    expect(d.locator("[data-ini-errores] li")).to_have_count(2)
    expect(d.locator("[data-ini-otro] a")).to_have_attribute("href", "b1-la-entrevista.html?con=e3")
    ok("Profe: la clase preparada, con su nota, los errores de la última tarea y el tablero que quedó sin terminar")
    page.locator("[data-ini-chip=e1]").click()
    expect(d).to_have_attribute("data-ini-destacado", "e1")
    expect(page.locator("[data-ini-chip][aria-pressed=true]")).to_have_attribute("data-ini-chip", "e1")
    expect(d.locator("[data-ini-clase]")).to_have_text("Continuar clase")
    expect(d.locator("[data-ini-ultima]")).to_contain_text("Actividad 5 de 9")
    expect(d.locator("[data-ini-errores]")).to_have_count(0)
    page.locator("[data-ini-chip=e6]").click()
    expect(d.locator("[data-ini-clase]")).to_have_count(0)
    d.locator("[data-ini-preparar]").click()
    expect(page.locator("dialog[open] [data-sel-grid]")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator("dialog[open]")).to_have_count(0)
    page.locator("[data-ini-chip=e1]").click()
    page.goto(base + "/panel.html#estudiantes"); page.evaluate("location.hash='#inicio'")
    ok("Profe: cambiar de estudiante cambia la clase; sin tablero, el botón abre «Preparar clase»")
    corr = page.locator("[data-ini-revisar]")
    expect(corr.locator("h3")).to_have_text("Por corregir · 3")
    expect(corr.locator("[data-ini-corregir]")).to_have_count(2)   # una fila por estudiante
    expect(corr.locator("[data-ini-corregir]").first).to_have_attribute("data-ini-corregir", "t000000002")   # la que más espera
    expect(corr.locator("[data-ini-n='2']")).to_contain_text("2 entregas")
    ac = page.locator("[data-ini-acompanar]")
    expect(ac.locator("[data-tipo=dormido]")).to_have_attribute("data-ini-acompanar-de", "e7")
    expect(ac.locator("[data-tipo=dormido] a")).to_have_attribute("href", "b2-la-resena.html?con=e7")
    expect(ac.locator("[data-tipo=tarea]")).to_contain_text("hace 15 días")
    expect(ac.locator("[data-tipo=nuevo]")).to_have_attribute("data-ini-acompanar-de", "e6")
    expect(page.locator("[data-ini-tableros]")).to_have_count(0)   # «Tableros» ya está en la barra
    ok("Profe: por corregir (una fila por estudiante) y para acompañar (sin actividad, tarea sin entregar, sin primer tablero)")
    foto(page, "profe-1366")
    cerrar(ctx, page, "profe 1366")
    for ancho, movil, lg in ((390, True, "pt"), (1024, False, "en")):
        ctx, page = abrir(b, base, PROFE, "/panel.html#inicio", ancho, movil)
        page.evaluate("l => localStorage.setItem('la-lang', l)", lg)
        page.reload()
        expect(page.locator("[data-ini-destacado]")).to_be_visible()
        foto(page, f"profe-{ancho}-{lg}")
        cerrar(ctx, page, f"profe {ancho} {lg}")
    # un solo estudiante al día: nada por corregir, y se dice
    sembrar(base, {"e1": al["e1"]}, None, {"e1": av["e1"]})
    ctx, page = abrir(b, base, PROFE, "/panel.html#inicio")
    expect(page.locator("[data-ini-nada]")).to_have_text("No hay entregas por corregir.")
    expect(page.locator("[data-ini-revisar], [data-ini-acompanar]")).to_have_count(0)
    cerrar(ctx, page, "profe al día")
    sembrar(base, {})
    ctx, page = abrir(b, base, PROFE, "/panel.html#inicio")
    expect(page.locator("[data-ini-vacio]")).to_be_visible()
    cerrar(ctx, page, "profe sin estudiantes")
    ok("Profe: al día y sin estudiantes")


def estudiante(b, base):
    al = {"e1": ("Valentina Ríos", "A2")}
    lograda = {"fecha": AHORA - DIA, "escrito": "Muy bien contado: usaste «me encanta» y «le gusta» sin mirar.", "rubrica": {"m": {"enc": 3, "her": 3, "ent": 3, "imp": 3}}}
    hecha = tarea("a2-me-encanta-esa-cancion", "e1", 12, entrega("e1", 8, 10, 9, ERRS), lograda)
    ts = {"t000000001": hecha, "t000000002": tarea("a2-este-bus-me-sirve", "e1", 2)}
    av = {"e1": {"a2-este-bus-me-sirve": avance("¿Este bus me sirve?", 2, 5)}}
    U = "/estudiantes.html?perfil=1"
    sembrar(base, al, ts, av)
    ctx, page = abrir(b, base, EST, U)
    p1 = page.locator("[data-pf-paso1]")
    expect(p1).to_have_attribute("data-pf-paso1", "tarea")
    expect(p1.get_by_role("link")).to_have_count(1)   # una sola acción: antes «Practicar este tema» y «Hacer la tarea» abrían lo mismo
    expect(p1.get_by_role("link")).to_have_attribute("href", "estudiantes.html?t=a2-este-bus-me-sirve&tarea=t000000002")
    expect(p1.locator("[data-pf-sigue]")).to_contain_text("actividad 5 de 9")
    assert "Inter" in p1.get_by_role("link").evaluate("e => getComputedStyle(e).fontFamily").split(",")[0], "el botón no usa la letra del sitio"
    expect(page.locator("[data-pf-correccion]")).to_contain_text("Ana te escribió")
    expect(page.locator(".pf-cita")).to_contain_text("Muy bien contado")
    expect(page.locator("[data-pf-logro=a2-me-encanta-esa-cancion]")).to_be_visible()
    expect(page.locator("[data-pf-explorar]")).to_have_count(0)   # «Practicar» ya está en la barra
    foto(page, "est-1366")
    ok("Estudiante: una sola acción principal, lo que escribió su profe y lo que ya puede hacer")
    caja = page.locator("[data-pf-rep-ini]")
    antes = caja.bounding_box()["height"]
    caja.locator(".pf-rep__op", has_text=re.compile("^(es|Soy)$")).click()
    expect(caja.locator(".pf-rep__estado")).to_have_text("Correcto.")
    assert abs(caja.bounding_box()["height"] - antes) < 1, "la caja cambió de tamaño al responder"
    page.wait_for_timeout(400)
    rep = tn.api(base, "arbol")["estudiantes"]["e1"]["repaso"]
    assert len(rep) == 1 and list(rep.values())[0]["n"] == 1, rep
    page.locator("[data-pf-repaso] [data-pf-v=repaso]").click()
    expect(page.locator(".pf-rep__paso")).to_contain_text("1 de 1")   # el acertado hoy ya no vuelve
    ok("Estudiante: responder «¿Te acuerdas?» ahí mismo guarda el repaso y nada se mueve")
    for v, q in (("tareas", "[data-pf-hechas]"), ("progreso", "[data-pf-cifras]"), ("cuenta", "[data-pf-profe]")):   # las otras vistas siguen en pie
        page.goto(base + U + "&v=" + v)
        expect(page.locator(q).first).to_be_visible()
    cerrar(ctx, page, "estudiante 1366")
    for ancho, movil, lg in ((390, True, "pt"), (1024, False, "en")):
        ctx, page = abrir(b, base, EST, U, ancho, movil)
        page.evaluate("l => localStorage.setItem('la-lang', l)", lg)
        page.reload()
        expect(page.locator("[data-pf-paso1]")).to_be_visible()
        if not movil:   # tablet: la fila de arriba cabe entera («Mi cuenta» quedaba cortada)
            r = page.locator(".pr-nav [data-salir], .pr-nav__cuenta").last.bounding_box()
            assert r and r["x"] + r["width"] <= ancho, r
        foto(page, f"est-{ancho}-{lg}")
        cerrar(ctx, page, f"estudiante {ancho} {lg}")

    # varias tareas, corrección sin texto y otro tablero en clase
    ts = {"t000000001": tarea("a2-me-encanta-esa-cancion", "e1", 12, entrega("e1", 10, 10, 9), {"fecha": AHORA - DIA, "rubrica": {"m": {"enc": 2}}}),
          "t000000002": tarea("a2-este-bus-me-sirve", "e1", 2), "t000000003": tarea("a2-has-acampado", "e1", 3)}
    sembrar(base, al, ts, {"e1": {"a2-en-el-medico": avance("En el médico", 1, 3)}})
    ctx, page = abrir(b, base, EST, U)
    expect(page.locator("[data-pf-vista=inicio]")).to_contain_text("Ver todas mis tareas (2)")
    expect(page.locator("[data-pf-correccion]")).to_contain_text("Tu profe revisó tu tarea")
    expect(page.locator("[data-pf-sigue=a2-en-el-medico]")).to_contain_text("actividad 3 de 9")
    expect(page.locator("[data-pf-repaso]")).to_have_count(0)
    cerrar(ctx, page, "varias tareas")
    ok("Estudiante: varias tareas, corrección sin texto y otro tablero en clase")

    # sin tareas: la práctica a medias; luego el tema de la clase
    local = '{"ult":{"t":"a2-has-acampado"},"ses":{"a2-has-acampado":{"fase":"ej","ej":1,"item":0}}}'
    sembrar(base, al, None, av)
    ctx, page = abrir(b, base, EST, U, local=local)
    expect(page.locator("[data-pf-paso1]")).to_have_attribute("data-pf-paso1", "seguir")
    cerrar(ctx, page, "práctica a medias")
    ctx, page = abrir(b, base, EST, U)
    expect(page.locator("[data-pf-paso1]")).to_have_attribute("data-pf-paso1", "curso")
    cerrar(ctx, page, "tema de clase")
    # un solo tema visto y nada pendiente: se repasa ESE, nunca uno que no ha visto
    sembrar(base, al, {"t000000001": tarea("a2-has-acampado", "e1", 12, entrega("e1", 10, 10, 9))})
    ctx, page = abrir(b, base, EST, U)
    expect(page.locator("[data-pf-paso1]")).to_contain_text("Repasa «¿Has acampado alguna vez?»")
    expect(page.locator("[data-pf-paso1] a")).to_have_attribute("href", "estudiantes.html?t=a2-has-acampado")
    cerrar(ctx, page, "tema visto")
    sembrar(base, al)
    ctx, page = abrir(b, base, EST, U)
    expect(page.locator("[data-pf-practica]")).to_contain_text("Para empezar")
    cerrar(ctx, page, "recién llegado")
    ok("Estudiante: práctica a medias, tema de clase, repaso solo de un tema ya visto y recién llegado")


def main():
    global CAPTURAS
    if "--capturas" in sys.argv:
        CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1]); CAPTURAS.mkdir(parents=True, exist_ok=True)
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                b = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)
            profe(b, base)
            estudiante(b, base)
            b.close()
    finally:
        proc.terminate()
    print("Inicio de los dos perfiles: todo bien")


if __name__ == "__main__":
    main()
