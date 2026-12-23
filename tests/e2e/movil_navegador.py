#!/usr/bin/env python3
"""Práctica en el celular, auditoría móvil (21-dic-2026).

Arley pegó la auditoría: «Práctica del estudiante: garantizar que el teclado no oculte los botones», «que el teclado
virtual no cubra las respuestas», «que las pistas no oculten el ejercicio», «que los botones inferiores sigan
funcionando correctamente en orientación horizontal». Se comprueba:
  1. Teclado en Android (la página se achica: interactive-widget=resizes-content) y en iPhone (se simula
     visualViewport): el campo de «transforma» y el cuadro del reto quedan visibles encima de la barra de botones,
     y la barra queda encima del teclado.
  2. Celular en horizontal (844×390, 568×320): en los ejercicios de una práctica de cada nivel, la barra con
     botones queda dentro de la pantalla y nada la tapa.
  3. Celular pequeño (320×568): el aviso tras un error o una pista se ve entero, sin quedar bajo el borde.
Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright
    import practica_navegador as pn
    from recorrer import PASO
    from celular_navegador import EN_EJ
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

# visualViewport falso: el iPhone no achica la página con el teclado; solo la «ventana visible»
VV_FALSO = """(() => { const t = new EventTarget(); let alto = null;
  Object.defineProperty(t, 'height', { get: () => alto == null ? innerHeight : alto });
  Object.defineProperty(t, 'width', { get: () => innerWidth });
  Object.defineProperty(t, 'offsetTop', { get: () => 0 });
  t.__poner = h => { alto = h; t.dispatchEvent(new Event('resize')); };
  Object.defineProperty(window, 'visualViewport', { get: () => t, configurable: true }); })();"""

MIRA = """(kb) => { const c = document.activeElement; if (!c || !/INPUT|TEXTAREA/.test(c.tagName)) return ['sin campo enfocado'];
  const vis = innerHeight - kb, out = [];
  const ac = c.closest('.pr-fase, .pr-reto').querySelector(':scope > .pr-acciones'); const a = ac.getBoundingClientRect(), r = c.getBoundingClientRect();
  if (a.height && a.bottom > vis + 1) out.push('barra bajo el teclado ' + Math.round(a.bottom - vis));
  if (r.top < 0) out.push('campo arriba de la pantalla');
  if (r.top + 24 > Math.min(vis, a.height ? a.top : vis)) out.push('campo tapado (arriba en ' + Math.round(r.top) + ', visible hasta ' + Math.round(Math.min(vis, a.top)) + ')');
  return out; }"""

BARRA = """() => { const ac = document.querySelector('.pr-practica > .pr-fase[data-tipo] > .pr-acciones, .pr-practica > .pr-reto > .pr-acciones');
  const bs = ac ? [...ac.querySelectorAll('button')].filter(b => b.checkVisibility({ visibilityProperty: true })) : [];
  if (!bs.length) return [];
  const out = [], r = ac.getBoundingClientRect();
  if (r.bottom > innerHeight + 1) out.push('barra fuera ' + Math.round(r.bottom - innerHeight) + 'px');
  for (const b of bs) { const q = b.getBoundingClientRect(); const e = document.elementFromPoint(q.x + q.width / 2, Math.min(q.y + q.height / 2, innerHeight - 1));
    if (e && !b.contains(e)) out.push('botón tapado'); }
  return out; }"""

AVISO = """() => { const fb = document.querySelector('.pr-fase > .pr-fb'); if (!fb || !fb.textContent.trim()) return [];
  const ac = fb.parentNode.querySelector(':scope > .pr-acciones'), a = ac && ac.getBoundingClientRect();
  const tope = a && a.height && !fb.parentNode.classList.contains('pr-fase--fbflota') ? Math.min(innerHeight, a.top) : innerHeight;
  const r = fb.getBoundingClientRect(); return r.bottom > tope + 1 ? ['aviso tapado ' + Math.round(r.bottom - tope) + 'px'] : []; }"""


def abrir(pg, base, n, ej):
    pg.evaluate("localStorage.setItem('la-lang','es'); localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1' }))")
    pg.goto(base + "/estudiantes.html?t=" + n)
    pg.locator(".pr-inicio").wait_for()
    pg.evaluate(EN_EJ, [n, ej])
    pg.reload()
    pg.get_by_role("button", name="Continuar").click()
    pg.locator(".pr-fase[data-tipo]").first.wait_for()


def medir(pg, espera=1500):
    """Barra y aviso, ya asentados. practica.js sube el aviso en el cuadro siguiente (requestAnimationFrame, y otra
    vez si la frase crece): en una máquina cargada, medir a los 40 ms daba «aviso tapado» sin que lo estuviera.
    Se vuelve a medir hasta que no haya nada que señalar o pase la espera; lo que quede entonces es un fallo real."""
    pasado = 0
    while True:
        m = pg.evaluate(BARRA) + pg.evaluate(AVISO)
        if not m or pasado >= espera:
            return m
        pg.wait_for_timeout(100)
        pasado += 100


def main():
    httpd, base = pn.servidor()
    fallos = []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            # 1. teclado
            for w, h in [(320, 568), (390, 844), (844, 390)]:
                kb = round(h * (0.42 if h > w else 0.55))
                for so in ("android", "iphone"):
                    ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=True, has_touch=True, locale="es-CO")
                    ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
                    if so == "iphone":
                        ctx.add_init_script(VV_FALSO)
                    pg = ctx.new_page()
                    pg.goto(base + "/estudiantes.html")
                    n, ej = "a1-donde-esta-el-gato", 4  # ejercicio 5: «transforma»
                    for donde in ("transforma", "reto"):
                        pg.set_viewport_size({"width": w, "height": h})
                        abrir(pg, base, n, ej)
                        if donde == "reto":
                            while pg.locator(".pr-reto").count() == 0:
                                if not pg.evaluate(PASO):
                                    break
                                pg.wait_for_timeout(15)
                            campo = pg.locator(".pr-reto textarea").first
                        else:
                            campo = pg.locator(".pr-fase .pr-campo, .pr-fase .pr-texto-item").first
                        if not campo.count():
                            fallos.append(f"{w}×{h} {so} {donde}: no hay campo")
                            continue
                        campo.tap()
                        campo.type("hola")
                        if so == "android":
                            pg.set_viewport_size({"width": w, "height": h - kb})
                            pg.wait_for_timeout(250)
                            m = pg.evaluate(MIRA, 0)
                        else:
                            pg.evaluate("k => visualViewport.__poner(innerHeight - k)", kb)
                            pg.wait_for_timeout(250)
                            m = pg.evaluate(MIRA, kb)
                        for o in m:
                            fallos.append(f"{w}×{h} {so} {donde}: {o}")
                        if so == "iphone":
                            pg.evaluate("() => visualViewport.__poner(null)")
                    ctx.close()
            # 2. horizontal y 3. celular pequeño
            for w, h in [(844, 390), (568, 320), (320, 568)]:
                ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=True, has_touch=True, locale="es-CO")
                ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
                pg = ctx.new_page()
                pg.goto(base + "/estudiantes.html")
                nombres = pg.evaluate("""() => { const vistos = {}, out = []; for (const n of window.PRACTICA_INDICE) {
                  const k = n.slice(0, 2); if (!vistos[k]) { vistos[k] = 1; out.push(n); } } return out; }""")
                for n in nombres:
                    for ej in range(12):
                        pg.goto(base + "/estudiantes.html?t=" + n)
                        pg.locator(".pr-inicio").wait_for()
                        if ej >= pg.evaluate("n => window.PRACTICA[n].ejercicios.length", n):
                            break
                        abrir(pg, base, n, ej)
                        for _ in range(6):
                            if not pg.locator(".pr-fase[data-tipo]").count():
                                break
                            for o in medir(pg):
                                fallos.append(f"{w}×{h} {n} [ej {ej}]: {o}")
                            if not pg.evaluate(PASO):
                                break
                            pg.wait_for_timeout(40)
                ctx.close()
            b.close()
    finally:
        httpd.shutdown()
    fallos = list(dict.fromkeys(fallos))
    for f in fallos[:40]:
        print("FALLO", f)
    if fallos:
        sys.exit(1)
    print("OK: teclado, horizontal y avisos en el celular")


if __name__ == "__main__":
    main()
