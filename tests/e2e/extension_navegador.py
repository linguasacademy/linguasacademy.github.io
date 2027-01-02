#!/usr/bin/env python3
"""La extensión de Chrome (extension/) instalada de verdad en Chromium, con profe y estudiante en dos perfiles.

Uso: xvfb-run -a -s "-screen 0 1366x768x24" python3 tests/e2e/extension_navegador.py [--capturas DIR]
Necesita Chromium completo (no headless shell). El sitio se sirve en su dirección real (helpers/sitio-https.mjs) con la
base emulada y sus reglas. El panel es el panel lateral de verdad, abierto con chrome.sidePanel.
Con --parte camino (del enlace a la clase) --parte cuenta (crear la cuenta) --parte ancho (el panel al máximo) o --parte clase (lo que pasa con la sala abierta) corre solo esa; se pueden correr a la vez.
Sale con 0 si todo pasa; 77 si no hay Playwright, pantalla o Chromium.
"""
from __future__ import annotations

import base64, json, os, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    import tareas_navegador as tn
    import websocket  # websocket-client
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados"); sys.exit(77)
if not os.environ.get("DISPLAY"):
    print("SKIP: sin pantalla (xvfb-run)"); sys.exit(77)

ROOT = Path(__file__).resolve().parents[2]
EXT = ROOT / "extension"
SITIO = "https://linguasacademy.github.io"
TABLERO = "a1-en-el-cafe"
FICHA = "m0a1b2c3d4"
COD = "enlace0000000001"
CLAVE = os.urandom(32)
PROFE = {"uid": "profe1", "isAnonymous": False, "provider": "google.com", "email": "ana@ejemplo.co", "displayName": "Ana Profe"}
EST = {"uid": "est1", "isAnonymous": False, "provider": "google.com", "email": "julian@ejemplo.co", "displayName": "Julián Pérez"}
CAP = Path(sys.argv[sys.argv.index("--capturas") + 1]) if "--capturas" in sys.argv else None
PARTE = sys.argv[sys.argv.index("--parte") + 1] if "--parte" in sys.argv else ""
hechos = []
NAVS = []


def ok(nombre):
    hechos.append(nombre); print("  ok ", nombre, flush=True)


def espera(f, que, seg=20):
    fin = time.time() + seg
    ult = None
    while time.time() < fin:
        try:
            ult = f()
            if ult: return ult
        except Exception as e:
            ult = e
        time.sleep(.25)
    foto("fallo")
    raise AssertionError(f"no pasó: {que} (último: {ult!r})")


class Doc:
    """Un documento por CDP directo: Playwright no muestra el panel lateral ni el documento oculto."""
    def __init__(self, url):
        self.ws = websocket.create_connection(url, suppress_origin=True, timeout=30); self.n = 0

    def manda(self, metodo, **params):
        self.n += 1
        self.ws.send(json.dumps({"id": self.n, "method": metodo, "params": params}))
        while True:
            r = json.loads(self.ws.recv())
            if r.get("id") == self.n:
                assert "error" not in r, r
                return r["result"]

    def js(self, expr, gesto=False):
        r = self.manda("Runtime.evaluate", expression=expr, awaitPromise=True, returnByValue=True, userGesture=gesto)
        assert "exceptionDetails" not in r, r["exceptionDetails"]
        return r["result"].get("value")

    def clic(self, sel):
        """Clic de verdad (con gesto), en el centro del elemento."""
        x, y = espera(lambda: self.js(f"(() => {{ const e = document.querySelector({json.dumps(sel)}); if (!e || !e.checkVisibility()) return null; e.scrollIntoView({{block:'nearest'}}); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }})()"), "se ve " + sel)
        for tipo in ("mousePressed", "mouseReleased"):
            self.manda("Input.dispatchMouseEvent", type=tipo, x=x, y=y, button="left", clickCount=1)

    def foto(self, nombre):
        if CAP: CAP.mkdir(parents=True, exist_ok=True); (CAP / (nombre + ".png")).write_bytes(base64.b64decode(self.manda("Page.captureScreenshot")["data"]))

    def ve(self, sel):
        return self.js(f"(() => {{ const e = document.querySelector({json.dumps(sel)}); return !!e && e.checkVisibility(); }})()")


