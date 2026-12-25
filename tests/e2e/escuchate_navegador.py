#!/usr/bin/env python3
"""«Escúchate: antes y ahora» (Arley, 25-dic-2026): el camino completo, todo por la interfaz.

Uso: python3 tests/e2e/escuchate_navegador.py [--capturas DIR]
El profe agrega a «Prueba» y le deja una tarea; el estudiante la entrega sin cuenta y con grabación; el profe propone
regrabarla desde la ficha; el estudiante, ya con su cuenta unida, la graba (si la red falla, no la pierde), oye las dos y
el profe también. Comprueba además las tres lenguas, 390 y 1366 px, y que retirar la propuesta borra la segunda.
Sale con 0 si todo pasa; 77 si no hay Playwright.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import espacio_navegador as en
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

EST = {"uid": "gprueba", "isAnonymous": False, "provider": "google.com", "email": "prueba@ejemplo.co", "displayName": "Prueba Ficticia"}
WEB = "https://linguasacademy.github.io"
DURA = "e => new Promise(r => { if (e.readyState > 0) return r(true); e.onloadedmetadata = () => r(true); e.onerror = () => r(false); setTimeout(() => r(false), 6000); })"


def grabar(page, ms=1300):
    b = page.locator("[data-accion='grabar']")
    b.click(); page.wait_for_timeout(ms); b.click()
    expect(page.locator(".pr-grab__oir")).to_be_visible()


def suenan_dos(caja):
    au = caja.locator("audio")
    expect(au).to_have_count(2)
    assert [au.nth(i).evaluate(DURA) for i in range(2)] == [True, True], "las dos grabaciones deben abrirse"
    assert au.nth(0).get_attribute("src") != au.nth(1).get_attribute("src"), "son dos grabaciones distintas"


def main():
    if "--capturas" in sys.argv:
        en.CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1]); en.CAPTURAS.mkdir(parents=True, exist_ok=True)
    proc, base = tn.servidor()
    en.semilla(base)
    fallos_js = []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(args=["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"])

            def ctx(*a, **k):
                c = tn.contexto(b, base, *a, **k)
                c.grant_permissions(["microphone", "clipboard-read", "clipboard-write"], origin=base)
                c.on("weberror", lambda e: "sessionStorage" in str(e.error) or fallos_js.append(str(e.error)))   # con_google también corre en about:blank
                return c

            # 1. el profe agrega a «Prueba» y le deja la tarea
            panel = ctx(en.PROFE, alto=768).new_page()
            panel.goto(base + "/panel.html#estudiantes")
            panel.get_by_label("Nombre del estudiante nuevo").fill("Prueba")
            panel.get_by_role("button", name="Agregar", exact=True).click()
            expect(panel.locator("[data-aviso]")).to_contain_text("Prueba")
            personal = panel.evaluate("navigator.clipboard.readText()")
            ficha = next(iter(en.arbol(base, "alumnos/profe1")))
            panel.goto(base + "/panel.html#tareas")
            panel.locator("#tv-crear").click()
            form = panel.locator("[data-te-nueva]")
            form.get_by_label("Estudiante").select_option(ficha)
            form.get_by_label("Tablero de la tarea").select_option(tn.TABLERO)
            form.locator("button[type='submit']").click()
            expect(panel.locator("[data-aviso]")).to_contain_text("Tarea creada")
            url = panel.evaluate("navigator.clipboard.readText()")
            cod = url.split("tarea=")[1]

            # 2. el estudiante la entrega sin cuenta, con su voz
            est = ctx(ancho=390, alto=844, movil=True).new_page()
            tn.hacer_practica(est, base, url)
            grabar(est)
            expect(est.locator(".pr-grab__nota")).to_have_text("Audio listo: se envía con tu tarea.")
            est.locator("#pr-ent-nombre").fill("Prueba")
            est.locator("[data-accion='entregar']").click()
            expect(est.locator(".pr-enviado")).to_contain_text("se enviaron correctamente")
            quien = next(iter(tn.entregas(base, cod)))
            assert quien != EST["uid"]

            # 3. el profe la propone desde la ficha (todavía sin cuenta unida: se dice y se da el enlace)
            panel.goto(base + "/panel.html#e=" + ficha); panel.reload()
            tar = panel.locator("[data-fi-escucha]")
            expect(tar.locator("#esc-mision option")).to_have_count(1)
            tar.get_by_role("button", name="Oír la de entonces").click()
            expect(tar.locator("[data-esc-voz='antes'] audio")).to_be_visible()
            en.foto(panel, "01-profe-elegir-1366")
            tar.locator("[data-esc-proponer]").click()
            expect(tar.locator("[data-esc-espera]")).to_contain_text("Prueba todavía no entra con su enlace")
            assert en.arbol(base, f"tareas/{cod}/escucha/quien") == quien
            en.foto(panel, "02-profe-propuesta-1366")
            # la retira y la vuelve a proponer
            tar.get_by_role("button", name="Retirar la propuesta").click()
            expect(tar.locator("[data-esc-elegir]")).to_be_visible()
            assert en.arbol(base, f"tareas/{cod}/escucha") is None
            tar.locator("[data-esc-proponer]").click()
            expect(tar.locator("[data-esc-espera]")).to_be_visible()

            # 4. el estudiante entra con su enlace personal y ve la misión en Inicio, en las tres lenguas
            c2 = ctx(ancho=390, alto=844, movil=True)
            en.con_google(c2, EST)
            e2 = c2.new_page()
            e2.goto(personal.replace(WEB, base))
            e2.get_by_role("button", name=re.compile("Google|Ver mi progreso")).first.click()
            blq = e2.locator("[data-pf-escucha]")
            expect(blq).to_contain_text("Grábala otra vez, como te salga hoy.")
            en.sin_desborde(e2, "inicio 390")
            en.foto(e2, "03-est-inicio-390")
            blq.locator("a").click()
            vis = e2.locator("[data-pf-vista='escucha']")
            expect(vis.locator("[data-pf-esc-mision]")).to_contain_text("Responde con tu pedido")
            assert "tarea de tu profe" not in vis.locator("[data-pf-esc-mision]").inner_text()
            expect(vis.locator("[data-pf-esc-guardar]")).to_be_hidden()
            expect(vis.locator("audio:visible")).to_have_count(0)      # la de antes no suena todavía
            en.foto(e2, "04-est-mision-390")
            for l, titulo in (("en", "Listen to yourself: then and now"), ("pt", "Escute-se: antes e agora"), ("es", "Escúchate: antes y ahora")):
                e2.locator(f"button[lang={l}]").first.click()
                expect(vis.locator("h1")).to_have_text(titulo)
                en.sin_desborde(e2, "misión 390 " + l)
                en.foto(e2, f"04-est-mision-390-{l}")

            # 5. graba; lo grabado sobrevive a cambiar de lengua, a salir de la vista y a un fallo de la red
            grabar(e2)
            expect(vis.locator("[data-pf-esc-guardar]")).to_be_visible()
            e2.locator("button[lang=pt]").first.click(); e2.locator("button[lang=es]").first.click()
            expect(vis.locator("[data-pf-esc-guardar]")).to_be_visible()
            e2.locator(".pf-vistas [data-pf-v='tareas']").click()
            e2.locator(f"[data-pf-tarea='{cod}'] [data-pf-esc]").click()
            expect(vis.locator(".pr-grab__oir")).to_be_visible()
            en.foto(e2, "05-est-grabada-390")
            e2.evaluate("""() => { const E = window.LA_ESPACIO, g = E.guardarEscucha; let n = 1;
              E.guardarEscucha = (...a) => n-- > 0 ? Promise.reject(new Error('red')) : g(...a); }""")
            vis.locator("[data-pf-esc-guardar]").click()
            expect(vis).to_contain_text("Tu grabación no se guardó. Sigue aquí")
            assert not en.arbol(base, f"audios2/{cod}")
            vis.locator("[data-pf-esc-guardar]").click()
            suenan_dos(vis.locator("[data-pf-esc-dos]"))
            expect(vis).to_contain_text("¿Qué dices ahora que antes no podías?")
            en.sin_desborde(e2, "las dos 390")
            en.foto(e2, "06-est-las-dos-390")
            assert en.arbol(base, f"tareas/{cod}/escucha/hecha") and en.arbol(base, f"audios2/{cod}/d")
            # las vuelve a oír desde «Mis tareas», también tras recargar; en Inicio ya no se le pide
            e2.goto(base + "/estudiantes.html?perfil=1")
            expect(e2.locator("[data-perfil]")).to_be_visible()
            expect(e2.locator("[data-pf-escucha]")).to_have_count(0)
            e2.goto(base + "/estudiantes.html?perfil=1&v=tareas")
            dos = e2.get_by_role("link", name="Escuchar mis dos grabaciones")
            expect(dos).to_be_visible()
            en.foto(e2, "07-est-mis-tareas-390")
            dos.click()
            suenan_dos(vis.locator("[data-pf-esc-dos]"))
            e2.reload()
            suenan_dos(vis.locator("[data-pf-esc-dos]"))
            d = ctx(EST, alto=650).new_page()
            d.goto(base + f"/estudiantes.html?perfil=1&v=escucha&ec={cod}")
            suenan_dos(d.locator("[data-pf-esc-dos]"))
            en.sin_desborde(d, "las dos 1366")
            en.foto(d, "08-est-las-dos-1366")

            # 6. el profe oye las dos en la ficha, con preguntas para conversar
            panel.reload()
            tar.get_by_role("button", name="Oír las dos").click()
            suenan_dos(tar)
            expect(tar.locator(".fx-preg li")).to_have_count(3)
            en.foto(panel, "09-profe-las-dos-1366")
            panel.set_viewport_size({"width": 390, "height": 844})
            en.sin_desborde(panel, "ficha 390")
            en.foto(panel, "10-profe-las-dos-390")

            # con otra misión grabada, se puede proponer otra sin perder la anterior; una sin grabación no se ofrece
            t = tn.api(base, "arbol")
            otra = {k: v for k, v in t["tareas"][cod].items() if k != "escucha"}
            for c, tab in (("aaaaaaaa01", "a1-mi-familia"), ("aaaaaaaa02", "a1-sin-voz")):
                t["tareas"][c] = dict(otra, tablero=tab)
                t["tareasPorProfe"]["profe1"][c] = True
            t["audios"]["aaaaaaaa01"] = t["audios"][cod]
            tn.api(base, "semilla", {"arbol": t})
            panel.set_viewport_size({"width": 1366, "height": 768}); panel.reload()
            tar.get_by_role("button", name="Proponer otra misión").click()
            expect(tar.locator("#esc-mision option")).to_have_count(1)
            tar.locator("[data-esc-proponer]").click()
            expect(tar.locator("[data-esc-espera='aaaaaaaa01']")).to_be_visible()
            expect(tar.locator(f"[data-esc-hecha='{cod}']")).to_be_visible()
            assert en.arbol(base, f"audios2/{cod}/d")

            # 7. borrar la tarea no deja huérfana la segunda grabación
            r = panel.evaluate("cod => LA_FB && window.LA_TAREAS ? Object.keys(LA_TAREAS.rutasBorrado({ cod, para: 'x' }, 'profe1')) : null", cod)
            assert r is None or f"audios2/{cod}" in r, r
            rech = [x for x in tn.api(base, "rechazos") if re.match(r"/?(tareas|audios)", x.get("ruta", ""))]   # al unirse, leer alumnos/…/cuenta se niega como siempre
            assert not rech, rech
            assert not fallos_js, fallos_js
            b.close()
        print("OK · «Escúchate»: propuesta, grabación, las dos voces, tres lenguas, 390 y 1366")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
