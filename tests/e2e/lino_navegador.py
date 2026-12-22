#!/usr/bin/env python3
"""Juego de Lino (auditoría del 21-dic-2026): estabilidad, fluidez, sala en vivo y desmontaje.

Uso: python3 tests/e2e/lino_navegador.py [--medir] [--capturas DIR] [--tablero a1-donde-esta-el-gato]
Sirve el repositorio con helpers/rtdb-servidor.mjs (reglas reales) y el SDK falso de Firebase. El tablero
es el original del proyecto (en /mnt/project-files/tableros-libro/originales-sin-credito/ o en la carpeta de
LINO_ORIGINAL), cifrado con una clave de prueba como los de verdad. Comprueba:
  1. recoger todas las palabras no cambia el tamaño ni la posición del escenario, del álbum ni del marcador;
  2. FPS mientras Lino corre y salta (se informa; falla por debajo de 50 en el computador de pruebas);
  3. un error en un reto no rehace la tarjeta: lo escrito y las opciones descartadas se quedan y
     la tarjeta no cambia de tamaño;
  4. reiniciar la doble 20 veces deja un solo juego escuchando el teclado (sin eventos acumulados);
  5. sala en vivo (profe y estudiante): el estudiante mueve a Lino 4 s; en la pantalla del profe el
     movimiento es continuo (sin tirones), las posiciones no entran en el registro guardado de la doble
     y se mide el tráfico de la base (escrituras y bytes por segundo);
  6. mantener pulsada una dirección 6 s sigue moviendo a Lino en las dos pantallas;
  7. el profe interviene con el teclado y el control vuelve al estudiante.
Con --medir solo imprime las cifras (para el antes y el después). Sale con 0 si todo pasa; 77 sin Playwright.
"""
from __future__ import annotations

import base64
import json
import os
import re
import statistics
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

ARGS = sys.argv[1:]
MEDIR = "--medir" in ARGS
CAPTURAS = ARGS[ARGS.index("--capturas") + 1] if "--capturas" in ARGS else None
TABLERO = ARGS[ARGS.index("--tablero") + 1] if "--tablero" in ARGS else "a1-donde-esta-el-gato"
ORIG = Path(os.environ.get("LINO_ORIGINAL", "/mnt/project-files/tableros-libro/originales-sin-credito")) / (TABLERO + ".html")
CLAVE = os.urandom(32)
CIFRADO = None
FALLAS: list[str] = []
CIFRAS: dict = {}
R = "document.querySelector('.doble.activa [data-lino]')"


def falla(msg):
    FALLAS.append(msg)
    print("  FALLA:", msg)


def binario() -> bytes:
    global CIFRADO
    if CIFRADO is None:
        iv = os.urandom(12)
        CIFRADO = iv + AESGCM(CLAVE).encrypt(iv, ORIG.read_bytes(), None)
    return CIFRADO


# cuenta los oyentes del teclado que siguen vivos (los quitados o abortados no cuentan)
OYENTES = """
(() => {
  const vivos = new Set(); window.__oyentes = vivos;
  const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.addEventListener = function (t, f, o) {
    if (this === window && (t === 'keydown' || t === 'keyup' || t === 'blur') && f) {
      const cap = !!(o === true || (o && o.capture)), e = { t, f, cap, yo: this };
      vivos.add(e);
      const sig = o && typeof o === 'object' && o.signal;
      if (sig) { if (sig.aborted) vivos.delete(e); else sig.addEventListener('abort', () => vivos.delete(e)); }
    }
    return add.call(this, t, f, o);
  };
  EventTarget.prototype.removeEventListener = function (t, f, o) {
    const cap = !!(o === true || (o && o.capture));
    for (const e of vivos) if (e.yo === this && e.t === t && e.f === f && e.cap === cap) vivos.delete(e);
    return rem.call(this, t, f, o);
  };
})();
"""


def contexto(browser, base, usuario=None, ancho=1366, alto=650):
    ctx = tn.contexto(browser, base, usuario=usuario, ancho=ancho, alto=alto)
    ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin(\?.*)?$"), lambda r: r.fulfill(status=200, content_type="application/octet-stream", body=binario()))
    ctx.add_init_script(OYENTES)
    ctx.set_default_timeout(20000)
    return ctx


