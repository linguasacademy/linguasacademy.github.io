#!/usr/bin/env python3
"""Sexta auditoría (AUD6, 21-dic-2026): preparar, asignar, cambiar y comenzar la próxima clase desde el panel del profe.

Uso: python3 tests/e2e/aud6_navegador.py [--capturas /tmp/aud6]
Levanta helpers/rtdb-servidor.mjs (Realtime Database emulada con database.rules.json) y el SDK falso.
Cubre las pruebas de aceptación de AUD6-11 que se pueden automatizar (01–11, 13–20; la 12, agenda, no aplica: el panel
no tiene agenda con eventos). Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "google.com", "email": "ana@ejemplo.co", "displayName": "Ana Gómez"}
CAPTURAS: Path | None = None
RESULTADOS: list[tuple[str, str]] = []


def ok(n, texto):
    RESULTADOS.append((n, texto))
    print(f"[OK] {n} {texto}")


def foto(page, nombre):
    if CAPTURAS:
        page.screenshot(path=str(CAPTURAS / f"{nombre}.png"), full_page=False)


def arbol(base, ruta=""):
    v = tn.api(base, "arbol")
    for p in [x for x in ruta.split("/") if x]:
        v = (v or {}).get(p) if isinstance(v, dict) else None
    return v


def prep(base, est, profe="profe1"):
    return arbol(base, f"fichaNotas/{profe}/{est}/prep") or {}


def esperar_prep(page, base, est, tablero, ms=6000):
    for _ in range(ms // 100):
        if prep(base, est).get("tablero") == tablero:
            return
        page.wait_for_timeout(100)
    raise AssertionError(f"{est}: se esperaba {tablero}, hay {prep(base, est)}")


def semilla(base):
    tn.api(base, "semilla", {"arbol": {
        "admins": {},
        "profes": {"profe1": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": "aprobado"},
                   "profe2": {"nombre": "Bea", "correo": "bea@ejemplo.co", "estado": "aprobado"}},
        "alumnos": {"profe1": {
            "est1": {"nombre": "Valentina Ríos", "unido": 1764000000000, "idioma": "es", "nivel": "A2"},
            "est3": {"nombre": "Ángela", "unido": 1764000000002, "idioma": "es", "nivel": "A1"},
            "est5": {"nombre": "Sin Datos", "unido": 1764000000005}},
            "profe2": {"est9": {"nombre": "Laura", "unido": 1764000000009, "idioma": "es", "nivel": "A1"}}},
        # Valentina dejó «En el médico» a medias (clase pendiente)
        "avance": {"profe1": {"est1": {"a2-en-el-medico": {"titulo": "En el médico", "t": 1796000000000, "paso": 5, "de": 9}}}},
        "fichaNotas": {"profe2": {"est9": {"prep": {"tablero": "a1-en-el-cafe", "t": 1764000000000}}}},
    }})


def abrir_ficha(page, base, est):
    page.goto(base + "/panel.html#e=" + est)
    expect(page.locator("[data-ficha]")).to_be_visible()


def selector(page):
    d = page.locator("dialog[data-selector][open]")
    expect(d).to_be_visible()
    return d


def tableros_es(page):
    return page.evaluate("""() => Object.entries(LA_PANEL.CAT).filter(([, c]) => c.idioma === 'es' && !c.prueba)
        .map(([k, c]) => ({ k, nivel: c.nivel, titulo: c.titulo }))""")


def asignar_en(d, k):
    d.locator("[data-sel-nivel]").select_option("")
    d.locator("[data-sel-q]").fill("")
    d.locator(f'[data-sel-grid] [data-sel-asignar="{k}"]').click()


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
            semilla(base)
            ctx = tn.contexto(browser, base, PROFE)
            ctx.set_default_timeout(8000)
            page = ctx.new_page()
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))

            # 01 · Preparar la primera clase: el selector conserva al estudiante y deja elegir cualquier tablero
            abrir_ficha(page, base, "est3")
            todos = tableros_es(page)
            a1 = [t for t in todos if t["nivel"] == "A1"]
            otros = [t for t in todos if t["nivel"] != "A1"]
            assert len(a1) >= 3 and otros, todos
            page.locator('[data-fi-principal="preparar"]').click()
            d = selector(page)
            expect(d.locator("#sel-t")).to_contain_text("Ángela")
            expect(d.locator("[data-sel-ctx]")).to_contain_text("A1")
            expect(d.locator("[data-sel-ctx]")).to_contain_text("Aún sin tableros")
            expect(d.locator("[data-sel-sug] .sel-tag--sug")).to_have_text("Sugerencia")
            expect(d.locator("[data-sel-nivel]")).to_have_value("A1")
            d.locator("[data-sel-nivel]").select_option("")
            expect(d.locator("[data-sel-grid] [data-sel-t]")).to_have_count(len(todos))
            d.locator("[data-sel-hab]").select_option(index=1)
            assert d.locator("[data-sel-grid] [data-sel-t]").count() < len(todos)
            d.locator("[data-sel-hab]").select_option("")
            foto(page, "01-selector-1366")
            tn.sin_desborde(page, "selector 1366")
            ok("01", "Preparar la primera clase: selector con estudiante, contexto, sugerencia y todos los tableros")

            # 09 · Ver tablero abre una pestaña aparte y no cambia nada; los filtros siguen al volver
            d.locator("[data-sel-q]").fill("café")
            with ctx.expect_page() as nueva:
                d.locator("[data-sel-grid] [data-sel-ver]").first.click()
            vista = nueva.value
            vista.wait_for_load_state()
            assert "?con=" not in vista.url, vista.url
            vista.close()
            assert prep(base, "est3") == {}, prep(base, "est3")
            expect(d.locator("[data-sel-q]")).to_have_value("café")
            d.locator(".sel__x").click()
            expect(page.locator("dialog[data-selector]")).to_have_count(0)
            page.locator('[data-fi-principal="preparar"]').click()
            d = selector(page)
            expect(d.locator("[data-sel-q]")).to_have_value("café")
            ok("09", "Ver tablero: pestaña aparte sin ?con=, nada guardado, filtros conservados")

            # 02 · Asignar (también uno de otro nivel) y 14 · doble clic sin duplicar
            k1 = otros[0]["k"]
            escrituras = []
            page.on("request", lambda r: escrituras.append(r.post_data or "") if r.url.endswith("/__rtdb/escribir") else None)
            d.locator("[data-sel-nivel]").select_option("")
            d.locator("[data-sel-q]").fill("")
            d.locator(f'[data-sel-grid] [data-sel-asignar="{k1}"]').dblclick()
            expect(page.locator("[data-aviso]")).to_contain_text("ha sido asignado correctamente a Ángela")
            expect(page.locator("dialog[data-selector]")).to_have_count(0)
            esperar_prep(page, base, "est3", k1)
            g = prep(base, "est3")
            assert g["estado"] == "asignada" and g["origen"] == "manual" and isinstance(g["t"], (int, float)), g
            assert sum(1 for x in escrituras if "prep/tablero" in x) == 1, escrituras
            card = page.locator("[data-fi-proxima]")
            expect(card.locator("[data-prep]")).to_have_attribute("data-prep", k1)
            expect(card.locator("[data-asignado]")).to_have_text("Tablero asignado")
            expect(card.get_by_text("Comenzar la clase")).to_have_count(0)   # 25-dic: solo en la cabecera, no dos veces
            expect(page.locator('[data-fi-principal="preparada"]')).to_have_attribute("href", k1 + ".html?con=est3")
            foto(page, "02-ficha-asignada-1366")
            ok("02", f"Asignar un tablero de otro nivel ({k1}): guardado con estado, origen y hora del servidor")
            ok("14", "Doble clic en «Asignar tablero»: una sola escritura")

            # 03 · Recargar
            page.reload()
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k1)
            ok("03", "Recargar: la asignación sigue")

            # Editar preparación (actividad) para comprobar que cambiar de tablero la conserva
            page.locator("[data-prep-editar]").click()
            form = page.locator("[data-prep-form]")
            form.get_by_label("Actividad complementaria").fill("Repasar los números")
            form.get_by_role("button", name="Guardar preparación").click()
            expect(page.locator("[data-aviso]")).to_contain_text("Preparación guardada")
            for _ in range(40):
                if prep(base, "est3").get("actividad") == "Repasar los números":
                    break
                page.wait_for_timeout(100)
            assert prep(base, "est3").get("actividad") == "Repasar los números" and prep(base, "est3")["tablero"] == k1, prep(base, "est3")

            # 06 · Cambiar el tablero, con confirmación; 07 · cancelar un cambio
            k2 = a1[0]["k"] if a1[0]["k"] != k1 else a1[1]["k"]
            k3 = next(t["k"] for t in a1 if t["k"] not in (k1, k2))
            page.locator("[data-prep-cambiar]").click()
            d = selector(page)
            expect(d.locator("#sel-t")).to_contain_text("Cambiar tablero")
            d.locator("[data-sel-nivel]").select_option("")
            d.locator("[data-sel-q]").fill("")
            actual = d.locator(f'[data-sel-grid] [data-sel-t="{k1}"]')
            expect(actual).to_have_class(re.compile("sel-t--asig"))
            expect(actual.locator("[data-sel-asignar]")).to_have_count(0)
            d.locator(f'[data-sel-grid] [data-sel-asignar="{k3}"]').click()
            expect(d.locator("[data-conf-actual]")).to_have_attribute("data-conf-actual", k1)
            expect(d.locator("[data-conf-nuevo]")).to_have_attribute("data-conf-nuevo", k3)
            expect(d.locator("[data-sel-conf]")).to_contain_text("El progreso de las clases anteriores se conservará")
            expect(d.locator("[data-conf-conserva]")).to_contain_text("revisa que sigan sirviendo")
            foto(page, "06-confirmar-cambio-1366")
            d.locator("[data-conf-no]").click()
            expect(d.locator("[data-sel-lista]")).to_be_visible()
            d.locator(".sel__x").click()
            page.wait_for_timeout(300)
            assert prep(base, "est3")["tablero"] == k1, prep(base, "est3")
            ok("07", "Cancelar un cambio: se conserva el tablero anterior")
            page.locator("[data-prep-cambiar]").click()
            d = selector(page)
            asignar_en(d, k2)
            d.locator("[data-conf-si]").click()
            expect(page.locator("[data-aviso]")).to_contain_text("ha sido asignado correctamente")
            esperar_prep(page, base, "est3", k2)
            assert prep(base, "est3").get("actividad") == "Repasar los números", prep(base, "est3")
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k2)
            # §7.3: lo que escribió el profe se conserva, pero se le pide revisarlo
            expect(page.locator("[data-fi-proxima] [data-prep-revisar]")).to_contain_text("antes de cambiar de tablero")
            foto(page, "21-revisar-tras-cambio-1366")
            page.locator("[data-prep-editar]").click()
            page.locator("[data-prep-form] button[type=submit]").click()
            expect(page.locator("[data-fi-proxima] [data-prep-revisar]")).to_have_count(0)
            assert prep(base, "est3").get("actividad") == "Repasar los números", prep(base, "est3")
            ok("21", "Cambiar de tablero: los textos del profe se conservan con aviso de revisarlos; al guardarlos, el aviso se va")
            ok("06", "Cambiar el tablero: confirmación con actual y nuevo; reemplaza y conserva la actividad")

            # 08 · Otro estudiante: asignaciones independientes; 10 · clase incompleta y nueva asignación
            abrir_ficha(page, base, "est1")
            expect(page.locator('[data-fi-principal="continuar"]')).to_have_count(1)
            page.locator("[data-fi-proxima] [data-prep-abrir]").first.click()
            d = selector(page)
            expect(d.locator("[data-sel-ctx]")).to_contain_text("En el médico")
            k4 = next(t["k"] for t in todos if t["nivel"] == "A2" and t["k"] != "a2-en-el-medico")
            asignar_en(d, k4)
            esperar_prep(page, base, "est1", k4)
            assert prep(base, "est3")["tablero"] == k2 and prep(base, "est9", "profe2")["tablero"] == "a1-en-el-cafe"
            ok("08", "Otro estudiante: cada asignación es independiente (también la de otro profe)")
            pend = page.locator("[data-fi-pendiente]")
            expect(pend).to_contain_text("Clase pendiente")
            expect(pend.locator("[data-fi-continuar]")).to_have_attribute("href", "a2-en-el-medico.html?con=est1")
            expect(page.locator('[data-fi-principal="preparada"]')).to_have_attribute("href", k4 + ".html?con=est1")
            foto(page, "10-pendiente-y-proxima-1366")
            ok("10", "Clase incompleta + nueva: dos tarjetas, «Continuar la clase» y «Comenzar la clase»")

            # Lista e Inicio al día
            page.goto(base + "/panel.html#estudiantes")
            expect(page.locator(f'[data-al-asignado="{k2}"]')).to_have_count(1)
            expect(page.locator(f'[data-al-asignado="{k4}"]')).to_have_count(1)
            page.goto(base + "/panel.html#inicio")
            page.locator("#ini-q").fill("Ánge")
            expect(page.locator("[data-ini-abrir]").first).to_have_attribute("data-ini-abrir", k2)

            # 16 · Cambio rápido entre fichas: no se mezclan
            for i in range(8):
                page.evaluate("h => { location.hash = h; }", "#e=est1" if i % 2 == 0 else "#e=est3")
                page.wait_for_timeout(40)
            expect(page.locator("[data-ficha] h2").first).to_have_text("Ángela")
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k2)
            page.evaluate("location.hash = '#e=est1'")
            expect(page.locator("[data-ficha] h2").first).to_have_text("Valentina Ríos")
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k4)
            ok("16", "Cambio rápido de ficha: cada una muestra su propio tablero")

            # 15 · Sin conexión: nunca se confirma falsamente
            abrir_ficha(page, base, "est3")
            page.locator("[data-prep-cambiar]").click()
            d = selector(page)
            page.evaluate("document.querySelector('[data-aviso]').textContent = ''; window.__fbRed(false)")
            asignar_en(d, k3)
            d.locator("[data-conf-si]").click()
            expect(d.locator(".sel__estado")).to_contain_text("Aún no está confirmada", timeout=9000)
            assert "ha sido asignado" not in (page.locator("[data-aviso]").text_content() or "")
            assert prep(base, "est3")["tablero"] == k2
            page.evaluate("window.__fbRed(true)")
            expect(page.locator("[data-aviso]")).to_contain_text("ha sido asignado correctamente", timeout=9000)
            esperar_prep(page, base, "est3", k3)
            # error del servidor: se mira lo guardado y se dice que la selección anterior se conserva
            page.route("**/__rtdb/escribir", lambda r: r.abort())
            page.locator("[data-prep-cambiar]").click()
            d = selector(page)
            asignar_en(d, k2)
            d.locator("[data-conf-si]").click()
            expect(d.locator(".sel__estado")).to_have_text("No pudimos guardar la asignación. Tu selección anterior se conserva. Inténtalo nuevamente.")
            assert prep(base, "est3")["tablero"] == k3
            page.unroute("**/__rtdb/escribir")
            d.locator(".sel__x").click()
            ok("15", "Sin conexión: avisa que aún no está confirmada y confirma solo al guardarse; con error, dice que se conserva la anterior")

            # 19 · Cambiar el idioma de la interfaz conserva la asignación
            page.evaluate("localStorage.setItem('la-lang', 'en')")
            page.reload()
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k3)
            expect(page.locator("[data-fi-proxima] [data-asignado]")).to_have_text("Board assigned")
            page.evaluate("localStorage.setItem('la-lang', 'es')")
            ok("19", "Cambiar idioma: la asignación sigue (EN)")

            # 22 · §7.2: guardado lento, el profe cierra la ventana y entra a otra ficha; la respuesta tardía no lo mueve
            k5 = next(t["k"] for t in todos if t["nivel"] == "A2" and t["k"] not in ("a2-en-el-medico", k4))
            page.goto(base + "/panel.html#e=est1"); page.reload()
            expect(page.locator("[data-ficha]")).to_be_visible()
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k4)
            page.locator("[data-fi-proxima] [data-prep-cambiar]").click()
            d = selector(page)
            page.evaluate("document.querySelector('[data-aviso]').textContent = ''; window.__fbRed(false)")
            asignar_en(d, k5)
            # 22-dic (prueba con estudiante ficticio): sin preparación escrita no hay línea «se conserva»,
            # y en su lugar no puede quedar la palabra «null»
            expect(d.locator("[data-conf-conserva]")).to_have_count(0)
            expect(d.locator("[data-sel-conf]")).not_to_contain_text("null")
            d.locator("[data-conf-si]").click()
            expect(d.locator(".sel__estado")).to_contain_text("Aún no está confirmada", timeout=9000)
            d.locator(".sel__x").click()
            page.evaluate("location.hash = '#e=est3'")
            expect(page.locator("[data-ficha] h2").first).to_have_text("Ángela")
            page.evaluate("window.__fbRed(true)")
            expect(page.locator("[data-aviso]")).to_contain_text("asignado correctamente a Valentina Ríos", timeout=9000)
            esperar_prep(page, base, "est1", k5)
            page.wait_for_timeout(400)
            expect(page.locator("[data-ficha] h2").first).to_have_text("Ángela")
            assert page.evaluate("location.hash") == "#e=est3"
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k3)
            page.evaluate("location.hash = '#e=est1'")
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k5)
            ok("22", "Guardado pendiente + ventana cerrada + otra ficha: solo se actualiza ese estudiante, con aviso; la ficha abierta no cambia")

            # 24 · §9.5: la nota para la próxima clase usa los estados comunes de guardado (pendiente sin red, luego guardado)
            page.locator("[data-nota-editar]").click()
            ta = page.locator("#fx-nota-ta")
            page.evaluate("window.__fbRed(false)")
            ta.fill("Repasar el imperfecto")
            ta.blur()
            est = page.locator("[data-fi-nota-rapida] .guardado")
            expect(est).to_have_attribute("data-estado", "cola", timeout=9000)
            expect(est).to_contain_text("Pendiente de conexión")
            page.evaluate("window.__fbRed(true)")
            expect(est).to_have_attribute("data-estado", "ok", timeout=9000)
            expect(est).to_contain_text("Guardado a las")
            for _ in range(60):
                if (arbol(base, "fichaNotas/profe1/est1") or {}).get("proxima") == "Repasar el imperfecto":
                    break
                page.wait_for_timeout(100)
            assert (arbol(base, "fichaNotas/profe1/est1") or {}).get("proxima") == "Repasar el imperfecto"
            # 27 · una sola nota: la «Nota privada» de antes se lee en la nota del profesor y, al guardar, queda solo allí
            t = tn.api(base, "arbol")
            t["fichaNotas"]["profe1"]["est1"]["prep"]["nota"] = "Traer el audio"
            tn.api(base, "semilla", {"arbol": t})
            page.reload()
            nota = page.locator("[data-fi-nota-rapida]")
            expect(nota).to_contain_text("Repasar el imperfecto")
            expect(nota).to_contain_text("Traer el audio")
            expect(page.locator("[data-fi-proxima]")).not_to_contain_text("Traer el audio")
            page.locator("[data-nota-editar]").click()
            expect(page.locator("#fx-nota-ta")).to_have_value("Repasar el imperfecto\nTraer el audio")
            page.locator("#fx-nota-ta").fill("Traer el audio y el libro")
            page.locator("#fx-nota-ta").blur()
            for _ in range(60):
                if (arbol(base, "fichaNotas/profe1/est1") or {}).get("proxima") == "Traer el audio y el libro":
                    break
                page.wait_for_timeout(100)
            g = arbol(base, "fichaNotas/profe1/est1")
            assert g["proxima"] == "Traer el audio y el libro" and "nota" not in g["prep"] and g["prep"]["tablero"], g
            # si se quita la asignación sin haberla tocado, la nota antigua también se conserva
            t = tn.api(base, "arbol")
            t["fichaNotas"]["profe1"]["est1"]["prep"]["nota"] = "Llamar antes"
            tn.api(base, "semilla", {"arbol": t})
            page.reload()
            page.locator("[data-prep-editar]").click()
            page.locator("[data-prep-quitar]").click()
            page.locator("dialog[open]").get_by_role("button", name="Quitar la asignación").click()
            expect(page.locator("[data-aviso]")).to_contain_text("Asignación quitada")
            g = arbol(base, "fichaNotas/profe1/est1")
            assert g["proxima"] == "Traer el audio y el libro\nLlamar antes" and "prep" not in g, g
            expect(nota).to_contain_text("Llamar antes")
            t["fichaNotas"]["profe1"]["est1"]["prep"].pop("nota")   # vuelve la asignación: la usan los casos que siguen
            tn.api(base, "semilla", {"arbol": t})
            page.reload()
            ok("27", "Una sola nota: la de la preparación pasa a la nota del profesor al guardar o al quitar la asignación")
            ok("24", "Nota de la ficha: «Pendiente de conexión» sin red y «Guardado a las…» al volver (estados comunes)")

            # 28 · Auditoría del 1-ene-2027 (DEV-03/04): una asignación lenta no bloquea a los demás estudiantes y vale la última
            def elegir_sin_red(est, k):
                page.evaluate("h => { location.hash = h; }", "#e=" + est)
                expect(page.locator("[data-ficha] h2").first).to_have_text("Ángela" if est == "est3" else "Valentina Ríos")
                page.locator("[data-fi-proxima] [data-prep-cambiar], [data-fi-proxima] [data-prep-abrir]").first.click()
                d = selector(page)
                asignar_en(d, k)
                if d.locator("[data-conf-si]").is_visible():
                    d.locator("[data-conf-si]").click()
                expect(d.locator(".sel__estado")).to_contain_text("Aún no está confirmada", timeout=9000)
                return d
            x1, x2, x3 = [t["k"] for t in todos if t["nivel"] == "B1"][:3]
            en1, en3 = prep(base, "est1")["tablero"], prep(base, "est3")["tablero"]
            page.evaluate("window.__fbRed(false)")
            elegir_sin_red("est1", x1).locator(".sel__x").click()
            expect(page.locator("[data-aviso]")).to_contain_text("pendiente de confirmar")
            expect(page.locator("[data-prep-pendiente]")).to_have_attribute("data-prep-pendiente", x1)
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", en1)   # no se da por hecha
            foto(page, "28-pendiente-1366")
            elegir_sin_red("est3", x2).locator(".sel__x").click()   # antes: el botón no hacía nada
            d = elegir_sin_red("est1", x3)   # cambia de idea antes de que se confirme la primera
            assert prep(base, "est1")["tablero"] == en1 and prep(base, "est3")["tablero"] == en3
            assert page.evaluate("!window.dispatchEvent(new Event('beforeunload', { cancelable: true }))"), "salir con algo pendiente debe avisar"
            page.evaluate("window.__fbRed(true)")
            esperar_prep(page, base, "est1", x3)
            esperar_prep(page, base, "est3", x2)
            expect(d).to_have_count(0)
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", x3)
            expect(page.locator("[data-prep-pendiente]")).to_have_count(0)
            page.evaluate("location.hash = '#e=est3'")
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", x2)
            assert page.evaluate("window.dispatchEvent(new Event('beforeunload', { cancelable: true }))"), "sin pendientes no debe avisar"
            page.reload()
            expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", x2)
            k3 = x2
            ok("28", "Asignación lenta: se ve pendiente, deja seguir con otro estudiante, vale la última elección y se confirma al volver la red")
            ctx.close()

            # 04 · Cerrar y abrir sesión / 05 · otro equipo / 17 · celular / 18 · tablet en las dos orientaciones
            for (nombre, ancho, alto, movil) in [("04-sesion-nueva", 1366, 860, False), ("17-celular-390", 390, 844, True),
                                                 ("18-tablet-768x1024", 768, 1024, True), ("18-tablet-1024x768", 1024, 768, True)]:
                c2 = tn.contexto(browser, base, PROFE, ancho=ancho, alto=alto, movil=movil)
                c2.set_default_timeout(8000)
                pg = c2.new_page()
                abrir_ficha(pg, base, "est3")
                expect(pg.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k3)
                tn.sin_desborde(pg, nombre)
                foto(pg, nombre + "-ficha")
                pg.locator("[data-prep-cambiar]").click()
                d = selector(pg)
                pg.wait_for_timeout(350)   # termina la animación de entrada de la ventana (escala .985)
                tn.sin_desborde(pg, nombre + " selector")
                caja = d.locator("[data-sel-grid] [data-sel-asignar]").first.bounding_box()
                if movil:
                    assert caja["height"] >= 44 and caja["width"] >= 44, (nombre, caja)
                vista = d.bounding_box()
                assert vista["width"] <= ancho + 1, (nombre, vista)
                foto(pg, nombre + "-selector")
                d.locator(".sel__x").click()
                c2.close()
            ok("04", "Cerrar y abrir sesión (contexto nuevo): la asignación sigue")
            ok("05", "Otro equipo (contexto nuevo, celular y tablet): el mismo tablero")
            ok("17", "Celular 390×844: ficha y selector sin desborde, botones de 44 px")
            ok("18", "Tablet 768×1024 y 1024×768: ficha y selector sin desborde, botones de 44 px")

            # 23 · Dos equipos cambian el mismo estudiante casi a la vez: queda una sola versión y ambos la muestran
            ca = tn.contexto(browser, base, PROFE); cb = tn.contexto(browser, base, PROFE, ancho=1024, alto=768, movil=True)
            pa, pb = ca.new_page(), cb.new_page()
            for pg in (pa, pb):
                pg.set_default_timeout(8000)
                abrir_ficha(pg, base, "est1")
                pg.locator("[data-fi-proxima] [data-prep-cambiar]").click()
            da, db = selector(pa), selector(pb)
            asignar_en(da, k4); asignar_en(db, "a2-en-el-medico")
            da.locator("[data-conf-si]").click(); db.locator("[data-conf-si]").click()
            expect(pa.locator("[data-aviso]")).to_contain_text("asignado correctamente")
            expect(pb.locator("[data-aviso]")).to_contain_text("asignado correctamente")
            pa.wait_for_timeout(300)
            final = prep(base, "est1")
            assert final.get("tablero") in (k4, "a2-en-el-medico") and final.get("estado") == "asignada", final
            for pg in (pa, pb):
                pg.reload()
                expect(pg.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", final["tablero"])
            ca.close(); cb.close()
            ok("23", "Dos equipos a la vez: gana el último guardado, sin mezclar campos, y los dos muestran la misma versión al volver a leer")

            # 11 · Comenzar abre exactamente el tablero asignado y 20 · la sala vincula al estudiante y al tablero
            ctx = tn.contexto(browser, base, PROFE)
            ctx.set_default_timeout(15000)
            page = ctx.new_page()
            abrir_ficha(page, base, "est3")
            href = page.locator('[data-fi-principal="preparada"]').get_attribute("href")
            assert href == k3 + ".html?con=est3", href
            page.locator('[data-fi-principal="preparada"]').click()
            page.wait_for_url("**/" + k3 + ".html?con=est3")
            assert prep(base, "est3")["tablero"] == k3, "abrir la clase no borra la asignación"
            ok("11", "Comenzar la clase abre exactamente el tablero asignado, con el estudiante en ?con=")
            page.goto(base + "/panel.html")

            # 13 · Terminar el tablero asignado retira la preparación y deja preparar otra enseguida
            todo = tn.api(base, "arbol")
            todo.setdefault("avance", {}).setdefault("profe1", {}).setdefault("est3", {})[k3] = {
                "titulo": "", "t": prep(base, "est3")["t"] + 1000, "paso": 9, "de": 9}
            tn.api(base, "semilla", {"arbol": todo})
            abrir_ficha(page, base, "est3")
            expect(page.locator("[data-fi-proxima] [data-asignado]")).to_have_count(0)
            expect(page.locator('[data-fi-principal="preparar"], [data-fi-proxima] [data-prep-abrir]').first).to_be_visible()
            ok("13", "Tablero asignado terminado: deja de figurar como próxima y se puede preparar otra clase")

            # 25 · Atrás con la ventana abierta (auditoría del panel, 24-dic): la ventana no queda encima de otra sección
            page.locator('[data-fi-principal="preparar"], [data-fi-proxima] [data-prep-abrir]').first.click()
            selector(page)
            page.evaluate("location.hash = '#tareas'")
            expect(page.locator("dialog[open]")).to_have_count(0)
            expect(page.locator("#p-tareas")).to_be_visible()
            assert prep(base, "est3") is None or prep(base, "est3").get("tablero") == k3, "cerrar la ventana no asigna nada"
            ok("25", "Cambiar de sección con «Preparar clase» abierta cierra la ventana sin guardar")

            # 26 · La ficha sin idioma ni nivel toma los del primer tablero asignado; lo que el profe ya indicó no se toca
            abrir_ficha(page, base, "est5")
            page.locator('[data-fi-principal="preparar"]').click()
            b1 = [t for t in todos if t["nivel"] == "B1"][0]["k"]
            asignar_en(selector(page), b1)
            esperar_prep(page, base, "est5", b1)
            page.wait_for_function("() => !document.querySelector('dialog[open]')")
            f5 = arbol(base, "alumnos/profe1/est5")
            assert f5.get("idioma") == "es" and f5.get("nivel") == "B1", f5
            expect(page.locator(".fi__cab")).to_contain_text("B1")
            f3 = arbol(base, "alumnos/profe1/est3")
            assert f3.get("nivel") == "A1", f3
            ok("26", "Primera asignación a una ficha «Sin indicar»: toma idioma y nivel del tablero")
            ctx.close()
            assert not errores, errores
            browser.close()
        print("OK · AUD6:", len(RESULTADOS), "pruebas de aceptación")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