class Nav:
    """Un Chromium con la extensión recién instalada."""
    def __init__(self, p, puerto, tmp, nombre, abre="about:blank", instalar=True):
        perfil = Path(tmp) / nombre
        a, self.tubo = os.pipe(); self.resp, d = os.pipe()   # la instalación entra por aquí, como en la tienda: con el navegador ya abierto

        def tuberia():
            os.dup2(a, 20); os.dup2(d, 21); os.dup2(20, 3); os.dup2(21, 4)
        self.proc = subprocess.Popen([p.chromium.executable_path if Path(p.chromium.executable_path).exists() else os.environ["CHROMIUM"],
            f"--user-data-dir={perfil}", "--remote-debugging-pipe", "--enable-unsafe-extension-debugging", "--no-proxy-server", "--ignore-certificate-errors", "--no-sandbox",
            "--test-type", "--no-first-run", "--no-default-browser-check", "--password-store=basic", "--lang=es",
            f"--host-resolver-rules=MAP linguasacademy.github.io 127.0.0.1:{puerto}, MAP www.gstatic.com 127.0.0.1:{puerto}, MAP * ~NOTFOUND, EXCLUDE 127.0.0.1",
            "--remote-debugging-port=0", "--remote-allow-origins=*", "--window-position=0,0", "--window-size=1366,768", abre],
            env={**os.environ, "LANGUAGE": "es"}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, preexec_fn=tuberia, close_fds=False)
        self.puerto = espera(lambda: (perfil / "DevToolsActivePort").read_text().split()[0], "puerto de depuración")
        self.nav = p.chromium.connect_over_cdp(f"http://127.0.0.1:{self.puerto}")
        self.ctx = self.nav.contexts[0]
        self.ctx.set_default_timeout(20000)
        NAVS.append(self)
        if instalar: self.instalar()

    def instalar(self):
        os.write(self.tubo, json.dumps({"id": 1, "method": "Extensions.loadUnpacked", "params": {"path": str(EXT)}}).encode() + b"\0")
        r = os.read(self.resp, 65536); assert b'"result"' in r, r
        self.id = espera(lambda: next((x["url"].split("/")[2] for x in self.destinos() if x["url"].endswith("/fondo.js")), None), "servicio de la extensión")

    def destinos(self):
        with urllib.request.urlopen(f"http://127.0.0.1:{self.puerto}/json") as r:
            return json.loads(r.read())

    def doc(self, trozo, padre=None, seg=20):
        """El documento cuya dirección contiene «trozo»; con padre, el marco de ese documento."""
        def busca():
            l = self.destinos()
            pid = next((x["id"] for x in l if padre and x["url"].endswith(padre)), None)
            return next((x for x in l if trozo in x["url"] and "webSocketDebuggerUrl" in x and (not padre or (pid and x.get("parentId") == pid))), None)
        return Doc(espera(busca, "documento " + trozo, seg)["webSocketDebuggerUrl"])

    def panel(self): return Doc(espera(lambda: next((x for x in self.destinos() if x["url"] == f"chrome-extension://{self.id}/panel.html"), None), "panel")["webSocketDebuggerUrl"])
    def marco(self, trozo=SITIO, seg=20): return self.doc(trozo, f"{self.id}/panel.html", seg)

    def sesion(self, usuario):
        pg = self.ctx.new_page(); pg.goto(SITIO + "/privacidad.html")
        pg.evaluate("u => localStorage.setItem('__fb_anon', JSON.stringify(u))", usuario)
        pg.close()

    def abrir_panel(self):
        pg = self.ctx.new_page(); pg.goto(f"chrome-extension://{self.id}/opciones.html")
        d = Doc(espera(lambda: next((x for x in self.destinos() if x["url"].endswith("/opciones.html")), None), "opciones")["webSocketDebuggerUrl"])
        v = d.js("chrome.windows.getCurrent().then(w => w.id)")
        d.js(f"chrome.sidePanel.open({{windowId: {v}}})", gesto=True)
        pg.close()