def semilla(base):
    tn.api(base, "semilla", {"arbol": {
        "admins": {}, "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "claves": {TABLERO: base64.urlsafe_b64encode(CLAVE).decode().rstrip("=")}}})


def listo(page):
    page.wait_for_function(f"(() => {{ const r = {R}; return r && r._av && r.querySelector('canvas').offsetHeight > 0; }})()")


def al_juego(page):
    """Abre la doble que tiene el juego (solo el profe conduce)."""
    page.wait_for_function("window.LIBRO_MOTOR && document.querySelector('[data-lino]') && document.querySelector('[data-lino]')._av")
    if "sala=" in page.url:   # en la sala, el profe conduce cuando ya está conectado a la base
        page.wait_for_function("Object.keys(window.LIBRO_MOTOR.vivo.TAB).length > 0")
    page.evaluate("""() => { const d = [...document.querySelectorAll('#mesa .doble')]; window.LIBRO_MOTOR.ir(d.findIndex(x => x.querySelector('[data-lino]'))); }""")
    listo(page)
    page.wait_for_timeout(400)


RECTS = f"""() => {{ const r = {R}, q = s => {{ const e = r.querySelector(s); if (!e) return null;
  const b = e.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; }};
  return {{ esc: q('.av-esc'), cv: q('canvas'), album: q('.av-album'), hud: q('.av-hud'), scroll: document.documentElement.scrollHeight - innerHeight }}; }}"""


def estable(page, nombre):
    """1. Recoger todas las palabras: nada cambia de tamaño ni de lugar."""
    page.locator(".doble.activa .av-jugar").click()
    page.wait_for_timeout(200)
    antes = page.evaluate(RECTS)
    n = page.evaluate(f"{R}._av.M.obj.filter(o => !o.trampa && !o.extra).length")
    cambios = []
    for i in range(n):
        page.evaluate(f"{R}._av.ev('w{i}')")
        page.wait_for_timeout(120)
        r = page.evaluate(RECTS)
        for k in ("esc", "cv", "album", "hud"):
            if r[k] != antes[k]:
                cambios.append((i, k, antes[k], r[k]))
    CIFRAS[nombre + ".cambios_al_recoger"] = len(cambios)
    if CAPTURAS:
        page.screenshot(path=f"{CAPTURAS}/{nombre}-todas-las-palabras.png")
    if cambios:
        falla(f"{nombre}: el juego cambió de tamaño o de lugar al recoger palabras: {cambios[:3]}")
    if antes["scroll"] > 1:
        falla(f"{nombre}: la página baja {antes['scroll']} px")


FPS = """(ms) => new Promise(ok => { const d = []; let u = 0; const t0 = performance.now();
  const f = t => { if (u) d.push(t - u); u = t; if (t - t0 < ms) requestAnimationFrame(f); else {
    d.sort((a, b) => a - b); const media = d.reduce((a, b) => a + b, 0) / d.length;
    ok({ fps: Math.round(1000 / media), p95_ms: Math.round(d[Math.floor(d.length * .95)] * 10) / 10, largos: d.filter(x => x > 25).length, n: d.length }); } };
  requestAnimationFrame(f); })"""


def fluidez(page, nombre):
    """2. FPS mientras corre y salta."""
    page.evaluate(f"(() => {{ const a = {R}._av; a.P.x = a.M.ini.x; a.P.y = a.M.ini.y; }})()")
    page.locator(".doble.activa .av-esc").focus()
    page.keyboard.down("ArrowRight")
    pr = page.evaluate_handle(FPS, 4000)
    for _ in range(8):
        page.wait_for_timeout(450)
        page.keyboard.press("Space")
    page.keyboard.up("ArrowRight")
    r = pr.json_value()
    CIFRAS[nombre + ".fps"] = r
    if r["fps"] < 50:
        falla(f"{nombre}: {r['fps']} FPS mientras corre (meta 60, mínimo 50)")


def caja(page):
    return page.evaluate(f"(() => {{ const b = {R}.querySelector('.av-card').getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; }})()")


def tarjeta(page, nombre):
    """3. Un error en un reto no rehace la tarjeta."""
    n = page.evaluate(f"{R}._av.M.puertas.length")
    for g in range(n):
        page.evaluate(f"{R}._av.ev('g{g}')")
        page.wait_for_timeout(400)
        t = page.evaluate(f"({R}._av.retoAct() || {{}}).tipo")
        if t == "escribe":
            page.locator(".doble.activa .av-in").fill("zzz mal")
            page.evaluate(f"{R}.querySelector('.av-in').__marca = 1")
            c0 = caja(page)
            page.locator(".doble.activa .av-comp").click()
            page.wait_for_timeout(300)
            c1 = caja(page)
            sigue = page.evaluate(f"(() => {{ const i = {R}.querySelector('.av-in'); return {{ marca: i.__marca === 1, valor: i.value }}; }})()")
            CIFRAS[nombre + ".escribe_tras_error"] = sigue | {"caja_antes": c0, "caja_despues": c1}
            if not sigue["marca"] or sigue["valor"] != "zzz mal":
                falla(f"{nombre}: tras un error la tarjeta se rehizo y se borró lo escrito ({sigue})")
            if c0 != c1:
                falla(f"{nombre}: la tarjeta de escribir cambió de tamaño o lugar al fallar ({c0} → {c1})")
        elif t == "elige":
            malas = page.evaluate(f"(() => {{ const r = {R}._av.retoAct(); return [...{R}.querySelectorAll('.av-op[data-j]')].map((b, k) => r.opciones[+b.dataset.j].ok ? -1 : k).filter(k => k >= 0); }})()")
            c0 = caja(page)
            page.locator(".doble.activa .av-op[data-j]").nth(malas[0]).click()
            page.wait_for_timeout(300)
            c1 = caja(page)
            dis = page.evaluate(f"[...{R}.querySelectorAll('.av-op[data-j]')].map(b => b.disabled)")
            CIFRAS[nombre + ".elige_tras_error"] = {"desactivadas": dis, "caja_antes": c0, "caja_despues": c1}
            if not dis[malas[0]]:
                falla(f"{nombre}: la opción descartada volvió a activarse")
            if c0 != c1:
                falla(f"{nombre}: la tarjeta de elegir cambió de tamaño o lugar al fallar ({c0} → {c1})")
            if CAPTURAS:
                page.screenshot(path=f"{CAPTURAS}/{nombre}-error-elige.png")
        page.evaluate(f"(() => {{ const a = {R}._av; a.S.reto = null; a.S.fb = ''; a.pintar(); }})()")
        page.wait_for_timeout(150)


def reinicios(page, nombre, veces=20):
    """4. Reiniciar la doble 20 veces: un solo juego escucha el teclado y el salto funciona."""
    cuenta = "[...window.__oyentes].filter(e => e.t === 'keydown' && String(e.f).includes('retoAct')).length"
    base = page.evaluate(cuenta)
    for _ in range(veces):
        page.locator("#reini").click()
        page.wait_for_timeout(60)
    page.wait_for_timeout(500)
    vivos = page.evaluate(cuenta)
    CIFRAS[nombre + ".oyentes_teclado"] = {"antes": base, "tras_20_reinicios": vivos}
    if vivos != base:
        falla(f"{nombre}: tras {veces} reinicios quedan {vivos} oyentes del teclado del juego (antes {base})")
    listo(page)
    page.locator(".doble.activa .av-jugar").click()
    page.locator(".doble.activa .av-esc").focus()
    y0 = page.evaluate(f"{R}._av.P.y")
    page.keyboard.press("Space")
    page.wait_for_timeout(150)
    y1 = page.evaluate(f"{R}._av.P.y")
    if not y1 < y0 - 0.3:
        falla(f"{nombre}: tras los reinicios el salto no responde ({y0:.2f} → {y1:.2f})")


MUESTRA = f"""(ms) => new Promise(ok => {{ const a = {R}._av, xs = [];
  const t0 = performance.now(); const f = t => {{ const v = a.vista || a.P; xs.push([t - t0, v.x, v.y]); if (t - t0 < ms) requestAnimationFrame(f); else ok(xs); }}; requestAnimationFrame(f); }})"""


def suavidad(xs):
    """Tirones visibles: cambios bruscos de velocidad entre dos fotogramas seguidos."""
    vs = []
    for (t0, x0, y0), (t1, x1, y1) in zip(xs, xs[1:]):
        dt = (t1 - t0) / 1000
        if dt > 0:
            vs.append(((x1 - x0) / dt, (y1 - y0) / dt))
    mov = [v for v in vs if abs(v[0]) > 0.5]
    tir_x = sum(1 for a, b in zip(vs, vs[1:]) if abs(b[0] - a[0]) > 2.5)
    tir_y = sum(1 for a, b in zip(vs, vs[1:]) if abs(b[1] - a[1]) > 6)
    return {"fotogramas": len(xs), "moviendose": len(mov), "tirones_x": tir_x, "tirones_y": tir_y,
            "v_mediana": round(statistics.median([abs(v[0]) for v in mov]), 2) if mov else 0}


def x(page):
    return page.evaluate(f"{R}._av.P.x")


def sala(browser, base, nombre, est_tam=None):
    """5–7. Profe y estudiante a la vez. Con est_tam, el estudiante entra en una tablet táctil de ese tamaño
    (pantallas de distinto tamaño: el profe sigue en 1366×650)."""
    semilla(base)
    errores = []
    cp = contexto(browser, base, tn.PROFE)
    profe = cp.new_page()
    profe.on("pageerror", lambda e: errores.append("profe: " + str(e)))
    profe.goto(f"{base}/{TABLERO}.html")
    profe.wait_for_function("window.LIBRO_MOTOR")
    from sala_vivo_navegador import desplegar
    desplegar(profe, ".abre")
    profe.locator("#vivoChip .abre").click()
    profe.wait_for_url(re.compile(r"\?sala=[0-9a-z]+"))
    sala_id = re.search(r"sala=([0-9A-Za-z]+)", profe.url).group(1)
    al_juego(profe)
    if est_tam:
        ce = tn.contexto(browser, base, ancho=est_tam[0], alto=est_tam[1], movil=True)
        ce.route(re.compile(r".*/t/[a-z0-9-]+\.bin(\?.*)?$"), lambda r: r.fulfill(status=200, content_type="application/octet-stream", body=binario()))
        ce.add_init_script(OYENTES)
        ce.set_default_timeout(20000)
    else:
        ce = contexto(browser, base)
    est = ce.new_page()
    est.on("pageerror", lambda e: errores.append("estudiante: " + str(e)))
    est.goto(f"{base}/{TABLERO}.html?sala={sala_id}")
    listo(est)
    est.wait_for_timeout(1200)
    est.locator(".doble.activa .av-jugar").click()
    expect(profe.locator(".doble.activa .av[data-fase='juego']")).to_be_visible()
    est.wait_for_timeout(800)
    abre = f"(() => {{ const a = {R}._av; a.M.puertas.forEach(g => a.S.abiertas.add(g.i)); }})()"   # recorrido largo sin retos
    profe.evaluate(abre); est.evaluate(abre)
    c0 = tn.api(base, "cuenta")
    est.locator(".doble.activa .av-esc").focus()
    est.keyboard.down("ArrowRight")
    profe.evaluate(f"void (window.__m = ({MUESTRA})(4000))")
    est.evaluate(f"void (window.__m = ({MUESTRA})(4000))")
    for k in range(6):
        est.wait_for_timeout(600)
        if k % 2 == 0:
            est.keyboard.press("Space")
    est.keyboard.up("ArrowRight")
    xs, ys = profe.evaluate("window.__m"), est.evaluate("window.__m")
    est.wait_for_timeout(800)
    c1 = tn.api(base, "cuenta")
    trafico = {"escrituras_s": round((c1["escrituras"] - c0["escrituras"]) / 4.8, 1),
               "bytes_s": round((c1["bytesEscritos"] - c0["bytesEscritos"]) / 4.8),
               "por_ruta": {k: v - c0["porRuta"].get(k, 0) for k, v in c1["porRuta"].items() if v - c0["porRuta"].get(k, 0)}}
    CIFRAS[nombre + ".trafico_moviendo"] = trafico
    s_profe, s_est = suavidad(xs), suavidad(ys)
    # lo que el estudiante recogió corriendo está también en el álbum del profe
    tom = f"[...{R}._av.S.tomadas].sort().join()"
    profe.wait_for_timeout(600)
    tp, te = profe.evaluate(tom), est.evaluate(tom)
    CIFRAS[nombre + ".palabras"] = {"profe": tp, "estudiante": te}
    if tp != te or not te:
        falla(f"{nombre}: las palabras recogidas no coinciden (profe «{tp}», estudiante «{te}»)")
    CIFRAS[nombre + ".pantalla_profe"] = s_profe
    CIFRAS[nombre + ".pantalla_estudiante"] = s_est
    dist = abs(x(profe) - x(est))
    CIFRAS[nombre + ".diferencia_al_parar"] = round(dist, 3)
    # los aterrizajes cambian la velocidad de verdad y salen en las dos pantallas:
    # la del profe no puede tener muchos más cambios bruscos que la del estudiante
    extra = (s_profe["tirones_x"] - s_est["tirones_x"]) + (s_profe["tirones_y"] - s_est["tirones_y"])
    if extra > 5:
        falla(f"{nombre}: en la pantalla del profe Lino da {extra} tirones más que en la del estudiante en 4 s")
    if dist > 0.25:
        falla(f"{nombre}: al parar, Lino queda en sitios distintos en las dos pantallas ({dist:.2f} casillas)")
    d = (tn.api(base, "arbol").get("salas", {}).get(sala_id) or {}).get("d") or {}
    pos = 0
    for k, v in d.items():
        if k.startswith("vivo~"):
            try:
                acts = json.loads(v.get("j") or "{}").get("acts") or []
            except Exception:
                acts = []
            pos += sum(1 for a in acts if re.match(r"^I:.*\u0001-?\d+\.\d+,", str(a.get("p", ""))))
    CIFRAS[nombre + ".posiciones_en_registro"] = pos
    if pos:
        falla(f"{nombre}: {pos} posiciones de Lino quedaron en el registro guardado de la doble")
    # 6. mantener pulsada una dirección 6 s
    est.evaluate(f"(() => {{ const a = {R}._av; a.P.x = a.M.ini.x; a.P.vx = 0; }})()")
    est.wait_for_timeout(500)
    est.keyboard.down("ArrowRight")
    for _ in range(4):
        est.wait_for_timeout(750)
        est.keyboard.press("Space")
    xm = x(profe)
    for _ in range(4):
        est.wait_for_timeout(750)
        est.keyboard.press("Space")
    xf_p, xf_e = x(profe), x(est)
    est.keyboard.up("ArrowRight")
    CIFRAS[nombre + ".mantener_6s"] = {"profe_a_3s": round(xm, 2), "profe_a_6s": round(xf_p, 2), "estudiante_a_6s": round(xf_e, 2)}
    if abs(xf_p - xf_e) > 0.6:
        falla(f"{nombre}: con la tecla mantenida, la pantalla del profe se quedó atrás ({xf_p:.2f} frente a {xf_e:.2f})")
    # 7. el profe interviene y devuelve el control
    est.wait_for_timeout(1500)
    profe.locator(".doble.activa .av-esc").focus()
    px0 = x(est)
    profe.keyboard.down("ArrowLeft")
    profe.wait_for_timeout(1200)
    profe.keyboard.up("ArrowLeft")
    profe.wait_for_timeout(2500)
    px1 = x(est)
    est.locator(".doble.activa .av-esc").focus()
    est.keyboard.down("ArrowLeft")
    est.wait_for_timeout(700)
    est.keyboard.up("ArrowLeft")
    est.wait_for_timeout(1200)
    px2p, px2e = x(profe), x(est)
    CIFRAS[nombre + ".control"] = {"est_antes": round(px0, 2), "est_tras_profe": round(px1, 2), "profe_final": round(px2p, 2), "est_final": round(px2e, 2)}
    if not px1 < px0 - 0.5:
        falla(f"{nombre}: el movimiento del profe no llegó a la pantalla del estudiante ({px0:.2f} → {px1:.2f})")
    if abs(px2p - px2e) > 0.25 or not px2e < px1 - 0.3:
        falla(f"{nombre}: el control no volvió al estudiante ({px1:.2f} → est {px2e:.2f} / profe {px2p:.2f})")
    if CAPTURAS:
        profe.screenshot(path=f"{CAPTURAS}/{nombre}-profe.png")
        est.screenshot(path=f"{CAPTURAS}/{nombre}-estudiante.png")
    if errores:
        falla(f"{nombre}: errores de JavaScript {errores[:3]}")
    # el estudiante corre y de pronto calla (red cortada, equipo colgado, pestaña oculta): en la pantalla del profe
    # Lino se detiene pronto en vez de seguir corriendo solo, y al volver la señal las dos pantallas coinciden
    est.locator(".doble.activa .av-esc").focus()
    est.keyboard.down("ArrowRight")
    est.wait_for_timeout(500)
    ce.set_offline(True)
    xc = x(profe)
    profe.wait_for_timeout(2500)
    xf = x(profe)
    est.keyboard.up("ArrowRight")
    ce.set_offline(False)
    est.wait_for_timeout(4000)
    xp, xe = x(profe), x(est)
    CIFRAS[nombre + ".silencio"] = {"profe_sigue_solo": round(xf - xc, 2), "profe_al_volver": round(xp, 2), "estudiante_al_volver": round(xe, 2)}
    if xf - xc > 4:
        falla(f"{nombre}: sin señal del estudiante, Lino siguió corriendo solo {xf - xc:.1f} casillas en la pantalla del profe")
    if abs(xp - xe) > 0.3:
        falla(f"{nombre}: al volver la señal las pantallas no coinciden (profe {xp:.2f}, estudiante {xe:.2f})")
    cp.close(); ce.close()


def solo(browser, base, nombre, ancho=1366, alto=650):
    semilla(base)
    ctx = contexto(browser, base, tn.PROFE, ancho, alto)
    page = ctx.new_page()
    errores = []
    page.on("pageerror", lambda e: errores.append(str(e)))
    page.goto(f"{base}/{TABLERO}.html")
    al_juego(page)
    if CAPTURAS:
        page.screenshot(path=f"{CAPTURAS}/{nombre}-inicio.png")
    estable(page, nombre)
    fluidez(page, nombre)
    if CAPTURAS:
        page.screenshot(path=f"{CAPTURAS}/{nombre}-corriendo.png")
    tarjeta(page, nombre)
    reinicios(page, nombre)
    if errores:
        falla(f"{nombre}: errores de JavaScript {errores[:3]}")
    ctx.close()


TOQUE = """([a, id, tipo]) => { const b = document.querySelector('.doble.activa [data-lino] .av-t[data-a="' + a + '"]');
  const r = b.getBoundingClientRect();
  b.dispatchEvent(new PointerEvent(tipo, { pointerId: id, pointerType: 'touch', isPrimary: id === 1, bubbles: true, cancelable: true,
    clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 })); }"""


def tableta(browser, base):
    """Tablet: botones táctiles visibles, dos dedos a la vez (correr + saltar), girar la tablet a mitad de partida
    y cambiar de lengua a mitad de partida sin perder lo recogido."""
    semilla(base)
    for (w, h) in ((1024, 768), (768, 1024), (1180, 820)):
        nombre = f"tablet{w}x{h}"
        ctx = tn.contexto(browser, base, usuario=tn.PROFE, ancho=w, alto=h, movil=True)
        ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin(\?.*)?$"), lambda r: r.fulfill(status=200, content_type="application/octet-stream", body=binario()))
        ctx.add_init_script(OYENTES)
        ctx.set_default_timeout(20000)
        page = ctx.new_page()
        errores = []
        page.on("pageerror", lambda e: errores.append(str(e)))
        page.goto(f"{base}/{TABLERO}.html")
        al_juego(page)
        if not page.evaluate("matchMedia('(pointer: coarse)').matches"):
            falla(f"{nombre}: el navegador no se ve como táctil (la prueba no vale)")
        estable(page, nombre)
        tact = page.evaluate(f"(() => {{ const t = {R}.querySelector('.av-tactil'); return t && getComputedStyle(t).display !== 'none' && t.getBoundingClientRect().height > 30; }})()")
        CIFRAS[nombre + ".botones_tactiles"] = tact
        if not tact:
            falla(f"{nombre}: no se ven los botones táctiles")
        # dos dedos: uno mantiene «derecha» y el otro toca «saltar»
        x0 = page.evaluate(f"{R}._av.P.x")
        page.evaluate(TOQUE, ["R", 1, "pointerdown"])
        page.wait_for_timeout(300)
        y_suelo = page.evaluate(f"{R}._av.P.y")
        page.evaluate(TOQUE, ["U", 2, "pointerdown"])
        page.wait_for_timeout(180)
        sube = page.evaluate(f"{R}._av.P.y") < y_suelo - 0.3
        page.evaluate(TOQUE, ["U", 2, "pointerup"])
        page.wait_for_timeout(500)
        page.evaluate(TOQUE, ["R", 1, "pointerup"])
        page.wait_for_timeout(300)
        k = page.evaluate(f"{R}._av.K")
        avanzo = page.evaluate(f"{R}._av.P.x") - x0
        CIFRAS[nombre + ".dos_dedos"] = {"avanza": round(avanzo, 2), "salta": sube, "teclas_sueltas": not (k["L"] or k["R"] or k["U"])}
        if avanzo < 1 or not sube or k["L"] or k["R"] or k["U"]:
            falla(f"{nombre}: con dos dedos (correr y saltar) no funciona bien {CIFRAS[nombre + '.dos_dedos']}")
        # girar la tablet a mitad de partida
        antes = page.evaluate(f"(() => {{ const a = {R}._av; return {{ fase: a.S.fase, pal: a.S.tomadas.size, x: a.P.x }}; }})()")
        page.set_viewport_size({"width": h, "height": w})
        page.wait_for_timeout(600)
        tras = page.evaluate(f"(() => {{ const a = {R}._av; return {{ fase: a.S.fase, pal: a.S.tomadas.size, x: a.P.x }}; }})()")
        r = page.evaluate(RECTS)
        CIFRAS[nombre + ".girar"] = {"antes": antes, "despues": tras, "lienzo": r["cv"], "baja": r["scroll"]}
        if tras["fase"] != antes["fase"] or tras["pal"] != antes["pal"] or abs(tras["x"] - antes["x"]) > 0.5 or not r["cv"] or r["cv"][3] < 150:
            falla(f"{nombre}: al girar la tablet el juego perdió su estado o el lienzo quedó mal {CIFRAS[nombre + '.girar']}")
        # cambiar de lengua a mitad de partida: no se pierde lo recogido
        page.locator('#lenguas button[data-l="en"]').click()
        page.wait_for_timeout(500)
        tras_l = page.evaluate(f"(() => {{ const a = {R}._av; return a ? {{ fase: a.S.fase, pal: a.S.tomadas.size, x: a.P.x }} : null; }})()")
        CIFRAS[nombre + ".cambiar_lengua"] = tras_l
        if not tras_l or tras_l["fase"] != tras["fase"] or tras_l["pal"] != tras["pal"]:
            falla(f"{nombre}: al cambiar de lengua a mitad de partida se perdió la partida {tras_l}")
        if errores:
            falla(f"{nombre}: errores de JavaScript {errores[:3]}")
        ctx.close()


def reducido(browser, base):
    """Con «reducir movimiento» Lino no respira, no parpadea ni salta de alegría: quieto, el lienzo no cambia.
    Sin esa preferencia sí cambia (respira), así que la prueba distingue los dos casos."""
    semilla(base)
    for reduce in (False, True):
        ctx = contexto(browser, base, tn.PROFE)
        page = ctx.new_page()
        page.emulate_media(reduced_motion="reduce" if reduce else "no-preference")
        page.goto(f"{base}/{TABLERO}.html")
        al_juego(page)
        page.wait_for_timeout(1500)
        lienzo = page.locator(".doble.activa [data-lino] canvas")   # las fotos ensucian el lienzo: se compara la captura
        uno = lienzo.screenshot(animations="allow")
        page.wait_for_timeout(700)
        dos = lienzo.screenshot(animations="allow")
        CIFRAS["reducido." + ("si" if reduce else "no") + ".lienzo_cambia_quieto"] = uno != dos
        if reduce and uno != dos:
            falla("reducir movimiento: Lino se sigue moviendo solo")
        if not reduce and uno == dos:
            falla("sin reducir movimiento Lino no respira (la prueba no distingue)")
        ctx.close()


def main():
    if not ORIG.exists():
        print(f"SKIP: no está el original {ORIG}")
        return 77
    if CAPTURAS:
        Path(CAPTURAS).mkdir(parents=True, exist_ok=True)
    srv, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception:
                browser = p.chromium.launch(executable_path="/usr/bin/google-chrome")
            solo_tam = [] if "--solo-sala" in ARGS else [(1366, 650)] if "--rapido" in ARGS else [(1366, 650), (1280, 585), (1920, 880)]
            for (w, h) in solo_tam:
                print(f"· solo {w}×{h}")
                solo(browser, base, f"{w}x{h}", w, h)
            if "--solo-sala" not in ARGS:
                print("· tablet")
                tableta(browser, base)
                print("· reducir movimiento")
                reducido(browser, base)
            if "--sin-sala" not in ARGS:
                print("· sala en vivo")
                sala(browser, base, "sala")
                print("· sala: profe en PC y estudiante en tablet 1024×768")
                sala(browser, base, "sala_tablet", (1024, 768))
            browser.close()
    finally:
        srv.terminate()
    print(json.dumps(CIFRAS, ensure_ascii=False, indent=1))
    if MEDIR:
        return 0
    if FALLAS:
        print(f"{len(FALLAS)} fallas")
        return 1
    print("OK")
    return 0


if __name__ == "__main__":
    sys.exit(main())
