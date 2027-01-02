#!/usr/bin/env python3
"""«Mi cuenta» del estudiante y del profe (Arley, 27-dic-2026): una fila por dato y el círculo de la barra.

Uso: python3 tests/e2e/cuenta_navegador.py [--capturas DIR]
  estudiante()  nombre y «Sobre mí» en su fila, lo del profe a la vista, cerrar sesión solo ahí, una sola navegación en el celular
  profe()       nombre, idiomas y «Sobre mí»; «Sobre <nombre>» en la ficha; cerrar sesión
  eliminar()    cancelar, ventana cerrada, otra cuenta, corte al final y borrado total; el panel del profe limpia el resto
  pestanas()    cerrar sesión en una pestaña limpia también las otras (SEG-01)
  tamanos()     sin desborde a 1366, 820, 390, 360 y 320 en ES/EN/PT
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado"); sys.exit(77)

CAPTURAS: Path | None = None
PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "google.com", "email": "ana@ejemplo.co", "displayName": "Ana Gómez"}
EST = {"uid": "e1", "isAnonymous": False, "provider": "google.com", "email": "v@ejemplo.co", "displayName": "Valentina Ríos"}
OTRA = dict(EST, uid="e9", email="otra@ejemplo.co")
U = "/estudiantes.html?perfil=1&v=cuenta"
ENL = "a" * 16
BIO = "Aprendo español para hablar con mi abuela, que es colombiana. Me gusta la música."
BIO_P = "Soy de Bucaramanga y enseño español hace ocho años."
N = 1764000000000


def foto(page, nombre):
    if CAPTURAS:
        page.screenshot(path=str(CAPTURAS / f"{nombre}.png"), full_page=True)


def tarea(para=None, entregas=None):
    t = {"dueno": "profe1", "tablero": "a2-en-el-medico", "creada": N}
    if para:
        t["para"] = para
    if entregas:
        t["entregas"] = {u: {"nombre": n, "fecha": N, "puntaje": {"aciertos": 8, "total": 10}, "lengua": "es"} for u, n in entregas.items()}
    return t


def sembrar(base):
    """Valentina entró por el enlace de su ficha «fic1» (con Ana) y por invitación (con Bea); Leo es otro estudiante de Ana."""
    tn.api(base, "semilla", {"arbol": {
        "profes": {"profe1": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": "aprobado", "idiomas": {"es": True}, "idioma": "es", "sobre": BIO_P, "creado": N},
                   "profe2": {"nombre": "Bea", "correo": "bea@ejemplo.co", "estado": "aprobado"}},
        "estudiantes": {"e1": {"nombre": "Valentina Ríos", "creado": N, "profes": {"profe1": "Ana (copia vieja)", "profe2": "Bea"}}, "e2": {"nombre": "Leo", "creado": N, "profes": {"profe1": "Ana"}}},
        "cuentaEn": {"e1": {"profe1": "fic1"}},
        "alumnos": {"profe1": {"fic1": {"nombre": "Vale", "unido": N, "manual": True, "cuenta": "e1", "enlace": ENL, "idioma": "es", "nivel": "A2"}, "e2": {"nombre": "Leo", "unido": N, "nivel": "A2", "idioma": "es"}},
                    "profe2": {"e1": {"nombre": "Valentina Ríos", "unido": N}}},
        "enlaces": {ENL: {"profe": "profe1", "alumno": "fic1", "nombre": "Vale", "nombreProfe": "Ana", "creado": N}},
        "tareas": {"taaaaaaaaa": tarea("fic1", {"e1": "Valentina Ríos"}), "tbbbbbbbbb": tarea("e2", {"e2": "Leo"}), "tccccccccc": tarea(None, {"e1": "Vale", "e2": "Leo"}),
                   "tddddddddd": dict(tarea("e1"), dueno="profe2")},
        "tareasPorProfe": {"profe1": {"taaaaaaaaa": True, "tbbbbbbbbb": True, "tccccccccc": True}, "profe2": {"tddddddddd": True}},
        "tareasPara": {"profe1": {"fic1": {"taaaaaaaaa": True}}}, "tareasDe": {"e1": {"tddddddddd": True}, "e2": {"tbbbbbbbbb": True}},
        "audios": {"taaaaaaaaa": {"e1": {"x": "y"}}, "tccccccccc": {"e1": {"x": "y"}, "e2": {"x": "y"}}},
        "avance": {"profe1": {"fic1": {"a2-en-el-medico": {"titulo": "En el médico", "t": N, "paso": 9, "de": 9}}, "e2": {"a2-en-el-medico": {"titulo": "En el médico", "t": N, "paso": 9, "de": 9}}}},
        "notas": {"profe1": {"fic1": "nota"}}, "fichaNotas": {"profe1": {"fic1": {"proxima": "Repasar"}, "e2": {"proxima": "Otra"}}},
        "clases": {"profe1": {"c000000001": {"inicio": N, "zona": "America/Bogota", "tablero": "a2-en-el-medico", "estudiantes": {"fic1": True, "e2": True}}}},
        "clasesDe": {"fic1": {"profe1": {"c000000001": True}}},
        "grupos": {"profe1": {"g000000001": {"nombre": "Martes", "estudiantes": {"fic1": True, "e2": True}}}}}})


def arbol(base, ruta=""):
    v = tn.api(base, "arbol")
    for p in [x for x in ruta.split("/") if x]:
        v = v.get(p) if isinstance(v, dict) else None
    return v


def esperar(page, base, ruta, valor):
    for _ in range(60):
        if arbol(base, ruta) == valor:
            return
        page.wait_for_timeout(100)
    raise AssertionError((ruta, arbol(base, ruta), valor))


def abrir(b, base, quien, url, ancho=1366, movil=False, lengua="es", google=None):
    ctx = tn.contexto(b, base, quien, ancho=ancho, alto=844 if movil else 860, movil=movil)
    ctx.add_init_script(f"localStorage.getItem('la-lang') || localStorage.setItem('la-lang', '{lengua}')")
    if google:
        ctx.add_init_script("sessionStorage.getItem('__fb_google') || sessionStorage.setItem('__fb_google', " + json.dumps(json.dumps(google)) + ")")
    page = ctx.new_page()
    page.errores = []
    page.on("pageerror", lambda e: page.errores.append(str(e)))
    page.goto(base + url)
    return ctx, page


def cerrar(ctx, page, donde):
    assert not page.errores, (donde, page.errores)
    ctx.close()


def sin_desborde(page, donde):
    ancho = page.evaluate("document.documentElement.scrollWidth") - page.viewport_size["width"]
    assert ancho <= 1, f"{donde}: desborde horizontal de {ancho}px"


def ok(t):
    print("ok ·", t, flush=True)


def estudiante(b, base):
    sembrar(base)
    ctx, page = abrir(b, base, EST, "/estudiantes.html?perfil=1")
    cir = page.locator(".pr-nav a.cta-ini")
    expect(cir).to_have_text("VR")
    expect(cir).to_have_attribute("aria-label", "Mi cuenta")
    expect(page.locator(".pr-nav [data-salir-est]")).to_have_count(0)
    expect(page.locator("[data-salir-est]")).to_have_count(0)
    cir.click()
    c = page.locator("[data-pf-vista=cuenta]")
    expect(cir).to_have_attribute("aria-current", "page")
    expect(c.locator("h1")).to_have_text("Mi cuenta")
    ana = c.locator("[data-pf-profe=profe1]")
    expect(ana).to_contain_text("Ana Gómez · Enseña español")   # el nombre vigente, no la copia de cuando se unió
    expect(ana).to_contain_text(BIO_P)
    expect(c.locator(".cta-para")).to_have_count(0)   # los subtítulos solo salen al cambiar un dato
    expect(c.locator("[data-cta=acceso]")).to_contain_text("v@ejemplo.co")
    # nombre: vacío no se guarda; con Enter sí, y cambia el círculo; la ficha del profe conserva el suyo
    c.get_by_role("button", name="Cambiar tu nombre").click()
    campo = c.get_by_label("Tu nombre")
    expect(campo).to_be_focused()
    campo.fill("  ")
    campo.press("Enter")
    expect(c.locator("[data-cta=nombre]")).to_contain_text("Escribe tu nombre.")
    campo.fill("Valentina  Luna")
    campo.press("Enter")
    expect(c.locator(".cta-nombre")).to_have_text("Valentina Luna")
    expect(c.get_by_role("button", name="Cambiar tu nombre")).to_be_focused()
    expect(cir).to_have_text("VL")
    assert arbol(base, "estudiantes/e1/nombre") == "Valentina Luna" and arbol(base, "alumnos/profe1/fic1/nombre") == "Vale"
    # sobre mí: Escape cancela; lo escrito sobrevive al cambio de idioma; máximo 300
    c.get_by_role("button", name="Cambiar el texto sobre mí").click()
    ta = c.get_by_label("Sobre mí")
    expect(c.locator("[data-cta=sobre] .cta-para")).to_contain_text("Solo lo leen tus profes")
    ta.fill("algo")
    ta.press("Escape")
    expect(c.locator("[data-cta=sobre] textarea")).to_have_count(0)
    c.get_by_role("button", name="Cambiar el texto sobre mí").click()
    ta.fill("x" * 400)
    expect(c.locator(".cta-n")).to_have_text("300 de 300 caracteres")
    ta.fill(BIO)
    foto(page, "est-editando-1366")
    page.locator("#pr-apoyo button", has=page.locator("img[src*='/br-']")).click()
    expect(c.get_by_label("Sobre mim")).to_have_value(BIO)
    page.locator("#pr-apoyo button", has=page.locator("img[src*='/co-']")).click()
    c.get_by_role("button", name="Guardar").click()
    expect(c.locator("[data-cta=sobre] .cta-bio")).to_have_text(BIO)
    assert arbol(base, "estudiantes/e1/sobre") == BIO
    page.reload()
    expect(c.locator("[data-cta=sobre] .cta-bio")).to_have_text(BIO)
    foto(page, "est-1366")
    # la tarea se firma con ese nombre: se guarda en este navegador para la práctica
    assert page.evaluate("LA_PERFIL.nombre()") == "Valentina Luna"
    # cerrar sesión, solo aquí
    c.get_by_role("button", name="Cerrar sesión").click()
    page.wait_for_url(re.compile(r"estudiantes\.html$"))
    expect(cir).to_be_hidden()
    assert page.evaluate("localStorage.getItem('la-nombre')") is None
    cerrar(ctx, page, "estudiante")
    # en el celular cada sección aparece una sola vez
    ctx, page = abrir(b, base, EST, U, 390, True)
    expect(page.locator(".pf-vistas a")).to_have_text(["Inicio", "Mis tareas", "Practicar", "Mi progreso"])
    expect(page.locator(".pr-nav .est-fila")).to_be_hidden()
    page.locator(".pf-vistas a", has_text="Practicar").click()
    expect(page.locator(".pr-nav [data-perfil-link]")).to_be_visible()   # en la práctica no hay pestañas: vuelve la barra
    cerrar(ctx, page, "estudiante celular")
    ok("Estudiante: nombre, sobre mí, datos de su profe, cerrar sesión y navegación sin repetir")


def profe(b, base):
    sembrar(base)
    ctx, page = abrir(b, base, PROFE, "/panel.html#inicio")
    cir = page.locator(".nav a.cta-ini")
    expect(cir).to_have_text("AG")
    expect(page.locator(".nav [data-salir], #menu [data-salir]")).to_have_count(0)
    cir.click()
    c = page.locator("#p-cuenta")
    expect(c).to_be_visible()
    expect(cir).to_have_attribute("aria-current", "page")
    expect(c.locator("[data-cta=p-idiomas] .cta-dato")).to_have_text("Español")
    foto(page, "prof-1366")
    c.get_by_role("button", name="Cambiar tu nombre").click()
    c.get_by_label("Tu nombre").fill("Ana María")
    c.get_by_role("button", name="Guardar").click()
    expect(c.locator(".cta-nombre")).to_have_text("Ana María")
    expect(cir).to_have_text("AM")
    c.get_by_role("button", name="Cambiar los idiomas que enseñas").click()
    c.get_by_label("Español").uncheck()
    c.get_by_role("button", name="Guardar").click()
    expect(c.locator("[data-cta=p-idiomas]")).to_contain_text("Elige al menos un idioma.")
    c.get_by_label("Español").check()
    c.get_by_label("Portugués").check()
    foto(page, "prof-idiomas-1366")
    c.get_by_role("button", name="Guardar").click()
    expect(c.locator("[data-cta=p-idiomas] .cta-dato")).to_have_text("Español, Portugués")
    assert arbol(base, "profes/profe1/idioma") == "varios" and arbol(base, "profes/profe1/idiomas") == {"es": True, "pt": True}
    c.get_by_role("button", name="Cambiar el texto sobre mí").click()
    c.get_by_label("Sobre mí").fill("")
    c.get_by_role("button", name="Guardar").click()
    expect(c.locator("[data-cta=p-sobre] .cta-cambiar")).to_have_text("Escribir")
    assert arbol(base, "profes/profe1/sobre") is None and arbol(base, "profes/profe1/estado") == "aprobado"
    expect(c.locator(".cta-para")).to_have_count(0)   # los subtítulos solo salen al cambiar un dato
    c.get_by_role("button", name="Eliminar mi cuenta").click()
    dlg = page.locator("dialog.cta-dlg")
    expect(dlg).to_contain_text("Tus estudiantes dependen de ti")
    expect(dlg.locator("[data-cta-si]")).to_have_attribute("href", re.compile(r"^mailto:.+subject=Eliminar%20mi%20cuenta$"))
    page.keyboard.press("Escape")
    expect(dlg).to_have_count(0)
    # la ficha: «Sobre Vale» solo cuando el estudiante escribió algo
    page.goto(base + "/panel.html#e=fic1")
    expect(page.locator("[data-ficha=fic1]")).to_be_visible()
    page.wait_for_timeout(500)
    expect(page.locator("[data-fi-sobre]")).to_have_count(0)
    a = arbol(base)
    a["estudiantes"]["e1"]["sobre"] = BIO
    tn.api(base, "semilla", {"arbol": a})
    page.reload()
    expect(page.locator("[data-fi-sobre]")).to_contain_text("Sobre Vale")
    expect(page.locator("[data-fi-sobre]")).to_contain_text(BIO)
    expect(page.locator("[data-fi-sobre]")).to_contain_text("donde se llama Valentina Ríos")
    foto(page, "ficha-1366")
    # desde el catálogo, el círculo lleva a la cuenta; ahí se cierra la sesión
    page.goto(base + "/tableros.html")
    expect(cir).to_have_text("AM")
    cir.click()
    page.wait_for_url(re.compile(r"panel\.html#cuenta$"))
    c.get_by_role("button", name="Cerrar sesión").click()
    page.wait_for_url(re.compile(r"/$"))
    assert page.evaluate("localStorage.getItem('la-perfil')") is None
    cerrar(ctx, page, "profe")
    ok("Profe: nombre, idiomas, sobre mí, tarjeta en la ficha y cerrar sesión")


def eliminar(b, base):
    sembrar(base)
    ctx, page = abrir(b, base, EST, U)
    c = page.locator("[data-pf-vista=cuenta]")
    dlg = page.locator("dialog.cta-dlg")
    boton = c.get_by_role("button", name="Eliminar mi cuenta")
    boton.click()
    expect(dlg).to_contain_text("Se borra para siempre")
    expect(dlg.get_by_role("button", name="Cancelar")).to_be_focused()
    foto(page, "est-eliminar-1366")
    page.keyboard.press("Escape")
    expect(dlg).to_have_count(0)
    expect(boton).to_be_focused()
    antes = arbol(base)
    boton.click()
    si = dlg.locator("[data-cta-si]")
    si.click()
    expect(dlg).to_contain_text("no se borró nada")
    page.evaluate("g => sessionStorage.setItem('__fb_google', g)", json.dumps(OTRA))
    si.click()
    expect(dlg).to_contain_text("Elegiste otra cuenta")
    assert arbol(base) == antes, "nada cambia hasta confirmar la cuenta"
    # se corta justo después de borrar los datos: se puede terminar, también al recargar
    page.evaluate("g => { sessionStorage.setItem('__fb_google', g); sessionStorage.setItem('__fb_borrarFalla', '1'); }", json.dumps(EST))
    si.click()
    expect(dlg).to_contain_text("Falta quitar tu acceso")
    page.goto(base + U)
    expect(page.locator("[data-cta-falta]")).to_be_visible()
    page.evaluate("sessionStorage.removeItem('__fb_borrarFalla')")
    page.get_by_role("button", name="Terminar").click()
    dlg.locator("[data-cta-si]").click()
    expect(page.locator("[data-cta-fin]")).to_contain_text("Tu cuenta quedó eliminada")
    foto(page, "est-eliminada-1366")
    assert page.evaluate("localStorage.getItem('__fb_borrada')") == "e1"
    assert page.evaluate("['la-estudiante','la-nombre','la-baja','la-practica'].filter(k => localStorage.getItem(k))") == []
    a = arbol(base)
    rechazos = [r for r in tn.api(base, "rechazos") if r["op"] == "escribir"]
    assert not rechazos, rechazos
    assert set(a["bajas"]) == {"profe1", "profe2"} and a["bajas"]["profe1"]["fic1"]["nombre"] == "Vale"
    for r in ("estudiantes/e1", "cuentaEn", "alumnos/profe1/fic1", "alumnos/profe2", "enlaces", "tareas/taaaaaaaaa", "tareas/tddddddddd", "audios/taaaaaaaaa", "tareasPara", "tareasDe/e1",
              "avance/profe1/fic1", "notas", "fichaNotas/profe1/fic1", "clasesDe", "tareasPorProfe/profe2"):
        assert arbol(base, r) is None, (r, arbol(base, r))
    for r in ("alumnos/profe1/e2", "tareas/tbbbbbbbbb", "avance/profe1/e2", "fichaNotas/profe1/e2", "tareasDe/e2"):
        assert arbol(base, r) is not None, r
    cerrar(ctx, page, "eliminar")
    # el profe abre su panel: se limpia lo que la cuenta no alcanzaba y se le dice por qué ya no está
    ctx, page = abrir(b, base, PROFE, "/panel.html#estudiantes")
    expect(page.locator("[data-aviso]")).to_contain_text("Vale eliminó su cuenta")
    expect(page.locator("[data-alumno]")).to_have_count(1)
    esperar(page, base, "bajas/profe1", None)
    a = arbol(base)
    resto = {k: v for k, v in a.items() if k != "bajas"}
    assert not re.search(r'"e1"|fic1|Vale', json.dumps(resto, ensure_ascii=False)), resto
    assert set(a["tareas"]["tccccccccc"]["entregas"]) == {"e2"} and set(a["audios"]["tccccccccc"]) == {"e2"}
    assert set(a["grupos"]["profe1"]["g000000001"]["estudiantes"]) == {"e2"} and set(a["clases"]["profe1"]["c000000001"]["estudiantes"]) == {"e2"}
    cerrar(ctx, page, "baja en el panel")
    # quien también enseña no puede borrarse solo
    sembrar(base)
    a = arbol(base)
    a["profes"]["e1"] = {"nombre": "Valentina", "correo": "v@ejemplo.co", "estado": "aprobado"}
    tn.api(base, "semilla", {"arbol": a})
    ctx, page = abrir(b, base, EST, U, google=EST)
    page.get_by_role("button", name="Eliminar mi cuenta").click()
    page.locator("[data-cta-si]").click()
    expect(page.locator("dialog.cta-dlg")).to_contain_text("también enseñas")
    assert arbol(base, "estudiantes/e1") is not None
    cerrar(ctx, page, "eliminar siendo profe")
    ok("Eliminar: se confirma con Google, se borra todo de una vez y el panel del profe limpia el resto")


def tamanos(b, base):
    sembrar(base)
    a = arbol(base)
    a["estudiantes"]["e1"]["sobre"] = BIO
    tn.api(base, "semilla", {"arbol": a})
    for ancho in (1366, 820, 390, 360, 320):
        for lg in ("es", "en", "pt"):
            movil = ancho < 1000
            for quien, url, sel in ((EST, U, "[data-pf-vista=cuenta] [data-cta=eliminar]"), (PROFE, "/panel.html#cuenta", "#p-cuenta [data-cta=eliminar]")):
                ctx, page = abrir(b, base, quien, url, ancho, movil, lg)
                expect(page.locator(sel)).to_be_visible()
                donde = f"{'est' if quien is EST else 'prof'}-{ancho}-{lg}"
                page.wait_for_timeout(450)
                sin_desborde(page, donde)
                r = page.locator(".nav a.cta-ini").bounding_box()
                assert r and r["x"] >= 0 and r["x"] + r["width"] <= ancho and abs(r["width"] - r["height"]) < 1, (donde, r)
                t = page.locator(".cta").inner_text()
                assert "undefined" not in t and not re.search(r"\bcta[._]", t), (donde, t)
                if lg != "es":
                    assert not re.search(r"Cambiar|Cerrar sesión|Eliminar", t), (donde, t)
                foto(page, donde)
                page.locator(".cta .cta-cambiar").nth(1).click()
                sin_desborde(page, donde + " editando")
                cerrar(ctx, page, donde)
    ok("Tamaños e idiomas: sin desborde ni textos sin traducir")


def pestanas(b, base):
    """SEG-01 (1-ene-2027): al cerrar sesión en una pestaña, las otras dejan de mostrar lo de esa cuenta y no lo
    vuelven a guardar. El SDK real comparte la sesión entre pestañas; el falso no: aquí se imita con «storage»."""
    imita = """if (sessionStorage.__fuera) sessionStorage.removeItem('__fb_usuario');
        addEventListener('storage', e => { if (e.key === 'la-cuenta' && !e.newValue) { sessionStorage.__fuera = 1; sessionStorage.removeItem('__fb_usuario'); } })"""
    personales = "Object.keys(localStorage).filter(k => /^la-(perfil|panel|practica|estudiante|nombre|cuenta|nota:|com:|clave:)/.test(k))"
    for quien, una, otra, mio in ((PROFE, "/panel.html#estudiantes", "/panel.html#cuenta", "[data-alumno]"),
                                  (EST, "/estudiantes.html?t=a1-en-el-cafe", U, ".pr-practica")):
        sembrar(base)
        ctx, page = abrir(b, base, quien, una)
        ctx.add_init_script(imita)
        page.reload()
        expect(page.locator(mio).first).to_be_visible()
        if quien is EST:
            page.locator(".pb--main").click()
        else:
            page.evaluate("localStorage.setItem('la-nota:e1:notas', 'borrador privado')")
        sale = ctx.new_page()
        sale.goto(base + otra)
        sale.wait_for_function("localStorage.getItem('la-cuenta') && window.LA")
        with page.expect_navigation():
            # «__fuera» también aquí: si al salir la página pasa a entrar.html, el SDK falso la volvía a meter en la cuenta
            sale.evaluate("() => { sessionStorage.__fuera = 1; window.LA.salir(); }")
        if quien is PROFE:
            page.wait_for_url("**/entrar.html*")      # sin sesión, el panel lleva a la entrada: se espera antes de ir a otra
            expect(page.locator("[data-alumno]")).to_have_count(0)
        page.goto(base + "/privacidad.html")          # al cerrarse, la práctica guardaba otra vez el avance
        page.wait_for_timeout(300)
        assert page.evaluate(personales) == [], (una, page.evaluate(personales))
        cerrar(ctx, page, una)
    ok("Cerrar sesión en una pestaña limpia también las otras")


def main():
    global CAPTURAS
    if "--capturas" in sys.argv:
        CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1]); CAPTURAS.mkdir(parents=True, exist_ok=True)
    solo = [a for a in sys.argv[1:] if a in ("estudiante", "profe", "eliminar", "pestanas", "tamanos")]
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                b = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)
            for f in (estudiante, profe, eliminar, pestanas, tamanos):
                if not solo or f.__name__ in solo:
                    f(b, base)
            b.close()
    finally:
        proc.terminate()
    print("Mi cuenta: todo bien")


if __name__ == "__main__":
    main()
