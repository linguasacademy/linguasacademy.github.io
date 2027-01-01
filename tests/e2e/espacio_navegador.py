#!/usr/bin/env python3
"""Prueba de navegador del espacio del profe (panel.html) y del perfil del estudiante (estudiantes.html).

Uso: python3 tests/e2e/espacio_navegador.py [--capturas /tmp/espacio-capturas]
Levanta helpers/rtdb-servidor.mjs (emula Realtime Database con database.rules.json) y sustituye el
SDK de Firebase por helpers/firebase-falso.js. Crece con cada tarea del plan:
  estudiantes()  invitación, lista vacía, idioma y nivel, quitar con confirmación (Tarea 3)
  unirse()       el estudiante abre la invitación, entra con Google y ve a su profe (Tarea 4)
  ficha()        próximas, hechas, entregas con puntaje, nota privada que sigue al recargar, tarea dirigida (Tarea 6)
  perfil()       próxima clase en hora local, «Entrar a la clase» solo con sala, tareas, tableros vistos,
                 dejar a un profe con confirmación, sin clases (Tarea 7)
Sin desborde a 390 y 1366. Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn  # servidor(), api(), contexto(), sin_desborde(), sin_emojis()
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "google.com", "email": "ana@ejemplo.co", "displayName": "Ana Gómez"}
EST = {"uid": "est1", "isAnonymous": False, "provider": "google.com", "email": "vale@ejemplo.co", "displayName": "Valentina Ríos"}
COD, VIEJO = "abc123def456", "old000old000"
LARGO = "Maximiliano Alejandro de la Santísima Trinidad Fernández-Villavicencio Ortega"[:80]
CAPTURAS: Path | None = None


def foto(page, nombre):
    if CAPTURAS:
        page.screenshot(path=str(CAPTURAS / f"{nombre}.png"), full_page=True)


def sin_desborde(page, donde):
    """Como tn.sin_desborde, pero contra el ancho pedido: en el teléfono emulado la ventana se ensancha con el contenido."""
    ancho = page.evaluate("document.documentElement.scrollWidth") - page.viewport_size["width"]
    assert ancho <= 1, f"{donde}: desborde horizontal de {ancho}px"


def semilla(base, **extra):
    arbol = {"admins": {}, "profes": {"profe1": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": "aprobado"},
                                      "profe2": {"nombre": "Bea", "correo": "bea@ejemplo.co", "estado": "aprobado"}}}
    arbol.update(extra)
    tn.api(base, "semilla", {"arbol": arbol})


def arbol(base, ruta=""):
    v = tn.api(base, "arbol")
    for p in [x for x in ruta.split("/") if x]:
        v = (v or {}).get(p) if isinstance(v, dict) else None
    return v


def esperar(page, base, ruta, valor, ms=4000):
    """Espera a que la base tenga `valor` en `ruta` (las escrituras van por la red del servidor de pruebas)."""
    for _ in range(ms // 100):
        if arbol(base, ruta) == valor:
            return
        page.wait_for_timeout(100)
    assert arbol(base, ruta) == valor, (ruta, arbol(base, ruta), valor)


def pestana(page, nombre):
    """Las pestañas del panel están en la fila de arriba (19-dic-2026); en el teléfono, en el menú."""
    clave = {"Estudiantes": "estudiantes", "Avance": "avance", "Tareas": "tareas"}[nombre]
    fila = page.locator('.nav__links a[data-fila="' + clave + '"]')
    if fila.is_visible():
        fila.click()
    else:
        page.locator(".menu-btn").click()
        page.locator('#menu a[data-fila="' + clave + '"]').click()
    expect(fila).to_have_attribute("aria-current", "page")
    expect(page.locator("#p-" + clave)).to_be_visible()


def estudiantes(browser, base):
    """Estudiantes (revisión del 20-dic-2026): se agregan por nombre y cada uno tiene su enlace personal al instante;
    nombre, idioma y nivel se editan en «Editar estudiante» (menú de la ficha); desvincular con confirmación."""
    semilla(base)
    ctx = tn.contexto(browser, base, PROFE)
    page = ctx.new_page()
    page.goto(base + "/panel.html#estudiantes")
    expect(page.locator('.nav__links a[data-fila="estudiantes"]')).to_have_attribute("aria-current", "page")
    expect(page.locator("[data-al-vacio]")).to_be_visible()
    assert page.locator("[data-inv-url]").count() == 0, "ya no hay enlace de invitación"
    sin_desborde(page, "estudiantes vacío 1366")
    foto(page, "estudiantes-vacio-1366")

    # agregar: abre su ficha, sin cuenta, con su enlace personal copiado
    page.get_by_label("Nombre del estudiante nuevo").fill("Camila Pérez")
    page.get_by_role("button", name="Agregar", exact=True).click()
    expect(page.locator("[data-aviso]")).to_contain_text("Camila Pérez")
    f = page.locator("[data-ficha]")
    expect(f.locator("h2").first).to_have_text("Camila Pérez")
    expect(f.locator("[data-fi-enlace]")).to_be_visible()
    al = arbol(base, "alumnos/profe1") or {}
    (mid, m), = al.items()
    assert re.fullmatch(r"m[0-9a-z]{9}", mid) and m["manual"] is True and re.fullmatch(r"[0-9a-z]{16}", m.get("enlace", "")), al
    assert page.evaluate("navigator.clipboard.readText()").endswith("estudiantes.html?enlace=" + m["enlace"])
    page.goto(base + "/panel.html#estudiantes")
    expect(page.locator("[data-alumno]")).to_have_count(1)

    # el mismo nombre (sin tildes) no crea otro
    page.get_by_role("button", name="Agregar estudiante").click()
    page.get_by_label("Nombre del estudiante nuevo").fill("camila perez")
    page.get_by_role("button", name="Agregar", exact=True).click()
    expect(page.locator("[data-aviso]")).to_contain_text("ya está")
    assert len(arbol(base, "alumnos/profe1")) == 1

    # registrados: sin enlace para registrarse; editar nivel e idioma
    t = tn.api(base, "arbol")
    t["alumnos"] = {"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1764000000000, "idioma": "en", "nivel": "A2"},
                               "est2": {"nombre": LARGO, "unido": 1764100000000}}}
    tn.api(base, "semilla", {"arbol": t})
    page.goto(base + "/panel.html#estudiantes")
    page.reload()
    filas = page.locator("[data-alumno]")
    expect(filas).to_have_count(2)
    page.get_by_role("button", name="Ver la ficha de Valentina Ríos").click()
    f = page.locator("[data-ficha]")
    expect(f.locator("h2").first).to_have_text("Valentina Ríos")
    assert f.locator("[data-fi-enlace]").count() == 0, "registrada: no se muestra el enlace para registrarse"
    f.locator(".fmenu__btn").click()
    f.get_by_role("menuitem", name="Editar estudiante").click()
    dlg = page.get_by_role("dialog")
    dlg.get_by_label("Nivel").select_option("B1")
    dlg.get_by_label("Idioma").select_option("pt")
    dlg.get_by_role("button", name="Guardar cambios").click()
    esperar(page, base, "alumnos/profe1/est1/nivel", "B1")
    esperar(page, base, "alumnos/profe1/est1/idioma", "pt")
    sin_desborde(page, "ficha 1366")

    # desvincular: cancelar no cambia nada; confirmar lo saca
    dlg = page.locator("#dlg-confirmar")
    f.locator(".fmenu__btn").click()
    f.get_by_role("menuitem", name="Desvincular").click()
    expect(dlg).to_be_visible()
    expect(dlg).to_contain_text("Valentina Ríos")
    dlg.locator("[data-no]").click()
    expect(dlg).to_be_hidden()
    assert arbol(base, "alumnos/profe1/est1") is not None
    f.locator(".fmenu__btn").click()
    f.get_by_role("menuitem", name="Desvincular").click()
    dlg.locator("[data-si]").click()
    expect(page.locator("[data-alumno]")).to_have_count(1)
    assert arbol(base, "alumnos/profe1/est1") is None
    foto(page, "estudiantes-1366")

    pestana(page, "Tareas")
    expect(page.locator("#p-tareas h2").first).to_be_visible()
    expect(page.locator("#p-estudiantes")).to_be_hidden()
    ctx.close()

    # teléfono
    ctx = tn.contexto(browser, base, PROFE, ancho=390, alto=844, movil=True)
    page = ctx.new_page()
    page.goto(base + "/panel.html#estudiantes")
    expect(page.locator("[data-alumno]")).to_have_count(1)
    sin_desborde(page, "estudiantes 390")
    tn.sin_emojis(page, "estudiantes 390")
    foto(page, "estudiantes-390")
    ctx.close()


def con_google(ctx, cuenta):
    """La próxima «Entrar con Google» de este contexto entra con `cuenta` (firebase-falso.js)."""
    import json
    ctx.add_init_script("sessionStorage.setItem('__fb_google', " + json.dumps(json.dumps(cuenta)) + ")")


def tu_profe(page):
    expect(page.locator("[data-perfil]")).to_be_visible()
    page.goto(page.url.split("/estudiantes.html")[0] + "/estudiantes.html?perfil=1&v=cuenta")
    expect(page.locator("[data-perfil]")).to_contain_text(re.compile(r"Tu profe\s*Ana Gómez"))


def unirse(browser, base):
    """Tarea 4 · unirse con la invitación y perfil base. El nombre del profe está en «Mi cuenta» (perfil por vistas, 20-dic-2026)."""
    semilla(base, invitaciones={COD: {"profe": "profe1", "nombreProfe": "Ana Gómez", "creada": 1764000000000}},
            invitacionDe={"profe1": COD})
    ctx = tn.contexto(browser, base, ancho=390, alto=844, movil=True)
    con_google(ctx, EST)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?invita=" + COD)
    boton = page.get_by_role("button", name="Entrar con Google para unirte a la clase de Ana Gómez")
    expect(boton).to_be_visible()
    sin_desborde(page, "invitación 390")
    foto(page, "invitacion-390")
    boton.click()
    expect(page.locator("[data-perfil]")).to_contain_text("Valentina")
    assert arbol(base, "alumnos/profe1/est1/nombre") == "Valentina Ríos"
    assert "invita=" not in page.url, page.url
    tu_profe(page)
    sin_desborde(page, "perfil 390")
    foto(page, "perfil-base-390")
    # al volver sin parámetros, el perfil
    page.goto(base + "/estudiantes.html")
    tu_profe(page)
    # la práctica sigue a mano
    page.goto(base + "/estudiantes.html?t=a1-en-el-cafe")
    expect(page.locator(".pr-practica[data-fase='inicio']")).to_be_visible()
    ctx.close()

    # código viejo: un mensaje claro y nada más
    ctx = tn.contexto(browser, base)
    con_google(ctx, EST)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?invita=" + VIEJO)
    expect(page.locator("h1")).to_contain_text("Este enlace ya no sirve")
    assert page.get_by_role("button", name=re.compile("Google")).count() == 0
    sin_desborde(page, "invitación vencida 1366")
    ctx.close()

    # sin invitación y sin sesión: la página de repaso de siempre
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    expect(page.locator("#pr-app h1")).to_be_visible()
    assert page.locator("[data-perfil]").count() == 0
    ctx.close()

    # el profe crea un enlace nuevo: quien ya se unió y abre el viejo sigue viendo su perfil
    t = tn.api(base, "arbol")
    t["invitaciones"] = {"new111new111": {"profe": "profe1", "nombreProfe": "Ana Gómez", "creada": 1764000000001}}
    t["invitacionDe"] = {"profe1": "new111new111"}
    tn.api(base, "semilla", {"arbol": t})
    ctx = tn.contexto(browser, base, EST)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?invita=" + COD)
    expect(page.locator("[data-perfil-aviso]")).to_contain_text("Ese enlace ya no sirve")
    tu_profe(page)
    ctx.close()

    # otro dispositivo, sin la pista guardada: «Mi perfil» → entrar con Google → su perfil
    ctx = tn.contexto(browser, base)
    con_google(ctx, EST)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    expect(page.locator("#pr-app h1")).to_be_visible()
    page.locator("[data-perfil-link]").first.click()   # «Inicio» de la fila del estudiante (antes «Mi perfil»)
    page.get_by_role("button", name=re.compile("Entrar con Google")).click()
    tu_profe(page)
    ctx.close()


ALUMNOS = {"est1": {"nombre": "Valentina Ríos", "unido": 1764000000000},
           "est2": {"nombre": "Bruno", "unido": 1764000000001},
           "est3": {"nombre": "Ángela", "unido": 1764000000002}}
CLAVE = "k" * 44


def ficha(browser, base):
    """Tarea 6 · ficha del estudiante y notas privadas."""
    semilla(base, alumnos={"profe1": {"est1": dict(ALUMNOS["est1"], nivel="A2"), "est2": ALUMNOS["est2"]}},
            clases={"profe1": {
                "c000000001": {"inicio": 1764000000000, "zona": "America/Bogota", "tablero": "a1-en-el-cafe", "estudiantes": {"est1": True}, "hecha": True, "nota": "Bien"},
                "c000000002": {"inicio": 1796000000000, "zona": "America/Bogota", "tablero": "a2-en-el-medico", "estudiantes": {"est1": True}}}},
            tareasPorProfe={"profe1": {"t000000001": True, "t000000002": True}},
            tareas={"t000000001": {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": 1764000000000,
                                   "entregas": {"est1": {"nombre": "Vale", "clave": "vale", "fecha": 1764100000000, "puntaje": {"aciertos": 7, "total": 8}, "lengua": "es",
                                                         "ejercicios": {"0": {"tipo": "elige", "aciertos": 4, "total": 4}, "1": {"tipo": "completa", "aciertos": 3, "total": 4}}}}},
                    "t000000002": {"dueno": "profe1", "tablero": "a2-en-el-medico", "creada": 1764200000000,
                                   "entregas": {"est1": {"nombre": "Vale", "clave": "vale", "fecha": 1764300000000, "puntaje": {"aciertos": 5, "total": 8}, "lengua": "es",
                                                         "ejercicios": {"0": {"tipo": "completa", "aciertos": 1, "total": 4}}}}}})
    ctx = tn.contexto(browser, base, PROFE)
    page = ctx.new_page()
    page.goto(base + "/panel.html#estudiantes")
    page.get_by_role("button", name="Ver la ficha de Valentina Ríos").click()
    f = page.locator("[data-ficha]")
    expect(f.locator("h2").first).to_have_text("Valentina Ríos")
    # Resumen (revisión del 20-dic-2026): última clase y lo pendiente de revisar
    expect(f.locator("[data-fi-ultima]")).to_contain_text("En el café")
    pend = f.locator("[data-fi-pendientes]")
    expect(pend).to_contain_text("En el café")
    expect(pend).to_contain_text("En el médico")
    sin_desborde(page, "ficha 1366")
    foto(page, "ficha-1366")
    # Historial: la clase y las dos tareas, con su porcentaje
    f.get_by_role("tab", name="Historial").click()
    hi = f.locator("[data-fi-historial]")
    expect(hi.locator(".hi__fila")).to_have_count(3)
    expect(hi).to_contain_text("88 %")
    expect(hi).to_contain_text("63 %")
    # Progreso: cifras y contenidos (A2 y A1)
    f.get_by_role("tab", name="Progreso").click()
    expect(f).to_contain_text("2/2")
    expect(f).to_contain_text("75 %")
    expect(f.locator("[data-fi-contenidos]")).to_contain_text("En el médico")
    expect(f.locator("[data-fi-contenidos]")).to_contain_text("En el café")
    # Notas privadas: se guardan solas
    f.get_by_role("tab", name="Notas").click()
    f.get_by_label("Dificultades").fill("Le cuesta el pretérito.")
    for _ in range(30):
        if (arbol(base, "fichaNotas/profe1/est1") or {}).get("dificultades") == "Le cuesta el pretérito.":
            break
        page.wait_for_timeout(200)
    assert (arbol(base, "fichaNotas/profe1/est1") or {}).get("dificultades") == "Le cuesta el pretérito.", arbol(base, "fichaNotas")
    sin_desborde(page, "ficha notas 1366")

    # «Dejarlo de tarea» lleva a Tareas › Crear tarea con el estudiante puesto: la tarea va dirigida a él
    page.goto(base + "/panel.html#tareas")
    page.locator("#tv-crear").click()
    form = page.locator("[data-te-nueva]")
    form.get_by_label("Estudiante").select_option("est1")
    form.get_by_label("Tablero de la tarea").select_option(index=1)
    form.locator("button[type='submit']").click()
    expect(page.locator("[data-aviso]")).to_contain_text("Tarea creada")
    nuevas = [c for c, t in (arbol(base, "tareas") or {}).items() if t.get("para") == "est1"]
    assert len(nuevas) == 1, arbol(base, "tareas")
    assert arbol(base, "tareasPorProfe/profe1/" + nuevas[0]) is True
    assert arbol(base, "tareasDe/est1/" + nuevas[0]) is True, "el estudiante la encuentra en su perfil"
    assert page.evaluate("navigator.clipboard.readText()").endswith("&tarea=" + nuevas[0])

    # la nota sigue al recargar
    # se espera a que el guardado de la tarea termine (la lista muestra la nueva) antes de ir a la ficha
    expect(page.locator("[data-te-vista], .te-vista").first).to_be_visible()
    page.goto(base + "/panel.html#e=est1/notas")
    expect(page.locator("[data-ficha]")).to_be_visible()
    page.reload()
    page.wait_for_url("**#e=est1/notas")
    expect(page.locator("[data-ficha]").get_by_label("Dificultades")).to_have_value("Le cuesta el pretérito.")
    # sin entregas ni clases: primeros pasos, sin gráficos vacíos
    page.goto(base + "/panel.html#e=est2")
    expect(page.locator("[data-ficha] h2").first).to_have_text("Bruno")
    assert page.locator("[data-ficha] figure[data-graf]").count() == 0, "gráficos vacíos"

    # Arley, 21-dic: al volver de editar un estudiante la lista quedaba sin responder hasta recargar.
    # Editar desde el menú ⋯ (con una puesta al día mientras la ventana está abierta), guardar, volver por la ruta
    # y abrir la ficha de OTRO estudiante con un clic real.
    page.goto(base + "/panel.html#e=est1")
    f = page.locator("[data-ficha]")
    expect(f.locator("h2").first).to_have_text("Valentina Ríos")
    f.locator(".fmenu__btn").click()
    f.get_by_role("menuitem", name="Editar estudiante").click()
    dlg = page.locator("dialog[open]")
    expect(dlg).to_be_visible()
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    dlg.locator("#ed-nivel").select_option("B1")
    dlg.locator(".btn--primary").click()
    expect(page.locator("dialog[open]")).to_have_count(0)
    expect(page.locator("[data-aviso]")).to_contain_text("Guardado")
    assert (arbol(base, "alumnos/profe1/est1") or {}).get("nivel") == "B1", arbol(base, "alumnos/profe1")
    f.get_by_role("link", name="Estudiantes").first.click()
    page.wait_for_url("**#estudiantes")
    boton = page.get_by_role("button", name="Ver la ficha de Bruno")
    expect(boton).to_be_visible()
    encima = page.evaluate("""() => { const b = [...document.querySelectorAll('button')].find(x => x.getAttribute('aria-label') === 'Ver la ficha de Bruno');
        const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!e && b.contains(e); }""")
    assert encima, "la lista no recibe clics tras editar"
    boton.click()
    expect(page.locator("[data-ficha] h2").first).to_have_text("Bruno")
    prep = page.locator('[data-fi-principal="preparar"]')

    # El flujo completo de preparar, asignar y cambiar (sexta auditoría) se prueba en aud6_navegador.py
    expect(prep).to_have_count(1)
    ctx.close()

    ctx = tn.contexto(browser, base, PROFE, ancho=390, alto=844, movil=True)
    page = ctx.new_page()
    page.goto(base + "/panel.html#e=est1")
    expect(page.locator("[data-ficha]")).to_be_visible()
    sin_desborde(page, "ficha 390")
    foto(page, "ficha-390")
    ctx.close()


def perfil(browser, base):
    """Tarea 7 · perfil completo del estudiante."""
    EST2 = {"uid": "est2", "isAnonymous": False, "provider": "google.com", "email": "bru@ejemplo.co", "displayName": "Bruno"}
    entrega = {"nombre": "Vale", "clave": "vale", "fecha": 1795200000000, "puntaje": {"aciertos": 5, "total": 6}, "lengua": "es"}
    # clases futuras siempre a las 23:00 UTC (18:00 en Bogotá, 20:00 en São Paulo); con fechas fijas la prueba caducaba
    base_ = datetime.now(timezone.utc).replace(hour=23, minute=0, second=0, microsecond=0) + timedelta(days=40)
    PROX1, PROX2 = int(base_.timestamp() * 1000), int((base_ + timedelta(days=5)).timestamp() * 1000)
    semilla(base,
            alumnos={"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1}, "est2": {"nombre": "Bruno", "unido": 2}},
                     "profe2": {"est1": {"nombre": "Valentina Ríos", "unido": 1}}},
            estudiantes={"est1": {"nombre": "Valentina Ríos", "creado": 1, "profes": {"profe1": "Ana Gómez", "profe2": "Bea"}},
                         "est2": {"nombre": "Bruno", "creado": 2, "profes": {"profe1": "Ana Gómez"}}},
            clases={"profe1": {"c000000001": {"inicio": PROX1, "zona": "America/Bogota", "tablero": "a1-en-el-cafe", "estudiantes": {"est1": True}, "sala": "sala000001"},
                               "c000000003": {"inicio": 1795186800000, "zona": "America/Bogota", "tablero": "a2-en-el-medico", "estudiantes": {"est1": True}, "hecha": True}},
                    "profe2": {"c000000002": {"inicio": PROX2, "zona": "America/Sao_Paulo", "tablero": "b1-la-entrevista", "estudiantes": {"est1": True}}}},
            clasesDe={"est1": {"profe1": {"c000000001": True, "c000000003": True}, "profe2": {"c000000002": True}}},
            # auditoría de acceso 5.1: «Entrar a la clase» solo si la sala sigue abierta (dueño, sin cerrar, menos de 12 h)
            salas={"sala000001": {"dueno": "profe1", "creada": int(datetime.now(timezone.utc).timestamp() * 1000)}},
            tareas={"t000000001": {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": 5, "para": "est1"},
                    "t000000002": {"dueno": "profe2", "tablero": "a2-en-el-medico", "creada": 6, "para": "est1", "entregas": {"est1": entrega},
                                   # rúbrica de la misión (24-dic-2026): criterios, frase marcada y próximo paso, sin texto del profe
                                   "comentario": {"fecha": 7, "rubrica": {"m": {"enc": 3, "her": 2, "imp": 1}}, "frases": ["Ayer me duele la cabeza."], "paso": "a"}}},
            tareasDe={"est1": {"t000000001": True, "t000000002": True}})
    ctx = tn.contexto(browser, base, EST, zona="America/Sao_Paulo")
    ctx.add_init_script("localStorage.setItem('la-estudiante', 'est1')")
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    p = page.locator("[data-perfil]")
    proxima = p.locator("[data-pf-proxima]")
    expect(proxima).to_contain_text("En el café")
    expect(proxima).to_contain_text("20:00")          # 18:00 en Bogotá = 20:00 en São Paulo
    expect(proxima).to_contain_text("Ana Gómez")
    entrar = p.get_by_role("link", name=re.compile("Entrar a la clase"))
    expect(entrar).to_have_count(1)   # la sala abierta va arriba (auditoría de acceso 5.1); la tarjeta no repite el botón
    assert entrar.get_attribute("href").endswith("a1-en-el-cafe.html?sala=sala000001"), entrar.get_attribute("href")
    expect(p.locator("[data-pf-clases]")).to_contain_text("Bea")
    pend = p.locator("[data-pf-tarea='t000000001']")
    expect(pend.get_by_role("link")).to_have_attribute("href", re.compile(r"estudiantes\.html\?t=a1-en-el-cafe&tarea=t000000001$"))
    sin_desborde(page, "perfil 1366")
    foto(page, "perfil-1366")
    # perfil en cuatro vistas (20-dic-2026): Inicio · Mis tareas · Practicar · Mi progreso, y Mi cuenta
    page.locator(".pr-nav [data-pf-v=tareas]").click()
    expect(page).to_have_url(re.compile(r"perfil=1&v=tareas$"))
    expect(page.locator(".pr-nav [data-pf-v=tareas]")).to_have_attribute("aria-current", "page")
    expect(p.locator("[data-pf-tareas] [data-pf-tarea='t000000002']")).to_contain_text("5/6")
    # lo que lee de la rúbrica: una frase por criterio valorado, la frase marcada, el próximo paso y los puntos al final
    com = p.locator("[data-pf-tarea='t000000002'] [data-pf-com]")
    expect(com.locator("[data-pf-crit]")).to_have_count(3)                      # «Se entiende» quedó sin valorar: no sale
    expect(com.locator("[data-pf-crit='her']")).to_contain_text("Casi")
    expect(com.locator("[data-pf-crit='her']")).to_contain_text("algunas formas todavía no salen bien")
    expect(com.locator("[data-pf-marca] q")).to_have_text("Ayer me duele la cabeza.")
    expect(com.locator("[data-pf-paso]")).to_contain_text("Reescribe la frase marcada")
    expect(com.locator("[data-pf-puntos]")).to_have_text("Puntos: 6 de 9")
    assert com.evaluate("e => e.lastElementChild.hasAttribute('data-pf-puntos')"), "los puntos van al final"
    sin_desborde(page, "mis tareas 1366")
    foto(page, "rubrica-estudiante-1366")
    page.locator(".pr-nav [data-pf-v=progreso]").click()
    visto = p.locator("[data-pf-vistos]").get_by_role("link", name=re.compile("En el médico"))
    expect(visto).to_have_attribute("href", re.compile(r"estudiantes\.html\?t=a2-en-el-medico$"))
    expect(p.locator("[data-pf-cifras]")).to_be_visible()
    sin_desborde(page, "progreso 1366")
    page.go_back()
    expect(p.locator("[data-pf-tareas]")).to_be_visible()
    page.locator(".pr-nav [data-pf-v=cuenta]").click()

    # dejar a un profe, con confirmación
    bea = p.locator("[data-pf-profe='profe2']")
    bea.get_by_role("button", name=re.compile("Dejar a este profe")).click()
    expect(bea).to_contain_text("Dejarás de ver sus clases")
    bea.get_by_role("button", name="Cancelar").click()
    assert arbol(base, "alumnos/profe2/est1") is not None
    bea.get_by_role("button", name=re.compile("Dejar a este profe")).click()
    bea.get_by_role("button", name=re.compile("Sí, dejar")).click()
    expect(p.locator("[data-pf-profe='profe2']")).to_have_count(0)
    page.locator(".pr-nav [data-pf-v=inicio]").click()
    expect(p.locator("[data-pf-clases]")).not_to_contain_text("Bea")
    assert arbol(base, "alumnos/profe2/est1") is None
    ctx.close()

    # sin clases
    ctx = tn.contexto(browser, base, EST2, ancho=390, alto=844, movil=True)
    ctx.add_init_script("localStorage.setItem('la-estudiante', 'est2')")
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    expect(page.locator("[data-pf-practica]")).to_be_visible()   # sin tareas ni tablero en curso: una recomendación
    expect(page.locator("[data-pf-clases]")).to_have_count(0)   # Preply agenda: sin clases no hay sección
    page.locator(".pf-vistas [data-pf-v=progreso]").click()
    expect(page.locator("[data-pf-cifras]")).to_be_visible()
    sin_desborde(page, "perfil sin clases 390")
    ctx.close()
    ctx = tn.contexto(browser, base, EST, ancho=390, alto=844, movil=True)
    ctx.add_init_script("localStorage.setItem('la-estudiante', 'est1')")
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    expect(page.locator("[data-pf-proxima]")).to_be_visible()
    sin_desborde(page, "perfil 390")
    foto(page, "perfil-390")
    ctx.close()


def errores_y_avance(browser, base):
    """Tareas por corregir con todos sus errores (también la entrega sin cuenta con su mismo nombre) y lo que era
    «Avance»: el filtro de tableros sin terminar y el progreso de la ficha (revisión del 20-dic-2026)."""
    semilla(base, alumnos={"profe1": {"est1": dict(ALUMNOS["est1"], nivel="A2"), "est2": ALUMNOS["est2"],
                                      "m000000001": {"nombre": "Ángela Ruiz", "unido": 1764000000003, "manual": True}}},
            avance={"profe1": {"est1": {"a1-en-el-cafe": {"t": 1764500000000, "paso": 6, "de": 6},
                                        "a2-en-el-medico": {"t": 1764600000000, "paso": 2, "de": 7}}}},
            tareasPorProfe={"profe1": {"t000000001": True, "t000000002": True}},
            tareas={"t000000001": {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": 1764000000000, "para": "est1",
                                   "entregas": {"est1": {"nombre": "Vale", "fecha": 1764100000000, "puntaje": {"aciertos": 6, "total": 8}, "lengua": "es",
                                                         "errores": {"0": {"p": "Ayer yo ___ al cine.", "escrito": "va", "correcto": "fui"},
                                                                     "1": {"escrito": "comí", "correcto": "comió"}},
                                                         "reto": "Me gusta el café."}}},
                    "t000000002": {"dueno": "profe1", "tablero": "a2-en-el-medico", "creada": 1764200000000,
                                   "entregas": {"anon9": {"nombre": "angela ruiz", "fecha": 1764300000000, "puntaje": {"aciertos": 3, "total": 4}, "lengua": "es",
                                                          "errores": {"0": {"escrito": "tenido", "correcto": "tuve"}}}}}})
    ctx = tn.contexto(browser, base, PROFE)
    page = ctx.new_page()
    page.goto(base + "/panel.html#tareas")
    expect(page.locator('.nav__links a[data-fila="tareas"]')).to_have_attribute("aria-current", "page")
    # «Por corregir» (revisión del 20-dic-2026): cada entrega con sus errores y el reto
    corr = page.locator("[data-tv='corregir']")
    vale = corr.locator("[data-corr='t000000001']")
    expect(vale).to_contain_text("Valentina Ríos")
    expect(vale).to_contain_text("Ayer yo ___ al cine.")
    expect(vale).to_contain_text("fui")
    expect(vale).to_contain_text("comió")
    expect(vale).to_contain_text("Me gusta el café.")
    angela = corr.locator("[data-corr='t000000002']")
    expect(angela).to_contain_text("Ángela Ruiz")   # entregó sin cuenta, con su mismo nombre
    expect(angela).to_contain_text("tuve")
    sin_desborde(page, "tareas 1366")
    foto(page, "tareas-1366")

    # Auditoría del 23-dic: la corrección usa los estados comunes de guardado junto al botón.
    # Sin red: «Pendiente de conexión» (no se pierde lo escrito); al volver la red se guarda y queda la corrección hecha.
    fc = vale.locator("form[data-com]")
    if not fc.is_visible():
        vale.locator("details.tk__plegar > summary").click()
    # Rúbrica de la misión (24-dic-2026): se corrige con toques; el mensaje escrito queda plegado y es opcional
    expect(fc.locator("[data-rub-bloque]")).to_be_visible()
    assert not fc.locator("textarea").first.is_visible(), "con texto, el mensaje libre va plegado"
    for k, n in (("enc", 3), ("her", 2), ("ent", 3), ("imp", 1)):
        fc.locator(f"[data-crit='{k}'] .rub2__op").nth(n - 1).click()
    expect(fc.locator("[data-rub-puntos]")).to_have_text("Puntos: 9 de 12")
    expect(fc.locator(".rub2__paso[aria-pressed='true']")).to_have_attribute("data-paso", "b")   # imprevisto sin resolver
    fc.locator("[data-crit='imp'] .rub2__op").nth(0).click()                                     # segundo toque: lo quita
    expect(fc.locator("[data-rub-puntos]")).to_have_text("Puntos: 8 de 9")
    fc.locator("[data-crit='imp'] .rub2__op").nth(0).click()
    frases = vale.locator(".tk__reto .rub2__frase")
    assert frases.count() >= 1, "el texto del estudiante se parte en frases que se tocan"
    frases.first.click()
    expect(fc.locator(".rub2__paso[aria-pressed='true']")).to_have_attribute("data-paso", "a")   # con frase marcada: reescribirla
    expect(fc.locator("[data-paso-texto]")).to_contain_text("Reescribe la frase marcada")           # a la vista sin abrir la lista
    assert not fc.locator(".rub2__pasos").is_visible(), "la lista de pasos va plegada"
    fc.locator("details.rub2__prox > summary").click()
    expect(fc.locator(".rub2__paso[aria-pressed='true'] em")).to_have_text("Sugerido")
    fc.locator(".rub2__paso[data-paso='a']").click()
    assert not fc.locator(".rub2__pasos").is_visible(), "al elegir un paso, la lista se cierra"
    frase_marcada = frases.first.inner_text()
    page.reload(); page.wait_for_timeout(900)                                                    # el borrador sobrevive a recargar
    expect(fc.locator("[data-crit='her'] input:checked")).to_have_value("2")
    expect(vale.locator(".tk__reto .rub2__frase[aria-pressed='true']")).to_have_count(1)
    fc.locator("details.rub2__msj > summary").click()
    fc.locator("textarea").first.fill("Muy bien el reto. Revisa «fui».")
    page.evaluate("window.__fbRed(false)")
    fc.locator("button[type='submit']").click()
    est = fc.locator(".guardado")
    expect(est).to_have_attribute("data-estado", "cola", timeout=9000)
    expect(est).to_contain_text("Pendiente de conexión")
    page.evaluate("window.__fbRed(true)")
    expect(vale.locator("form[data-com]")).to_have_count(0, timeout=9000)
    expect(vale).to_contain_text("Muy bien el reto. Revisa «fui».")
    import json as _json
    assert "Muy bien el reto" in _json.dumps(arbol(base, "tareas/t000000001"), ensure_ascii=False), "la corrección llegó a la base"
    com = arbol(base, "tareas/t000000001/comentario")
    assert com["rubrica"] == {"m": {"enc": 3, "her": 2, "ent": 3, "imp": 1}}, com
    marcadas = com["frases"] if isinstance(com["frases"], list) else list(com["frases"].values())
    assert com["paso"] == "a" and marcadas == [frase_marcada], com
    expect(vale.locator("[data-com-puntos]")).to_have_text("Puntos: 9 de 12")
    expect(vale.locator("[data-com-paso]")).to_contain_text("Reescribe la frase marcada")
    expect(vale.locator(".tk__reto .rub2__frase[aria-pressed='true']")).to_be_disabled()
    # 24-dic-2026: con cuenta unida, el aviso dice que el estudiante la ve; las pestañas cuentan al momento
    expect(vale.locator("[data-com-hecho] .tk__h")).to_have_text("Corrección enviada: tu estudiante la ve en su perfil.")
    assert vale.locator("[data-com-enlace]").count() == 0
    expect(page.locator("#tv-corregir .seg__n")).to_have_text("1")
    expect(page.locator("#tv-revisadas .seg__n")).to_have_text("1")
    # sin cuenta unida no puede leerla todavía: el aviso lo dice y deja su enlace personal a un clic
    fa = angela.locator("form[data-com]")
    if not fa.is_visible():
        angela.locator("details.tk__plegar > summary").click()
    if not fa.locator("textarea").first.is_visible():
        fa.locator("details.rub2__msj > summary").click()
    fa.locator("textarea").first.fill("Revisa «tuve».")
    fa.locator("button[type='submit']").click()
    expect(angela.locator("[data-com-hecho] .tk__h")).to_contain_text("Ángela Ruiz todavía no entra con su enlace")
    expect(page.locator("#tv-corregir .seg__n")).to_have_text("0")
    expect(page.locator("#tv-revisadas .seg__n")).to_have_text("2")
    angela.get_by_role("button", name="Copiar su enlace").click()
    expect(page.locator("[data-aviso]")).to_contain_text("copiado")
    if browser.browser_type.name == "chromium":
        assert re.search(r"/estudiantes\.html\?enlace=[0-9a-z]{16}$", page.evaluate("navigator.clipboard.readText()"))
    sin_desborde(page, "corrección sin cuenta 1366")

    # lo que era «Avance»: el filtro «Tablero sin terminar» de Estudiantes y el progreso de la ficha
    page.goto(base + "/panel.html#avance")
    expect(page.locator('.nav__links a[data-fila="estudiantes"]')).to_have_attribute("aria-current", "page")
    expect(page.locator("[data-alumno='est1']")).to_be_visible()
    expect(page.locator("[data-alumno]")).to_have_count(1)   # solo quien tiene un tablero a medias
    page.goto(base + "/panel.html#e=est1/progreso")
    cont = page.locator("[data-fi-contenidos]")
    expect(cont).to_contain_text("En el café")
    expect(cont).to_contain_text("En el médico")
    sin_desborde(page, "progreso 1366")
    foto(page, "ficha-progreso-1366")
    ctx.close()

    for ancho, alto, n in ((390, 844, "390"), (820, 1180, "tablet")):
        ctx = tn.contexto(browser, base, PROFE, ancho=ancho, alto=alto, movil=True)
        page = ctx.new_page()
        for h_ in ("#e=est1", "#tareas", "#estudiantes"):
            page.goto(base + "/panel.html" + h_)
            page.wait_for_timeout(700)
            sin_desborde(page, h_ + " " + n)
            foto(page, "m" + n + h_.replace("#", "-").replace("=", ""))
        ctx.close()


def repaso(browser, base):
    """Paso 6 de la revisión (20-dic-2026): repaso con los errores reales de sus tareas; se guarda en estudiantes/<uid>/repaso."""
    errs = [{"p": "___ de Brasil.", "escrito": "Yo soy", "correcto": "Soy"}, {"p": "¿Me regala un tinto, ___?", "escrito": "", "correcto": "por favor"},
            {"p": "Ella ___ médica.", "escrito": "está", "correcto": "es"}]
    ent = {"nombre": "Vale", "clave": "vale", "fecha": 1795100000000, "puntaje": {"aciertos": 5, "total": 8}, "lengua": "es", "errores": errs}
    semilla(base,
            alumnos={"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1}}},
            estudiantes={"est1": {"nombre": "Valentina Ríos", "creado": 1, "profes": {"profe1": "Ana Gómez"}}},
            tareas={"t000000001": {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": 5, "para": "est1", "entregas": {"est1": ent}}},
            tareasDe={"est1": {"t000000001": True}})
    ctx = tn.contexto(browser, base, EST)
    ctx.add_init_script("localStorage.setItem('la-estudiante', 'est1')")
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html?perfil=1")
    expect(page.locator("[data-pf-vista=inicio]")).to_contain_text("Tienes 3 errores para repasar hoy")
    page.get_by_role("link", name="Repasar mis errores").click()
    expect(page.locator(".pr-nav [data-practicar-link]")).to_have_attribute("aria-current", "page")
    page.locator(".pf-rep__op", has_text=re.compile("^Soy$")).click()          # su respuesta de entonces frente a la correcta
    expect(page.locator(".pf-rep__estado")).to_have_text("Correcto.")
    page.get_by_role("button", name="Siguiente").click()
    page.locator(".pf-rep__campo").fill("por favor"); page.keyboard.press("Enter")   # sin respuesta guardada: se escribe
    expect(page.locator(".pf-rep__estado")).to_have_text("Correcto.")
    page.get_by_role("button", name="Siguiente").click()
    page.locator(".pf-rep__op", has_text=re.compile("^está$")).click()
    expect(page.locator(".pf-rep__estado")).to_have_text("Era: es")
    expect(page.locator(".pf-rep__op", has_text=re.compile("^es$"))).to_have_attribute("data-r", "bien")
    page.get_by_role("button", name="Siguiente").click()
    expect(page.locator("[data-pf-repaso=fin]")).to_contain_text("Acertaste 2 de 3")
    rep = arbol(base, "estudiantes/est1/repaso")
    assert len(rep) == 3 and sorted(v["n"] for v in rep.values()) == [0, 1, 1], rep
    page.reload()   # el mismo día solo vuelve el que falló
    expect(page.locator(".pf-rep__paso")).to_contain_text("1 de 1")
    sin_desborde(page, "repaso 1366")
    ctx.close()


def main():
    global CAPTURAS
    if "--capturas" in sys.argv:
        CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1]); CAPTURAS.mkdir(parents=True, exist_ok=True)
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)
            estudiantes(browser, base)
            unirse(browser, base)
            ficha(browser, base)
            errores_y_avance(browser, base)
            perfil(browser, base)
            repaso(browser, base)
            browser.close()
        print("OK · espacio del profe y perfil del estudiante")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
