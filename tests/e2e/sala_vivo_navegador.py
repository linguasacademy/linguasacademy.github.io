#!/usr/bin/env python3
"""Auditoría 2 (AUD-03): sala en vivo con profe y estudiante a la vez, en Chromium, Firefox o WebKit.

Uso: python3 tests/e2e/sala_vivo_navegador.py [chromium|firefox|webkit]   (por defecto, los tres que estén instalados)
Sirve el repositorio con helpers/rtdb-servidor.mjs (base emulada con las reglas reales) y el SDK falso de Firebase.
El tablero es uno de prueba cifrado con una clave de prueba (como los reales: abrir.js lo descifra con WebCrypto),
con el vivo.js real. Recorre:
  1. el profe abre el tablero y crea la sala; el enlace del estudiante queda listo;
  2. el estudiante (otro contexto, anónimo) entra por el enlace y descifra el tablero;
  3. el profe pasa de sección y el estudiante lo ve; el estudiante escribe «ñ ç ã á ü ¿» y el profe lo ve igual;
  4. el estudiante recarga la página y vuelve a la sala con lo escrito;
  5. el profe cierra la sala (con su confirmación): el estudiante ve que cerró y el enlace ya no abre el tablero.
Sale con 0 si todo pasa; 77 si no hay Playwright o ningún navegador.
"""
from __future__ import annotations

import base64
import os
import re
import time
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

TABLERO = "a1-en-el-cafe"          # su HTML real (cargador + abrir.js); el contenido cifrado lo pone la prueba
CLAVE = os.urandom(32)
ESPECIALES = "Mañana: ç ã á ü ¿Qué? ¡Sí!"
HTML = """<!doctype html><html lang="es"><head><meta charset="utf-8"></head><body><main id="escena">
<h1 id="tablero-ok">En el café</h1><p>Sección <b id="sec">1</b></p>
<button id="sig" type="button">Siguiente</button>
<label>Tu respuesta <input id="campo" autocomplete="off"></label>
<p>Del otro lado: <span id="remsec"></span> · <span id="remoto"></span></p></main>
<script src="vivo.js"></script>
<script>
(async () => {
  const room = await window.claude.use('room');
  if (!room) return;   // sin sala: el tablero funciona solo
  const campo = document.getElementById('campo');
  let sec = +(sessionStorage.getItem('sec') || 1);
  document.getElementById('sec').textContent = sec;
  const pub = () => room.presence({ sec, txt: campo.value });
  document.getElementById('sig').onclick = () => { sec++; sessionStorage.setItem('sec', sec); document.getElementById('sec').textContent = sec; pub(); };
  campo.addEventListener('input', pub);
  room.onPeers(ch => ch.peers.forEach(p => {
    if (p.isMe) return;
    const pr = p.presence || {};
    document.getElementById('remsec').textContent = pr.sec || '';
    document.getElementById('remoto').textContent = pr.txt || '';
    if (pr.txt && !campo.value && !document.hasFocus()) campo.value = pr.txt;   // lo escrito vuelve tras recargar
  }));
  pub();
})();
</script></body></html>""".encode("utf-8")


def binario() -> bytes:
    iv = os.urandom(12)
    return iv + AESGCM(CLAVE).encrypt(iv, HTML, None)


def contexto(browser, base, usuario=None):
    ctx = tn.contexto(browser, base, usuario=usuario, ancho=1366, alto=800)
    ctx.route(re.compile(r".*/t/[a-z0-9-]+\.bin(\?.*)?$"), lambda r: r.fulfill(status=200, content_type="application/octet-stream", body=binario()))
    ctx.set_default_timeout(15000)
    return ctx


def desplegar(page, boton):
    """La barra de la sala arranca plegada (solo el botón redondo): se despliega hasta ver el botón pedido."""
    if page.locator("#barra").count():   # estilo libro (2-ene-2027): «Empezar clase» / «En clase» van en la barra de arriba
        if boton != ".abre":
            expect(page.locator("#vivoEmpezar.en")).to_be_visible()
            if not page.locator(f"#vivoChip {boton}").is_visible(): page.locator("#vivoEmpezar").click()
        expect(page.locator(f":is(#vivoChip,#barra) {boton}")).to_be_visible()
        return
    page.wait_for_function("document.querySelector('#vivoChip .x')")
    for _ in range(4):
        if page.locator(f"#vivoChip {boton}").count() and page.locator(f"#vivoChip {boton}").is_visible():
            return
        x = page.locator("#vivoChip .x[aria-expanded='false']")
        if x.count(): x.click()
        page.wait_for_timeout(300)
    expect(page.locator(f"#vivoChip {boton}")).to_be_visible()