def clic_pantalla(x, y, hasta=None):
    """Clic (o arrastre) de verdad en la pantalla: las notificaciones y el borde del panel no son páginas."""
    from Xlib import X, display
    from Xlib.ext import xtest
    d = display.Display()
    def mover(a, b): xtest.fake_input(d, X.MotionNotify, x=a, y=b); d.sync(); time.sleep(.03)
    mover(x - 5, y); mover(x, y); time.sleep(.3)
    xtest.fake_input(d, X.ButtonPress, 1); d.sync(); time.sleep(.1)
    if hasta:
        for k in range(1, 21): mover(x + (hasta - x) * k // 20, y)
    xtest.fake_input(d, X.ButtonRelease, 1); d.sync()


def foto(nombre):
    if CAP:
        CAP.mkdir(parents=True, exist_ok=True)
        subprocess.run(["import", "-window", "root", str(CAP / (nombre + ".png"))], check=False)


def sembrar(base, unido=False):
    ahora = int(time.time() * 1000)
    a = {"admins": {}, "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
         "claves": {TABLERO: base64.urlsafe_b64encode(CLAVE).decode().rstrip("=")},
         "alumnos": {"profe1": {FICHA: {"nombre": "Julián Pérez", "unido": ahora - 86400000, "manual": True, "enlace": COD, "idioma": "es", "nivel": "A1"}}},
         "enlaces": {COD: {"profe": "profe1", "alumno": FICHA, "nombre": "Julián Pérez", "nombreProfe": "Ana Profe", "creado": ahora - 86400000}}}
    if unido:
        a["alumnos"]["profe1"][FICHA].update(cuenta="est1", cuentaNombre="Julián Pérez")
        a["estudiantes"] = {"est1": {"nombre": "Julián Pérez", "creado": ahora, "enlace": COD, "profes": {"profe1": "Ana Profe"}}}
        a["cuentaEn"] = {"est1": {"profe1": FICHA}}
    tn.api(base, "semilla", {"arbol": a})


def main():
    proc, base = tn.servidor()
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        t = Path(tmp)
        subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", str(t / "k.pem"), "-out", str(t / "c.pem"), "-days", "2", "-subj", "/CN=linguasacademy.github.io"], check=True, capture_output=True)
        html = Path(os.environ.get("TABLERO_HTML") or "/dev/null").read_bytes() or b"<!doctype html><html lang='es'><body><main><h1>En el cafe</h1></main><script src='vivo.js'></script></body></html>"
        iv = os.urandom(12); (t / "b.bin").write_bytes(iv + AESGCM(CLAVE).encrypt(iv, html, None))
        https = subprocess.Popen(["node", str(ROOT / "tests/e2e/helpers/sitio-https.mjs"), base.rsplit(":", 1)[1], str(t / "k.pem"), str(t / "c.pem"), str(t / "b.bin")], stdout=subprocess.PIPE, text=True)
        puerto = https.stdout.readline().split()[1]
        sembrar(base)
        try:
            with sync_playwright() as p:
                if PARTE in ("", "camino"): camino(p, puerto, tmp, base)
                if PARTE in ("", "cuenta"): cuenta(p, puerto, tmp, base)
                if PARTE in ("", "ancho"):
                    for n in NAVS: n.proc.kill()
                    ancho(p, puerto, tmp, base)
                if PARTE in ("", "clase"):
                    for n in NAVS: n.proc.kill()
                    sembrar(base, unido=True); clase(p, puerto, tmp, base)
        finally:
            for n in NAVS: n.proc.kill()
            https.terminate(); proc.terminate()
    print(f"extension: {len(hechos)} comprobaciones, todo bien")


def rama(base, *r):
    o = tn.api(base, "arbol")
    for k in r: o = (o or {}).get(k) if isinstance(o, dict) else None
    return o


def camino(p, puerto, tmp, base):
    arbol = lambda *r: rama(base, *r)
    # ---------- profe ----------
    profe = Nav(p, puerto, tmp, "profe")
    profe.abrir_panel()
    pan = profe.panel()
    espera(lambda: pan.js("document.querySelector('[data-rol=profe]').textContent") == "Soy profe", "el panel pregunta quién es, en español")
    foto("01-elegir")
    pan.clic("[data-rol=profe]")
    espera(lambda: pan.ve("#acceso"), "sin sesión, el panel pide entrar"); foto("02-acceso")
    ok("sin sesión, el panel pide entrar")
    # entra en una pestaña normal: el panel se entera solo
    profe.sesion(PROFE)
    pg = profe.ctx.new_page(); pg.goto(SITIO + "/panel.html")
    espera(lambda: pan.ve("#marco") and not pan.ve("#acceso"), "el panel sigue tras entrar en la pestaña")
    m = profe.marco("/panel.html")
    espera(lambda: "Juli" in m.js("document.body.innerText"), "Mi espacio con sus estudiantes, dentro del panel"); pg.close()
    time.sleep(1); foto("03-profe-inicio"); ok("el panel usa la sesión del navegador y se entera al entrar en otra pestaña")
    # abre un tablero con ese estudiante: «Empezar la clase» aparece en la barra y el botón de siempre no se repite
    m.js(f"location.href = '{TABLERO}.html?con={FICHA}'")
    m = profe.marco(f"/{TABLERO}.html")
    espera(lambda: ofrece(pan, m), "«Empezar la clase» en la barra", 10); time.sleep(1.5); foto("04-profe-tablero")
    assert ofrece(pan, m) == 1 and not m.ve("#vivoChip .abre"), "el botón de empezar sale dos veces"
    assert pan.ve("#inicio") + m.ve("[data-la-casa]") == 1, "la casita sale dos veces"
    ok("con un tablero abierto, la barra ofrece «Empezar la clase» y el botón no se repite")

    # ---------- estudiante: del enlace del profe a quedar unido ----------
    est = Nav(p, puerto, tmp, "est", SITIO + "/extension.html?enlace=" + COD, instalar=False)
    pe = espera(lambda: next((x for x in est.ctx.pages if "/extension.html" in x.url), None), "la página de instalación")
    assert pe.locator("#agregar").is_visible(); foto("04b-estudiante-instalar")
    est.instalar()
    pe.wait_for_url("**/estudiantes.html?enlace=" + COD)
    ok("al instalarse, la extensión sigue sola al enlace del profe")
    pe.wait_for_selector(".perfil__google, .pb--pri"); time.sleep(.5); foto("05-estudiante-enlace")
    pe.evaluate("u => { sessionStorage.setItem('__fb_google', JSON.stringify(u)); }", EST)
    pe.locator(".perfil__google, .pb--pri").first.click()
    espera(lambda: arbol("alumnos", "profe1", FICHA, "cuenta") == "est1", "la cuenta queda unida a la ficha")
    pe.evaluate("u => localStorage.setItem('__fb_anon', JSON.stringify(u))", EST)   # el SDK real comparte la sesión entre pestañas; el falso la deja solo en esta
    ok("el estudiante entra con Google y queda unido al profe")
    vig = Doc(espera(lambda: next((x for x in est.destinos() if x["url"].endswith("/vigia.html")), None), "documento vigía")["webSocketDebuggerUrl"])
    vig.js("cargar()")
    mv = est.doc("perfil=1&vigia=", "/vigia.html")
    espera(lambda: mv.js("!!document.querySelector('.pf-vistas')"), "el vigía ve el perfil del estudiante")
    ok("el vigía está activo en segundo plano")
    pe.goto("about:blank")   # como en clase: otra página, ninguna del sitio
    sw = Doc(espera(lambda: next((x for x in est.destinos() if x["url"].endswith("/fondo.js")), None), "servicio")["webSocketDebuggerUrl"])
    assert sw.js("chrome.action.getBadgeText({})") == ""

    # ---------- el profe pulsa ----------
    empezar(pan, m)
    sala = espera(lambda: next(iter(arbol("salas") or {}), None), "la sala se crea")
    espera(lambda: any(c.get("sala") == sala for c in (arbol("clases", "profe1") or {}).values()), "la clase apunta la sala")
    t0 = time.time()
    espera(lambda: sw.js("chrome.action.getBadgeText({})") == "1", "el icono del estudiante avisa")
    seg = time.time() - t0
    assert "clase" in sw.js("chrome.notifications.getAll()"), "no salió la notificación"
    c = sw.js("chrome.storage.session.get('clase')")["clase"]
    assert c["sala"] == sala and c["tablero"] == TABLERO and "Ana Profe" in c["texto"], c
    time.sleep(1); foto("06-estudiante-solicitud")
    ok(f"al estudiante le llega la solicitud ({seg:.1f} s después de crearse la sala)")
    espera(lambda: not pan.ve("#empezar"), "en la sala ya no se ofrece empezar")
    m = profe.marco("sala=" + sala)
    # ---------- el estudiante acepta ----------
    # toca «Entrar a la clase» en la notificación, con el panel cerrado
    time.sleep(float(os.environ.get("ESPERA", 0)))   # ESPERA=45: el servicio de la extensión habría tenido tiempo de dormirse
    clic_pantalla(1090, 731); pes = est.panel()
    me = est.marco("sala=" + sala)
    espera(lambda: me.js("!!document.querySelector('#mesa')") , "el tablero abre para el estudiante")
    espera(lambda: len(arbol("salas", sala, "pres") or {}) >= 2, "los dos están en la sala"); time.sleep(2); foto("08-estudiante-en-clase")
    espera(lambda: sw.js("chrome.action.getBadgeText({})") == "" and "clase" not in sw.js("chrome.notifications.getAll()"), "al entrar se quita el aviso")
    ok("acepta en la notificación: el panel se abre ya en la clase y se quita el aviso")


PROPIO = "#barra button[data-la-empezar]"   # «Empezar clase» en la barra del tablero: entonces el panel no pone el suyo


def ofrece(pan, m): return pan.ve("#empezar") + m.ve(PROPIO + ".abre")


def empezar(pan, m):
    """El único botón de empezar que se ve: el de la barra del tablero o, si el tablero no lo trae, el del panel."""
    espera(lambda: ofrece(pan, m) and (time.sleep(.6) or ofrece(pan, m)), "se ofrece empezar"); n = ofrece(pan, m)   # dos veces: el panel puede mostrar aún lo de la página anterior
    assert n == 1, f"botones de empezar a la vista: {n} (panel {pan.ve('#empezar')}, tablero {m.js('location.href')}, {pan.js('JSON.stringify(pagina)')})"
    m.clic(PROPIO) if m.ve(PROPIO) else pan.clic("#empezar")


def mandos(m):
    espera(lambda: m.ve("#vivoChip .cp") or m.ve(PROPIO + ".en"), "los mandos de la sala"); time.sleep(.5)
    if not m.ve("#vivoChip .cp"): m.clic(PROPIO + ".en")
    espera(lambda: m.ve("#vivoChip .cp"), "el menú de la clase")


def servicio(nav): return Doc(espera(lambda: next((x for x in nav.destinos() if x["url"].endswith("/fondo.js")), None), "servicio")["webSocketDebuggerUrl"])


def clase(p, puerto, tmp, base):
    """Con el profe y el estudiante ya unidos: copiar el enlace, rechazar, cerrar la sala, volver a abrir, aceptar desde el aviso."""
    arbol = lambda *r: rama(base, *r)
    est = Nav(p, puerto, tmp, "est2"); est.sesion(EST)
    sw = servicio(est); sw.js("chrome.storage.local.set({rol: 'estudiante'})")
    profe = Nav(p, puerto, tmp, "profe2"); profe.sesion(PROFE)
    servicio(profe).js("chrome.storage.local.set({rol: 'profe'})")
    profe.abrir_panel(); pan = profe.panel()
    m = profe.marco("/panel.html"); espera(lambda: "Juli" in m.js("document.body.innerText"), "Mi espacio en el panel")
    est.abrir_panel(); pes = est.panel(); espera(lambda: pes.ve("#marco"), "panel del estudiante")

    def abrir():
        antes = set(arbol("salas") or {})
        m = profe.marco("/panel.html")
        m.js(f"location.href = '{TABLERO}.html?con={FICHA}'")
        m = profe.marco("?con="); espera(lambda: pan.js("!!pagina && !pagina.sala && pagina.ruta.includes('con=')"), "el panel ya ve el tablero")
        empezar(pan, m)
        sala = espera(lambda: next(iter(set(arbol("salas") or {}) - antes), None), "la sala se crea")
        espera(lambda: sw.js("chrome.action.getBadgeText({})") == "1", "llega la solicitud")
        return sala, profe.marco("sala=" + sala)

    sala, m = abrir()
    mandos(m); time.sleep(1); pan.foto("10-profe-sala")
    assert m.js("document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('#barra button, #vivoChip button, #vivoChip a')].filter(e => e.checkVisibility()).every(e => { const r = e.getBoundingClientRect(); return r.x >= 0 && r.right <= document.documentElement.clientWidth; })"), "en el panel estrecho algo se sale"
    m.clic("#vivoChip .cp")
    espera(lambda: "Copiado" in m.js("document.querySelector('#vivoChip .cp').textContent"), "copia el enlace", 5)
    ok("el profe copia el enlace del estudiante desde el panel")

    # el estudiante dice que ahora no: la solicitud se va de la barra y la clase sigue disponible
    me = est.marco("/estudiantes.html")
    me.js("location.href = 'tableros.html'"); est.marco("/tableros.html")
    espera(lambda: pes.ve("#solicitud"), "en otra página, la solicitud sale arriba"); pes.foto("11-solicitud")
    pes.clic("#solNo"); espera(lambda: not pes.ve("#solicitud"), "se quita")
    assert len(arbol("salas", sala, "pres") or {}) == 1, "entró sin aceptar"
    ok("si el estudiante no acepta, no entra")

    # el profe cierra: el aviso desaparece
    mandos(m); m.clic("#vivoChip .sale"); m.clic("#vivoChip .si")
    espera(lambda: arbol("salas", sala, "cerrada"), "la sala se cierra")
    espera(lambda: sw.js("chrome.action.getBadgeText({})") == "" and "clase" not in sw.js("chrome.notifications.getAll()"), "al cerrar la sala se quita el aviso")
    m = profe.marco("/" + TABLERO + ".html"); espera(lambda: ofrece(pan, m), "se puede empezar otra vez")
    ok("al cerrar la sala se quita el aviso")

    # otra clase: se acepta desde la barra del panel
    profe.marco("/" + TABLERO + ".html").js("location.href = 'panel.html'")
    sala, m = abrir()
    pes.clic("#solEntrar"); me = est.marco("sala=" + sala)
    espera(lambda: len(arbol("salas", sala, "pres") or {}) >= 2, "los dos en la sala")
    espera(lambda: sw.js("chrome.action.getBadgeText({})") == "", "se quita el aviso")
    ok("la clase siguiente avisa de nuevo y se acepta desde la barra del panel")
    # lo que toca el estudiante le llega al profe
    listo = "window.LIBRO_LISTO === true && !document.documentElement.classList.contains('lb-prep') && !document.querySelector('.pz--espera')"   # los círculos salen cuando la foto cargó o se rindió
    espera(lambda: me.js(listo) and m.js(listo), "las dos páginas preparadas"); time.sleep(.5); me.clic(".pto"); espera(lambda: m.js("/la persona que trae lo que pides/.test(document.body.innerText)"), "el clic llega al profe", 8)
    pan.foto("12-profe-ve-clic"); pes.foto("12-estudiante-clic"); ok("lo que toca el estudiante en su panel se ve en el del profe")

    # el profe cierra el panel en plena clase y lo vuelve a abrir
    pan.manda("Page.enable"); pan.js("setTimeout(() => window.close(), 50)")
    espera(lambda: not any(x["url"].endswith("/panel.html") for x in profe.destinos()), "el panel se cierra")
    profe.abrir_panel(); pan = profe.panel(); m = profe.marco("sala=" + sala)
    espera(lambda: m.js("!!document.querySelector('#vivoChip')"), "el profe vuelve a su sala"); time.sleep(1); pan.foto("13-profe-vuelve")
    assert not pan.ve("#empezar"), "ofrece empezar una clase que ya está abierta"
    ok("si el profe cierra el panel, al abrirlo vuelve a su clase")
    # el estudiante sale de su cuenta en otra pestaña: no queda nada suyo ni avisos
    pg = est.ctx.new_page(); pg.goto(SITIO + "/estudiantes.html?perfil=1"); pg.wait_for_function("window.LA_ACCESO || window.LinguasAuth || window.LA_FB")
    pes.clic("#inicio"); espera(lambda: est.marco("/estudiantes.html").js("!!document.querySelector('.pf-vistas')"), "su perfil en el panel")
    pg.evaluate("() => { for (const k of ['__fb_anon', 'la-cuenta', 'la-estudiante', 'la-perfil']) localStorage.removeItem(k); }")
    espera(lambda: pes.ve("#acceso"), "el panel pide entrar"); assert pes.ve("#crear") and not pes.ve("#entrar")
    espera(lambda: sw.js("chrome.storage.session.get('clase')").get("clase") is None, "sin cuenta no hay solicitud"); pg.close()
    ok("si el estudiante sale de su cuenta, el panel y los avisos se limpian")


def ancho(p, puerto, tmp, base):
    """El panel abierto al máximo en una ventana de 1280: la página del tablero se ve entera, sin cortes, y se usa."""
    sembrar(base, unido=True)
    profe = Nav(p, puerto, tmp, "ancho"); profe.sesion(PROFE); sw = servicio(profe)
    sw.js("chrome.windows.getCurrent().then(w => chrome.windows.update(w.id, {left: 0, top: 0, width: 1280, height: 728}))")
    sw.js("chrome.storage.local.set({rol: 'profe'})")
    profe.abrir_panel(); pan = profe.panel(); m = profe.marco("/panel.html"); espera(lambda: "Juli" in m.js("document.body.innerText"), "Mi espacio")
    for borde in (908, 906, 904, 912):   # el borde del panel se arrastra como lo haría el profe
        if pan.js("innerWidth") < 800: clic_pantalla(borde, 400, 100); time.sleep(.7)
    assert pan.js("innerWidth") > 800, "el panel no se pudo ensanchar"
    m.js(f"location.href = '{TABLERO}.html?con={FICHA}'"); m = profe.marco("?con="); empezar(pan, m)
    sala = espera(lambda: next(iter(rama(base, "salas") or {}), None), "la sala se crea"); m = profe.marco("sala=" + sala)
    mandos(m); espera(lambda: m.js("document.documentElement.hasAttribute('data-la-recorte')"), "el tablero toma la medida del panel"); time.sleep(.5)
    fuera = m.js("""(() => { const k = document.querySelector('#vivoChip').getBoundingClientRect();
        return [...document.querySelectorAll('.doble, .flecha, #vivoChip button, #vivoChip a, #barra button')].filter(e => e.checkVisibility()).map(e => [e.id || e.className, e.getBoundingClientRect()])
          .filter(([n, r]) => r.left < 56 || r.right > 1224 || r.top < 0 || r.bottom > innerHeight || (!document.querySelector('#vivoChip.arriba') && /flecha|ant|sig|doble/.test(n) && r.bottom > k.top && r.right > k.left && r.left < k.right)).map(([n]) => n); })()""")
    assert not fuera and m.js("document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth"), fuera
    foto("30-ancho"); ok("con el panel ancho, la página se ve entera junto a la llamada")
    # un clic de verdad en la pantalla, sobre la flecha ya achicada
    x, y = m.js("(() => { const r = document.querySelector('#sig').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()")
    w, h = pan.js("[innerWidth, innerHeight]"); r = pan.js("(() => { const r = marco.getBoundingClientRect(); return [r.x, r.y, r.width / 1280]; })()")
    antes = m.js("document.querySelector('#barra').innerText")
    clic_pantalla(round(1270 - w + r[0] + x * r[2]), round(718 - h + r[1] + y * r[2]))
    espera(lambda: m.js("document.querySelector('#barra').innerText") != antes, "la flecha pasa de página", 5); ok("los clics caen donde se ven")
    # en grande: pasa a una pestaña, el panel se cierra y la sala es la misma
    pan.clic("#pestana"); espera(lambda: any("sala=" + sala in d["url"] and d["type"] == "page" for d in profe.destinos()), "se abre la pestaña")
    espera(lambda: not any(d["url"].endswith("/panel.html") and "chrome-extension" in d["url"] for d in profe.destinos()), "el panel se cierra"); time.sleep(2); foto("31-grande")
    ok("«Tablero en grande» sigue la misma clase en una pestaña")


def cuenta(p, puerto, tmp, base):
    """Desde la portada: instalar, crear la cuenta y, sin aprobar todavía, no poder empezar una clase."""
    nuevo = Nav(p, puerto, tmp, "nuevo", SITIO + "/extension.html", instalar=False)
    pg = espera(lambda: next((x for x in nuevo.ctx.pages if "/extension.html" in x.url), None), "la página de instalación")
    nuevo.instalar(); pg.wait_for_url("**/entrar.html?rol=profe#crear")
    espera(lambda: pg.locator("[data-modo=crear].on").is_visible(), "pide crear la cuenta"); foto("40-crear")
    ok("al instalarla desde la portada, lleva a crear la cuenta")
    nuevo.abrir_panel(); pan = nuevo.panel()
    espera(lambda: pan.ve("#acceso") and pan.ve("#crear"), "sin cuenta, el panel solo ofrece crearla"); pan.foto("41-panel-sin-cuenta")
    assert not pan.ve("#empezar") and not pan.ve("#marco"), "se puede usar sin cuenta"
    n = len(nuevo.ctx.pages); pan.clic("#crear"); espera(lambda: sum("rol=profe" in d["url"] for d in nuevo.destinos()) == 2, "abre crear cuenta")
    ok("sin cuenta, el panel no deja usar nada y ofrece crearla")
    nuevo.sesion({"uid": "profe9", "isAnonymous": False, "provider": "google.com", "email": "luz@ejemplo.co", "displayName": "Luz Profe"})
    pg.goto(SITIO + "/entrar.html?rol=profe")
    espera(lambda: pan.ve("#marco") and not pan.ve("#acceso"), "el panel sigue al crear la cuenta")
    m = nuevo.marco("/entrar.html"); espera(lambda: m.ve("[data-modo=confirmar]"), "pide los datos del profe"); time.sleep(.8); pan.foto("42-datos")   # la página entra con una transición: el botón aún se mueve
    m.js("document.querySelector('[name=idiomas]').checked = true"); m.clic("[data-modo=confirmar] [type=submit]")
    espera(lambda: m.ve("[data-modo=estado]"), "dice que está en revisión"); time.sleep(.6); pan.foto("43-revision")
    assert not pan.ve("#empezar") and not pan.ve("#acceso")
    tn.api(base, "semilla", {"arbol": {**tn.api(base, "arbol"), "profes": {**rama(base, "profes"), "profe9": {**rama(base, "profes", "profe9"), "estado": "aprobado"}}}})
    pan.clic("#inicio"); nuevo.marco("/panel.html"); espera(lambda: pan.ve("#marco"), "aprobada, entra"); time.sleep(1); pan.foto("44-aprobada")
    ok("con la cuenta en revisión lo dice; aprobada, abre Mi espacio")


if __name__ == "__main__":
    main()
