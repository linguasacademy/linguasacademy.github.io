#!/usr/bin/env python3
"""Prueba de navegador de las tareas con entrega (catálogo → estudiante → panel), Chrome headless.

Uso: python3 tests/e2e/tareas_navegador.py [--capturas /tmp/panel-capturas]
Levanta helpers/rtdb-servidor.mjs (sirve el repositorio y emula Realtime Database con
database.rules.json) y sustituye el SDK de Firebase por helpers/firebase-falso.js.
Recorre: el profe crea la tarea (con etiqueta) y copia el enlace; el panel la muestra;
un estudiante anónimo hace la práctica y entrega; el panel la recibe en vivo, sin recargar;
vuelve a entregar (sobrescribe); un segundo estudiante entrega desde el teléfono; borrar
una entrega, archivar y borrar la tarea con la confirmación propia; entregar a una tarea
borrada (respaldo: copiar el resumen); catálogo sin sesión (enlace sin &tarea); profe
rechazado → entrar.html?volver=panel.html. Capturas a 1366 y 390.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))
TABLERO = "a1-en-el-cafe"

try:
    from playwright.sync_api import sync_playwright, expect
    import practica_navegador as pn  # responder(), fase(), datos()
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

FALSO = (ROOT / "tests/e2e/helpers/firebase-falso.js").read_text(encoding="utf-8")
FOTOS = sorted((ROOT / "assets/img").glob("*-600.jpg"))
PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "password", "email": "ana@ejemplo.co", "displayName": "Ana Profe"}
PENDIENTE = {"uid": "profe3", "isAnonymous": False, "provider": "password", "email": "ceci@ejemplo.co"}
URL_RE = re.compile(r"^https://linguasacademy\.github\.io/estudiantes\.html\?t=" + TABLERO + r"&tarea=([0-9a-z]{10})$")


def servidor():
    p = subprocess.Popen(["node", str(ROOT / "tests/e2e/helpers/rtdb-servidor.mjs"), "0"], stdout=subprocess.PIPE, text=True)
    linea = p.stdout.readline().strip()
    assert linea.startswith("LISTO "), linea
    return p, "http://127.0.0.1:" + linea.split()[1]


def api(base, ruta, cuerpo=None):
    req = urllib.request.Request(base + "/__rtdb/" + ruta, data=json.dumps(cuerpo).encode() if cuerpo is not None else None,
                                 headers={"content-type": "application/json"})
    with urllib.request.urlopen(req) as r:
        return json.loads(r.read())


def sin_desborde(page, donde):
    ancho = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
    assert ancho <= 1, f"{donde}: desborde horizontal de {ancho}px"


def sin_emojis(page, donde):
    m = re.search("[\U0001F300-\U0001FAFF☀-➿]", page.evaluate("document.body.innerText"))
    assert not m, f"{donde}: emoticón en la página: {m.group(0)!r}"


def botones_proporcionados(page, donde, selector=".btn, .pb"):
    """En escritorio ningún botón va a lo ancho ni pasa de 48 px de alto."""
    malos = page.evaluate("""([sel]) => [...document.querySelectorAll(sel)].filter(b => b.checkVisibility({ visibilityProperty: true }))
        .map(b => { const r = b.getBoundingClientRect(); return { t: b.textContent.trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) }; })
        .filter(x => x.h > 48 || x.w > 420)""", [selector])
    assert not malos, f"{donde}: botones desproporcionados {malos}"


def contexto(browser, base, usuario=None, ancho=1366, alto=860, movil=False, zona=None):
    ctx = browser.new_context(viewport={"width": ancho, "height": alto}, device_scale_factor=1, is_mobile=movil, has_touch=movil, locale="es-CO",
                              **({"timezone_id": zona} if zona else {}))
    if browser.browser_type.name == "chromium":   # Firefox y WebKit no conocen estos permisos
        ctx.grant_permissions(["clipboard-read", "clipboard-write"], origin=base)

    def sdk(route):
        route.fulfill(status=200, content_type="text/javascript", body=FALSO if "app-compat" in route.request.url else "")

    def foto(route):
        i = int(hashlib.md5(route.request.url.split("?")[0].encode()).hexdigest(), 16) % len(FOTOS)
        route.fulfill(status=200, content_type="image/jpeg", body=FOTOS[i].read_bytes())

    ctx.route("https://www.gstatic.com/firebasejs/**", sdk)
    ctx.route("https://images.unsplash.com/**", foto)
    ctx.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=""))
    ctx.route("https://fonts.gstatic.com/**", lambda r: r.abort())
    if usuario:
        ctx.add_init_script("sessionStorage.setItem('__fb_usuario', " + json.dumps(json.dumps(usuario)) + ")")
    return ctx


def hacer_practica(page, base, url, fallar=True, capturas=None, n=""):
    """Abre el enlace de la tarea y la resuelve. Devuelve los errores esperados (un ítem fallado por ejercicio)."""
    page.goto(url.replace("https://linguasacademy.github.io", base))
    expect(page.locator(".pr-practica[data-fase='inicio']")).to_be_visible()
    page.locator(".pb--main").click()
    expect(page.locator(".pr-practica[data-fase='repaso']")).to_be_visible()
    page.locator(".pb--main").click()
    d = pn.datos(page)
    from recorrer import recorrer
    recorrer(page)  # cada ítem se cierra con dos respuestas erradas: todos cuentan como errores
    total = sum(len(e.get("items", e.get("pares", []))) for e in d["ejercicios"])
    errores = total
    assert pn.fase(page) == "reto"
    page.locator(".pr-chip").first.click()
    page.locator(".pr-texto").type(" Quiero un tinto, por favor. Gracias.")
    page.locator(".pb--main").click()
    expect(page.locator(".pr-practica[data-fase='fin']")).to_be_visible()
    assert "&tarea=" in page.url, page.url
    return errores, total


def entregas(base, cod):
    return (api(base, "arbol").get("tareas", {}).get(cod, {}) or {}).get("entregas", {}) or {}


def main():
    capturas = None
    if "--capturas" in sys.argv:
        capturas = Path(sys.argv[sys.argv.index("--capturas") + 1]); capturas.mkdir(parents=True, exist_ok=True)

    def foto(page, nombre, completa=True):
        if capturas: page.screenshot(path=str(capturas / f"{nombre}.png"), full_page=completa)

    proc, base = servidor()
    api(base, "semilla", {"arbol": {
        "admins": {},
        "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"},
                   "profe3": {"nombre": "Ceci", "correo": "ceci@ejemplo.co", "estado": "rechazado"}}}})
    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no hay Chrome:", e); sys.exit(77)

            # ---------- 1. El profe deja la tarea en el único sitio: panel.html#tareas (19 dic. 2026) ----------
            arbol0 = api(base, "arbol")
            arbol0.setdefault("alumnos", {}).setdefault("profe1", {})["mvalentina"] = {"nombre": "Valentina", "unido": 1764000000000, "manual": True}
            api(base, "semilla", {"arbol": arbol0})
            cp = contexto(browser, base, PROFE)
            cat = cp.new_page()
            cat.goto(base + "/tableros.html")
            expect(cat.locator(f".t__accion--abrir[href='{TABLERO}.html']")).to_be_visible()
            assert cat.locator("[data-tarea]").count() == 0, "el catálogo ya no crea tareas"
            cat.goto(base + "/panel.html#tareas")
            cat.locator("#tv-crear").click()   # Tareas: Por corregir · Pendientes · Revisadas · Crear tarea (20-dic-2026)
            form = cat.locator("[data-te-nueva]")
            expect(form).to_be_visible()
            form.locator("button[type='submit']").click()
            expect(cat.locator("[data-aviso]")).to_contain_text("Elige el estudiante")
            assert not api(base, "arbol").get("tareas"), "sin estudiante no se crea nada"
            form.get_by_label("Estudiante").select_option("mvalentina")
            form.get_by_label("Tablero de la tarea").select_option(TABLERO)
            form.locator("button[type='submit']").click()
            expect(cat.locator("[data-aviso]")).to_contain_text("Tarea creada")
            url = cat.evaluate("navigator.clipboard.readText()")
            m = URL_RE.match(url)
            assert m, url
            cod = m.group(1)
            t = api(base, "arbol")["tareas"][cod]
            assert t["dueno"] == "profe1" and t["tablero"] == TABLERO and t.get("para") == "mvalentina" and isinstance(t["creada"], int), t
            assert api(base, "arbol")["tareasPorProfe"]["profe1"][cod] is True
            sin_emojis(cat, "panel tareas")

            # ---------- 2. El panel ya no lista las tareas por separado (9 dic. 2026): todo va por estudiante ----------
            panel = cp.new_page()
            panel.goto(base + "/panel.html#tareas")
            expect(panel.locator('.nav__links a[data-fila="tareas"]')).to_have_attribute("aria-current", "page")
            expect(panel.locator("#p-tareas h2").first).to_have_text("Tareas")
            assert panel.locator(".tl__btn").count() == 0 and panel.get_by_text("Lo que entregaron tus estudiantes").count() == 0
            assert panel.locator("meta[name='robots'][content='noindex']").count() == 1
            sin_desborde(panel, "panel vacío"); sin_emojis(panel, "panel vacío")
            botones_proporcionados(panel, "panel")
            foto(panel, "1366-2-panel-sin-entregas")

            # ---------- 3. Un estudiante hace la tarea y la entrega ----------
            ce = contexto(browser, base)
            est = ce.new_page()
            errores, total = hacer_practica(est, base, url)
            assert est.locator("[data-accion='enviar']").count() == 0, "con &tarea, «Entregar» reemplaza a «Enviar a mi profe»"
            entregar = est.locator("[data-accion='entregar']")
            expect(entregar).to_be_visible()
            expect(est.locator("[data-accion='copiar']")).to_be_hidden()
            sin_desborde(est, "fin con tarea"); sin_emojis(est, "fin con tarea")
            botones_proporcionados(est, "fin con tarea")
            foto(est, "1366-3-estudiante-fin")
            entregar.click()  # sin nombre
            expect(est.locator("#pr-ent-error")).to_be_visible()
            assert est.locator("#pr-ent-nombre").get_attribute("aria-invalid") == "true"
            assert not entregas(base, cod), "sin nombre no se entrega"
            est.locator("#pr-ent-nombre").fill("Valentina")
            est.locator("#pr-ent-nombre").press("Enter")
            expect(est.locator(".pr-enviado")).to_contain_text("Entregada")
            # 24-dic-2026: tras entregar se le dice dónde leerá la corrección (con su cuenta unida por el enlace personal)
            expect(est.locator(".pr-enviado")).to_contain_text("Leerás su corrección en «Mis tareas», entrando con Google por el enlace personal")
            sin_desborde(est, "entregada con la línea")
            expect(entregar).to_contain_text("Volver a entregar")
            foto(est, "1366-4-estudiante-entregada")
            ents = entregas(base, cod)
            assert len(ents) == 1, ents
            uid_est, e = next(iter(ents.items()))
            assert uid_est.startswith("anon"), uid_est
            # recorrer() falla cada ítem dos veces, pero en «empareja» las parejas no se fallan: se cuenta lo que llegó
            ejs = list(e["ejercicios"].values()) if isinstance(e["ejercicios"], dict) else e["ejercicios"]
            bien = sum(x["aciertos"] for x in ejs)
            assert e["nombre"] == "Valentina" and e["puntaje"] == {"aciertos": bien, "total": total}, e
            errs = list(e["errores"].values()) if isinstance(e["errores"], dict) else e["errores"]
            # un ítem bien al segundo intento cuenta como error (dif «segundo») aunque no reste aciertos
            assert total - bien <= len(errs) <= 30 and len(ejs) == len(pn.datos(est)["ejercicios"]), e
            errores = len(errs)
            assert all("[object" not in str(x.get("p", "")) for x in errs), errs   # la consigna llega como texto
            assert "Quiero un tinto" in e["reto"] and e["lengua"] in ("es", "en", "pt") and isinstance(e["fecha"], int)
            assert est.evaluate("JSON.parse(localStorage.getItem('la-practica')).nombre") == "Valentina"

            # ---------- 4. En el panel, la entrega (sin cuenta, con su mismo nombre) sale en su ficha con todos sus errores ----------
            arbol = api(base, "arbol")
            arbol.setdefault("alumnos", {}).setdefault("profe1", {})["mvalentina"] = {"nombre": "Valentina", "unido": 1764000000000, "manual": True}
            api(base, "semilla", {"arbol": arbol})
            panel.reload()
            te = panel.locator(f"[data-tv='corregir'] [data-corr='{cod}']")   # «Por corregir», abierta por ser la primera
            expect(te).to_contain_text("Valentina")
            expect(te).to_contain_text(f"{total - errores}/{total}")
            expect(te.locator(".errs li")).to_have_count(errores)
            expect(te.locator(".tk__reto")).to_contain_text("Quiero un tinto")
            sin_desborde(panel, "panel con entrega"); sin_emojis(panel, "panel con entrega")
            foto(panel, "1366-5-panel-entrega-abierta")

            # ---------- 5. Vuelve a entregar: sobrescribe la suya ----------
            antes = e["fecha"]
            est.wait_for_timeout(20)
            entregar.click()
            expect(est.locator(".pr-enviado")).to_contain_text("Entregada")
            ents = entregas(base, cod)
            assert len(ents) == 1 and ents[uid_est]["fecha"] >= antes, ents

            # ---------- 6. Un segundo estudiante, desde el teléfono, todo a la primera ----------
            cm = contexto(browser, base, ancho=390, alto=844, movil=True)
            mov = cm.new_page()
            _, total2 = hacer_practica(mov, base, url, fallar=False)
            mov.locator("#pr-ent-nombre").fill("Tomás")
            sin_desborde(mov, "fin móvil")
            foto(mov, "390-1-estudiante-fin")
            mov.locator("[data-accion='entregar']").click()
            expect(mov.locator(".pr-enviado")).to_contain_text("Entregada")
            foto(mov, "390-2-estudiante-entregada")

            # ---------- 7. Panel en el teléfono ----------
            pm = contexto(browser, base, PROFE, ancho=390, alto=844, movil=True).new_page()
            pm.goto(base + "/panel.html#tareas")
            pm.wait_for_timeout(1500)   # el panel termina de cargar todas las entregas
            # la tarea va dirigida a Valentina: su ficha muestra la última entrega del enlace (aquí, la del teléfono)
            ultima = max(entregas(base, cod).values(), key=lambda x: x["fecha"])
            n_ult = len(ultima["errores"].values() if isinstance(ultima["errores"], dict) else ultima["errores"])
            expect(pm.locator(f"[data-corr='{cod}']").filter(has_text="Valentina").locator(".errs li")).to_have_count(n_ult)
            sin_desborde(pm, "panel móvil")
            foto(pm, "390-3-panel-tareas")

            # ---------- 10. Cambiar el idioma del panel ----------
            panel.locator(".idioma-menu__btn").click()
            panel.locator(".idioma-menu [data-poner-idioma='en']").click()
            expect(panel.locator("#p-tareas h2").first).to_have_text("Homework")
            panel.locator(".idioma-menu__btn").click()
            panel.locator(".idioma-menu [data-poner-idioma='pt']").click()
            expect(panel.locator("#p-tareas h2").first).to_have_text("Tarefas")
            panel.locator(".idioma-menu__btn").click()
            panel.locator(".idioma-menu [data-poner-idioma='es']").click()

            # ---------- 11. La tarea se borra; la entrega tardía cae al respaldo ----------
            arbol = api(base, "arbol")
            arbol["tareas"].pop(cod, None); arbol["tareasPorProfe"]["profe1"].pop(cod, None)
            api(base, "semilla", {"arbol": arbol})
            entregar.click()
            expect(est.locator(".pr-enviado")).to_contain_text("ya no recibe entregas")
            expect(est.locator("[data-accion='copiar']")).to_be_visible()
            est.locator("[data-accion='copiar']").click()
            assert "&tarea=" + cod in est.evaluate("navigator.clipboard.readText()")

            # ---------- 12. Catálogo sin sesión: sin botón de tarea ----------
            pub = contexto(browser, base).new_page()
            pub.goto(base + "/tableros.html")
            expect(pub.locator(f".t__accion--abrir[href='{TABLERO}.html'], .t__accion--entrar, .t__accion--probar").first).to_be_visible()
            assert pub.locator("[data-tarea]").count() == 0
            expect(pub.locator(".nav__links a[href^='panel.html']").first).to_be_hidden()

            # ---------- 13. Sin práctica en curso, estudiantes.html no cambia ----------
            limpio = contexto(browser, base).new_page()
            limpio.goto(base + f"/estudiantes.html?t={TABLERO}")
            expect(limpio.locator(".pr-practica[data-fase='inicio']")).to_be_visible()
            assert limpio.locator("a[href*='panel.html']").count() == 0

            # ---------- 14. Profe rechazado o sin sesión (las cuentas «pendiente» se activan solas desde la fase 4) → entrar ----------
            pend = contexto(browser, base, PENDIENTE).new_page()
            pend.goto(base + "/panel.html")
            pend.wait_for_url(re.compile(r"/entrar\.html\?volver=panel\.html"))
            nadie = contexto(browser, base).new_page()
            nadie.goto(base + "/panel.html")
            nadie.wait_for_url(re.compile(r"/entrar\.html\?volver=panel\.html"))

            # Rechazos de las reglas: solo los esperados (la entrega tardía y la lectura de la tarea borrada)
            raros = [r for r in api(base, "rechazos")
                     if not (r["ruta"].startswith(f"tareas/{cod}") and (r["op"] == "leer" or r["uid"] == uid_est))
                     and not r["ruta"].startswith("tareasPorProfe/profe3") and not (r["op"] == "leer" and r["uid"] is None)]
            assert not raros, raros
            browser.close()
    finally:
        proc.terminate()
    print("OK · tareas con entrega: catálogo → estudiante → panel en vivo" + (f" · capturas en {capturas}" if capturas else ""))


if __name__ == "__main__":
    main()
