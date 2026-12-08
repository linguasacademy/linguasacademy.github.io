#!/usr/bin/env python3
"""Prueba de navegador del espacio del profe (panel.html) y del perfil del estudiante (estudiantes.html).

Uso: python3 tests/e2e/espacio_navegador.py [--capturas /tmp/espacio-capturas]
Levanta helpers/rtdb-servidor.mjs (emula Realtime Database con database.rules.json) y sustituye el
SDK de Firebase por helpers/firebase-falso.js. Crece con cada tarea del plan:
  estudiantes()  invitación, lista vacía, idioma y nivel, quitar con confirmación (Tarea 3)
  unirse()       el estudiante abre la invitación, entra con Google y ve a su profe (Tarea 4)
  agenda()       grupos; clase individual, de dos y de grupo; orden; abrir; marcar como hecha (Tarea 5)
  ficha()        próximas, hechas, entregas con puntaje, nota privada que sigue al recargar, tarea dirigida (Tarea 6)
  perfil()       próxima clase en hora local, «Entrar a la clase» solo con sala, tareas, tableros vistos,
                 dejar a un profe con confirmación, sin clases (Tarea 7)
Sin desborde a 390 y 1366. Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import re
import sys
from datetime import date, datetime, timedelta, timezone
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
    tab = page.get_by_role("tab", name=nombre)
    tab.click()
    expect(tab).to_have_attribute("aria-selected", "true")


def estudiantes(browser, base):
    """Tarea 3 · invitación y lista de estudiantes."""
    semilla(base)
    ctx = tn.contexto(browser, base, PROFE)
    page = ctx.new_page()
    page.goto(base + "/panel.html")
    expect(page.get_by_role("tab", name="Estudiantes")).to_have_attribute("aria-selected", "true")
    url = page.locator("[data-inv-url]")
    expect(url).to_contain_text("estudiantes.html?invita=")
    codigo = arbol(base, "invitacionDe/profe1")
    assert re.fullmatch(r"[0-9a-z]{12}", codigo or ""), codigo
    expect(page.locator("[data-al-vacio]")).to_contain_text("Comparte tu enlace para que tus estudiantes se unan")
    page.get_by_role("button", name="Copiar enlace").click()
    expect(page.locator("[data-aviso]")).to_contain_text("Enlace copiado")
    assert page.evaluate("navigator.clipboard.readText()") == base + "/estudiantes.html?invita=" + codigo
    sin_desborde(page, "estudiantes vacío 1366")
    foto(page, "estudiantes-vacio-1366")

    # enlace nuevo: pide confirmación y el viejo deja de servir
    page.get_by_role("button", name="Crear un enlace nuevo").click()
    dlg = page.locator("#dlg-confirmar")
    expect(dlg).to_be_visible()
    expect(dlg).to_contain_text("dejará de servir")
    dlg.locator("[data-si]").click()
    expect(page.locator("[data-aviso]")).to_contain_text("Enlace nuevo")
    nuevo = arbol(base, "invitacionDe/profe1")
    assert nuevo != codigo and arbol(base, "invitaciones/" + codigo) is None
    expect(url).to_contain_text(nuevo)

    # dos estudiantes sembrados: nivel e idioma editables
    t = tn.api(base, "arbol")
    t["alumnos"] = {"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1764000000000, "idioma": "en", "nivel": "A2"},
                               "est2": {"nombre": LARGO, "unido": 1764100000000}}}
    tn.api(base, "semilla", {"arbol": t})
    page.reload()
    filas = page.locator("[data-alumno]")
    expect(filas).to_have_count(2)
    expect(filas.nth(0)).to_contain_text(LARGO[:20])  # «Maximiliano» antes que «Valentina»
    val = page.locator("[data-alumno='est1']")
    val.get_by_label("Nivel").select_option("B1")
    expect(page.locator("[data-aviso]")).to_contain_text("Guardado")
    esperar(page, base, "alumnos/profe1/est1/nivel", "B1")
    val.get_by_label("Idioma").select_option("pt")
    esperar(page, base, "alumnos/profe1/est1/idioma", "pt")
    sin_desborde(page, "estudiantes con nombre largo 1366")
    foto(page, "estudiantes-1366")

    # quitar: cancelar no cambia nada; confirmar lo saca
    val.get_by_role("button", name=re.compile("Quitar")).click()
    expect(dlg).to_be_visible()
    expect(dlg).to_contain_text("Valentina Ríos")
    dlg.locator("[data-no]").click()
    expect(dlg).to_be_hidden()
    assert arbol(base, "alumnos/profe1/est1") is not None
    val.get_by_role("button", name=re.compile("Quitar")).click()
    dlg.locator("[data-si]").click()
    expect(page.locator("[data-alumno]")).to_have_count(1)
    assert arbol(base, "alumnos/profe1/est1") is None

    # las tareas siguen en su pestaña
    pestana(page, "Tareas")
    expect(page.locator("#p-tareas h2").first).to_be_visible()
    expect(page.locator("#p-estudiantes")).to_be_hidden()
    ctx.close()

    # teléfono
    ctx = tn.contexto(browser, base, PROFE, ancho=390, alto=844, movil=True)
    page = ctx.new_page()
    page.goto(base + "/panel.html")
    expect(page.locator("[data-alumno]")).to_have_count(1)
    sin_desborde(page, "estudiantes 390")
    tn.sin_emojis(page, "estudiantes 390")
    foto(page, "estudiantes-390")
    ctx.close()


def con_google(ctx, cuenta):
    """La próxima «Entrar con Google» de este contexto entra con `cuenta` (firebase-falso.js)."""
    import json
    ctx.add_init_script("sessionStorage.setItem('__fb_google', " + json.dumps(json.dumps(cuenta)) + ")")


def unirse(browser, base):
    """Tarea 4 · unirse con la invitación y perfil base."""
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
    expect(page.locator("[data-perfil]")).to_contain_text("Tu profe: Ana Gómez")
    expect(page.locator("h1")).to_contain_text("Valentina")
    assert arbol(base, "alumnos/profe1/est1/nombre") == "Valentina Ríos"
    assert "invita=" not in page.url, page.url
    sin_desborde(page, "perfil 390")
    foto(page, "perfil-base-390")
    # al volver sin parámetros, el perfil
    page.goto(base + "/estudiantes.html")
    expect(page.locator("[data-perfil]")).to_contain_text("Tu profe: Ana Gómez")
    # la práctica sigue a mano
    page.goto(base + "/estudiantes.html?t=a1-esta-es-mi-familia")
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
    expect(page.locator("[data-perfil]")).to_contain_text("Tu profe: Ana Gómez")
    expect(page.locator("[data-perfil-aviso]")).to_contain_text("Ese enlace ya no sirve")
    ctx.close()

    # otro dispositivo, sin la pista guardada: «Mi perfil» → entrar con Google → su perfil
    ctx = tn.contexto(browser, base)
    con_google(ctx, EST)
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    expect(page.locator("#pr-app h1")).to_be_visible()
    page.get_by_role("link", name="Mi perfil").click()
    page.get_by_role("button", name=re.compile("Entrar con Google")).click()
    expect(page.locator("[data-perfil]")).to_contain_text("Tu profe: Ana Gómez")
    ctx.close()


ALUMNOS = {"est1": {"nombre": "Valentina Ríos", "unido": 1764000000000},
           "est2": {"nombre": "Bruno", "unido": 1764000000001},
           "est3": {"nombre": "Ángela", "unido": 1764000000002}}
CLAVE = "k" * 44


def nueva_clase(page, fecha, hora, estudiantes=(), grupo=None):
    page.get_by_role("button", name="Nueva clase").click()
    f = page.locator("[data-ag-form]")
    expect(f).to_be_visible()
    f.get_by_label("Fecha").fill(fecha)
    f.get_by_label("Hora").fill(hora)
    f.get_by_label("Tablero").select_option("a1-mucho-gusto")
    if grupo:
        f.get_by_label("Un grupo").check()
        f.get_by_label("Grupo", exact=True).select_option(label=grupo)
    for n in estudiantes:
        f.get_by_label(n, exact=True).check()
    f.get_by_role("button", name="Guardar clase").click()
    expect(f).to_be_hidden()


def agenda(browser, base):
    """Tarea 5 · grupos y agenda de clases."""
    semilla(base, alumnos={"profe1": ALUMNOS}, claves={"a1-mucho-gusto": CLAVE})
    ctx = tn.contexto(browser, base, PROFE)
    page = ctx.new_page()
    page.goto(base + "/panel.html#agenda")
    expect(page.get_by_role("tab", name="Agenda")).to_have_attribute("aria-selected", "true")
    expect(page.locator("[data-ag-vacio]")).to_be_visible()

    # un grupo
    page.get_by_role("button", name="Nuevo grupo").click()
    g = page.locator("[data-gr-form]")
    g.get_by_label("Nombre del grupo").fill("Martes B1")
    g.get_by_label("Valentina Ríos", exact=True).check()
    g.get_by_label("Bruno", exact=True).check()
    g.get_by_role("button", name="Guardar grupo").click()
    expect(page.locator("[data-grupo]")).to_contain_text("Martes B1")
    expect(page.locator("[data-grupo]")).to_contain_text("2")

    # individual, de dos y de grupo; la agenda las ordena por fecha
    # fechas siempre futuras (con fechas fijas la prueba caducaba: la agenda rechaza horas pasadas)
    dia = lambda n: (date.today() + timedelta(days=n)).isoformat()
    nueva_clase(page, dia(4), "18:00", ["Ángela"])
    nueva_clase(page, dia(2), "09:30", ["Valentina Ríos", "Bruno"])
    nueva_clase(page, dia(3), "18:00", grupo="Martes B1")
    clases = page.locator("[data-clase]")
    expect(clases).to_have_count(3)
    expect(clases.nth(0)).to_contain_text("Bruno")
    expect(clases.nth(1)).to_contain_text("Martes B1")
    expect(clases.nth(2)).to_contain_text("Ángela")
    expect(clases.nth(0)).to_contain_text("Mucho gusto")
    expect(clases.nth(0)).to_contain_text("09:30")
    cs = arbol(base, "clases/profe1")
    grupo = [c for c in cs.values() if c.get("grupo")][0]
    assert set(grupo["estudiantes"]) == {"est1", "est2"}, grupo
    assert all(c["zona"] for c in cs.values())
    assert set(arbol(base, "clasesDe") or {}) == {"est1", "est2", "est3"}
    sin_desborde(page, "agenda 1366")
    foto(page, "agenda-1366")

    # marcar como hecha con nota
    clases.nth(2).get_by_role("button", name=re.compile("Marcar como hecha")).click()
    clases.nth(2).get_by_label(re.compile("Nota")).fill("Repasar los saludos formales.")
    clases.nth(2).get_by_role("button", name="Guardar").click()
    expect(page.locator("[data-clase-hecha]")).to_have_count(1)
    expect(page.locator("[data-clase-hecha]")).to_contain_text("Repasar los saludos formales.")
    hecha = [k for k, c in arbol(base, "clases/profe1").items() if c.get("hecha")]
    assert len(hecha) == 1, hecha
    assert "nota" not in arbol(base, "clases/profe1/" + hecha[0]), "la nota no vive en la clase (la leen los asistentes)"
    assert arbol(base, "notasClase/profe1/" + hecha[0]) == "Repasar los saludos formales."

    # abrir clase: la sala del tablero, guardada en la clase
    page.locator("[data-clase]").nth(0).get_by_role("button", name=re.compile("Abrir clase")).click()
    page.wait_for_url(re.compile(r"/a1-mucho-gusto\.html\?sala=[0-9a-z]{10}$"))
    sala = page.url.rsplit("=", 1)[1]
    assert any(c.get("sala") == sala for c in arbol(base, "clases/profe1").values())
    assert arbol(base, "salas/" + sala + "/dueno") == "profe1"
    ctx.close()

    ctx = tn.contexto(browser, base, PROFE, ancho=390, alto=844, movil=True)
    page = ctx.new_page()
    page.goto(base + "/panel.html#agenda")
    expect(page.locator("[data-clase]")).to_have_count(2)
    sin_desborde(page, "agenda 390")
    foto(page, "agenda-390")
    ctx.close()


def ficha(browser, base):
    """Tarea 6 · ficha del estudiante y notas privadas."""
    semilla(base, alumnos={"profe1": {"est1": dict(ALUMNOS["est1"], nivel="A2"), "est2": ALUMNOS["est2"]}},
            clases={"profe1": {
                "c000000001": {"inicio": 1764000000000, "zona": "America/Bogota", "tablero": "a1-mucho-gusto", "estudiantes": {"est1": True}, "hecha": True, "nota": "Bien"},
                "c000000002": {"inicio": 1796000000000, "zona": "America/Bogota", "tablero": "a2-me-lo-llevo", "estudiantes": {"est1": True}}}},
            tareasPorProfe={"profe1": {"t000000001": True, "t000000002": True}},
            tareas={"t000000001": {"dueno": "profe1", "tablero": "a1-mucho-gusto", "creada": 1764000000000,
                                   "entregas": {"est1": {"nombre": "Vale", "clave": "vale", "fecha": 1764100000000, "puntaje": {"aciertos": 7, "total": 8}, "lengua": "es",
                                                         "ejercicios": {"0": {"tipo": "elige", "aciertos": 4, "total": 4}, "1": {"tipo": "completa", "aciertos": 3, "total": 4}}}}},
                    "t000000002": {"dueno": "profe1", "tablero": "a2-me-lo-llevo", "creada": 1764200000000,
                                   "entregas": {"est1": {"nombre": "Vale", "clave": "vale", "fecha": 1764300000000, "puntaje": {"aciertos": 5, "total": 8}, "lengua": "es",
                                                         "ejercicios": {"0": {"tipo": "completa", "aciertos": 1, "total": 4}}}}}})
    ctx = tn.contexto(browser, base, PROFE)
    page = ctx.new_page()
    page.goto(base + "/panel.html")
    page.get_by_role("button", name="Ver la ficha de Valentina Ríos").click()
    f = page.locator("[data-ficha]")
    expect(f.locator("h2").first).to_have_text("Valentina Ríos")
    expect(f.locator("[data-fi-proximas]")).to_contain_text("Me lo llevo")
    expect(f.locator("[data-fi-hechas]")).to_contain_text("Mucho gusto")
    expect(f.locator("[data-fi-entregas]")).to_contain_text("7/8")
    # Tarea 6b · gráficos de avance: puntaje en el tiempo, temas por nivel y lo que más le cuesta
    av = f.locator("[data-fi-avance]")
    serie = av.locator("figure[data-graf='serie']")
    expect(serie.locator("svg circle")).to_have_count(2)
    expect(serie.locator("svg")).to_have_attribute("aria-labelledby", re.compile(r"\S"))
    expect(av.locator("figure[data-graf='niveles']")).to_contain_text("A1")
    expect(av.locator("figure[data-graf='niveles']")).to_contain_text("Mucho gusto")
    tipos = av.locator("figure[data-graf='tipos'] [data-tipo]")
    expect(tipos).to_have_count(2)
    expect(tipos.first).to_have_attribute("data-tipo", "completa")   # lo que más le cuesta, primero
    expect(av.locator("[data-graf-tabla]")).to_have_count(2)        # cada gráfico con sus datos en tabla
    nota = f.get_by_label(re.compile("Notas privadas"))
    nota.fill("Le cuesta el pretérito.")
    f.get_by_role("button", name="Guardar nota").click()
    esperar(page, base, "notas/profe1/est1", "Le cuesta el pretérito.")
    sin_desborde(page, "ficha 1366")
    foto(page, "ficha-1366")

    # «Dejar tarea» desde la ficha: la tarea va dirigida a este estudiante
    f.get_by_label("Tablero de la tarea").select_option(index=1)
    f.get_by_role("button", name="Crear tarea").click()
    expect(page.locator("[data-aviso]")).to_contain_text("Tarea creada")
    nuevas = [c for c, t in (arbol(base, "tareas") or {}).items() if t.get("para") == "est1"]
    assert len(nuevas) == 1, arbol(base, "tareas")
    assert arbol(base, "tareasPorProfe/profe1/" + nuevas[0]) is True
    assert arbol(base, "tareasDe/est1/" + nuevas[0]) is True, "el estudiante la encuentra en su perfil"
    assert page.evaluate("navigator.clipboard.readText()").endswith("&tarea=" + nuevas[0])

    # la nota sigue al recargar; volver a la lista
    page.goto(base + "/panel.html#e=est1")
    expect(page.locator("[data-ficha]").get_by_label(re.compile("Notas privadas"))).to_have_value("Le cuesta el pretérito.")
    page.locator("[data-fi-volver]").click()
    expect(page.locator("[data-alumno]")).to_have_count(2)
    # sin entregas: un mensaje claro en vez de gráficos vacíos
    page.get_by_role("button", name="Ver la ficha de Bruno").click()
    expect(page.locator("[data-fi-avance]")).to_contain_text("Cuando entregue tareas")
    assert page.locator("[data-fi-avance] svg").count() == 0
    page.locator("[data-fi-volver]").click()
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
            clases={"profe1": {"c000000001": {"inicio": PROX1, "zona": "America/Bogota", "tablero": "a1-mucho-gusto", "estudiantes": {"est1": True}, "sala": "sala000001"},
                               "c000000003": {"inicio": 1795186800000, "zona": "America/Bogota", "tablero": "a2-me-lo-llevo", "estudiantes": {"est1": True}, "hecha": True}},
                    "profe2": {"c000000002": {"inicio": PROX2, "zona": "America/Sao_Paulo", "tablero": "b1-yo-que-tu", "estudiantes": {"est1": True}}}},
            clasesDe={"est1": {"profe1": {"c000000001": True, "c000000003": True}, "profe2": {"c000000002": True}}},
            tareas={"t000000001": {"dueno": "profe1", "tablero": "a1-mucho-gusto", "creada": 5, "para": "est1"},
                    "t000000002": {"dueno": "profe2", "tablero": "a2-me-lo-llevo", "creada": 6, "para": "est1", "entregas": {"est1": entrega}}},
            tareasDe={"est1": {"t000000001": True, "t000000002": True}})
    ctx = tn.contexto(browser, base, EST, zona="America/Sao_Paulo")
    ctx.add_init_script("localStorage.setItem('la-estudiante', 'est1')")
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    p = page.locator("[data-perfil]")
    proxima = p.locator("[data-pf-proxima]")
    expect(proxima).to_contain_text("Mucho gusto")
    expect(proxima).to_contain_text("20:00")          # 18:00 en Bogotá = 20:00 en São Paulo
    expect(proxima).to_contain_text("Ana Gómez")
    entrar = p.get_by_role("link", name=re.compile("Entrar a la clase"))
    expect(entrar).to_have_count(1)
    assert entrar.get_attribute("href").endswith("a1-mucho-gusto.html?sala=sala000001"), entrar.get_attribute("href")
    expect(p.locator("[data-pf-clases]")).to_contain_text("Bea")
    pend = p.locator("[data-pf-tarea='t000000001']")
    expect(pend.get_by_role("link")).to_have_attribute("href", re.compile(r"estudiantes\.html\?t=a1-mucho-gusto&tarea=t000000001$"))
    expect(p.locator("[data-pf-tarea='t000000002']")).to_contain_text("5/6")
    visto = p.locator("[data-pf-vistos]").get_by_role("link", name=re.compile("Me lo llevo"))
    expect(visto).to_have_attribute("href", re.compile(r"estudiantes\.html\?t=a2-me-lo-llevo$"))
    sin_desborde(page, "perfil 1366")
    foto(page, "perfil-1366")

    # dejar a un profe, con confirmación
    bea = p.locator("[data-pf-profe='profe2']")
    bea.get_by_role("button", name=re.compile("Dejar a este profe")).click()
    expect(bea).to_contain_text("Dejarás de ver sus clases")
    bea.get_by_role("button", name="Cancelar").click()
    assert arbol(base, "alumnos/profe2/est1") is not None
    bea.get_by_role("button", name=re.compile("Dejar a este profe")).click()
    bea.get_by_role("button", name=re.compile("Sí, dejar")).click()
    expect(p.locator("[data-pf-profe='profe2']")).to_have_count(0)
    expect(p.locator("[data-pf-clases]")).not_to_contain_text("Bea")
    assert arbol(base, "alumnos/profe2/est1") is None
    ctx.close()

    # sin clases
    ctx = tn.contexto(browser, base, EST2, ancho=390, alto=844, movil=True)
    ctx.add_init_script("localStorage.setItem('la-estudiante', 'est2')")
    page = ctx.new_page()
    page.goto(base + "/estudiantes.html")
    expect(page.locator("[data-perfil]")).to_contain_text("Tu profe aún no ha agendado clases")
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
            agenda(browser, base)
            ficha(browser, base)
            perfil(browser, base)
            browser.close()
        print("OK · espacio del profe y perfil del estudiante")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