def recorrido(p, nombre_nav, base):
    tipo = getattr(p, nombre_nav)
    try:
        browser = tipo.launch()
    except Exception as e:
        print(f"SKIP {nombre_nav}: {e.__class__.__name__}")
        return None
    tn.api(base, "semilla", {"arbol": {
        "admins": {},
        "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "claves": {TABLERO: base64.urlsafe_b64encode(CLAVE).decode().rstrip("=")}}})
    errores = []
    cp = contexto(browser, base, tn.PROFE)
    profe = cp.new_page()
    profe.on("pageerror", lambda e: errores.append("profe: " + str(e)))
    # 1. el profe abre el tablero y crea la sala
    profe.goto(f"{base}/{TABLERO}.html")
    expect(profe.locator("#tablero-ok")).to_be_visible()
    desplegar(profe, ".abre")
    profe.locator(".abre").click()
    profe.wait_for_url(re.compile(r"\?sala=[0-9a-z]+"))
    sala = re.search(r"sala=([0-9A-Za-z]+)", profe.url).group(1)
    expect(profe.locator("#tablero-ok")).to_be_visible()
    desplegar(profe, ".cp")
    arbol = tn.api(base, "arbol")
    assert arbol["salas"][sala]["dueno"] == "profe1" and arbol["salas"][sala].get("clave"), arbol["salas"][sala]
    creada = arbol["salas"][sala].get("creada")
    assert isinstance(creada, (int, float)) and abs(creada - time.time() * 1000) < 120000, arbol["salas"][sala]   # desde aquí cuentan las 12 h
    # 2. el estudiante entra por el enlace (otro contexto, sin cuenta)
    ce = contexto(browser, base)
    est = ce.new_page()
    est.on("pageerror", lambda e: errores.append("estudiante: " + str(e)))
    enlace = f"{base}/{TABLERO}.html?sala={sala}"
    est.goto(enlace)
    expect(est.locator("#tablero-ok")).to_be_visible()
    # 3. sincronía en los dos sentidos, con caracteres especiales
    profe.locator("#sig").click(); profe.locator("#sig").click()
    expect(est.locator("#remsec")).to_have_text("3")
    est.locator("#campo").fill(ESPECIALES)
    expect(profe.locator("#remoto")).to_have_text(ESPECIALES)
    # 4. el estudiante recarga y sigue en la sala
    est.reload()
    expect(est.locator("#tablero-ok")).to_be_visible()
    expect(est.locator("#remsec")).to_have_text("3")
    est.locator("#campo").fill(ESPECIALES + " 2")
    expect(profe.locator("#remoto")).to_have_text(ESPECIALES + " 2")
    # 4b. indicador de conexión (AUD3-11): sincronizado, cambios pendientes, reconectando, sin conexión y de vuelta
    estado = lambda pg, sel: pg.locator(sel).get_attribute("data-estado")
    expect(profe.locator("#vivoChip [data-red]")).to_have_attribute("data-estado", "ok")
    expect(est.locator("#vivoRed")).to_have_attribute("data-estado", "ok")
    est.evaluate("__fbLento(true)")
    est.locator("#campo").fill(ESPECIALES + " 3")
    expect(est.locator("#vivoRed")).to_have_attribute("data-estado", "pend", timeout=5000)
    est.screenshot(path=f"/tmp/red-pend-{nombre_nav}.png")
    est.evaluate("__fbLento(false)")
    expect(est.locator("#vivoRed")).to_have_attribute("data-estado", "ok")
    expect(profe.locator("#remoto")).to_have_text(ESPECIALES + " 3")
    est.evaluate("__fbRed(false)")
    expect(est.locator("#vivoRed")).to_have_attribute("data-estado", "reco")
    est.locator("#campo").fill(ESPECIALES + " 4")
    expect(est.locator("#vivoRed")).to_have_attribute("data-estado", "sin", timeout=8000)
    est.screenshot(path=f"/tmp/red-sin-{nombre_nav}.png")
    est.evaluate("__fbRed(true)")
    expect(est.locator("#vivoRed")).to_have_attribute("data-estado", "ok")
    expect(profe.locator("#remoto")).to_have_text(ESPECIALES + " 4")   # lo escrito sin conexión llega al volver
    profe.evaluate("__fbRed(false)")
    expect(profe.locator("#vivoChip [data-red]")).to_have_attribute("data-estado", "reco")
    profe.screenshot(path=f"/tmp/red-profe-{nombre_nav}.png")
    profe.evaluate("__fbRed(true)")
    expect(profe.locator("#vivoChip [data-red]")).to_have_attribute("data-estado", "ok")
    # AUD4-20: volver a conectarse no regresa al inicio ni duplica a nadie en la sala
    expect(profe.locator("#sec")).to_have_text("3")
    expect(est.locator("#remsec")).to_have_text("3")
    expect(est.locator("#campo")).to_have_value(ESPECIALES + " 4")
    pres = (tn.api(base, "arbol")["salas"][sala] or {}).get("pres") or {}
    assert len(pres) == 2, f"tras reconectar hay {len(pres)} presencias en la sala (se esperaban 2): {list(pres)}"
    # 5. el profe cierra la sala: el estudiante lo ve y el enlace ya no abre el tablero
    desplegar(profe, ".sale")
    profe.locator("#vivoChip .sale").click()
    expect(profe.locator("#vivoChip .no")).to_be_focused()   # confirmación propia: «Cancelar» tiene el foco
    profe.locator("#vivoChip .si").click()
    profe.wait_for_url(re.compile(rf"/{TABLERO}\.html$"))
    expect(est.get_by_text(re.compile("cerr", re.I)).first).to_be_visible()
    arbol = tn.api(base, "arbol")
    assert arbol["salas"][sala].get("cerrada") is True and not arbol["salas"][sala].get("clave"), arbol["salas"][sala]
    otra = ce.new_page()
    otra.goto(enlace)
    expect(otra.get_by_text("Esta sala ya cerró")).to_be_visible()
    assert otra.locator("#tablero-ok").count() == 0
    # 6. una sala abandonada se cierra sola a las 12 h de creada (Arley, 21-dic-2026)
    arbol = tn.api(base, "arbol")
    vieja = "vencida0001"
    arbol["salas"][vieja] = {"dueno": "profe1", "clave": arbol["claves"][TABLERO], "creada": int(time.time() * 1000) - 13 * 3600000}
    tn.api(base, "semilla", {"arbol": arbol})
    otra = ce.new_page()
    otra.goto(f"{base}/{TABLERO}.html?sala={vieja}")
    expect(otra.get_by_text(re.compile("ya cerró|no existe"))).to_be_visible()
    assert otra.locator("#tablero-ok").count() == 0, "el estudiante abrió una sala vencida"
    profe.goto(f"{base}/{TABLERO}.html?sala={vieja}")
    expect(profe.locator("#vivoChip")).to_contain_text("se cerró sola")
    for _ in range(40):
        v = tn.api(base, "arbol")["salas"][vieja]
        if v.get("cerrada") is True and not v.get("clave"):
            break
        time.sleep(0.15)
    assert v.get("cerrada") is True and not v.get("clave"), v   # el profe la marca cerrada y se borra la clave
    assert not errores, errores
    browser.close()
    return True


def main():
    pedidos = [a for a in sys.argv[1:] if a in ("chromium", "firefox", "webkit")] or ["chromium", "firefox", "webkit"]
    proc, base = tn.servidor()
    hechos = []
    try:
        with sync_playwright() as p:
            for n in pedidos:
                if recorrido(p, n, base):
                    hechos.append(n); print(f"[OK] sala en vivo en {n}")
    finally:
        proc.terminate()
    if "--exigir" in sys.argv and len(hechos) < len(pedidos):
        print("FALTA: " + ", ".join(n for n in pedidos if n not in hechos)); sys.exit(1)
    if not hechos:
        print("SKIP: ningún navegador disponible"); sys.exit(77)
    print("OK: sala_vivo_navegador (" + ", ".join(hechos) + ")")


if __name__ == "__main__":
    main()
