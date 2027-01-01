#!/usr/bin/env python3
"""Cambiar de sección en los dos perfiles (Arley, 31-dic-2026: «es como si se recargara todo completamente»).

Comprueba, cuadro a cuadro y con estudiantes ficticios, que la marca azul y el contenido cambian juntos, que nunca se ve
la página vacía ni desvanecida, que la barra y el título no se corren de sitio, que no se recarga la página y que la
sección abierta empieza arriba.
Uso: python3 tests/e2e/pestanas_navegador.py
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright
    import tareas_navegador as tn
    import inicio_navegador as ini
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

GRABAR = """() => { window.__sin_recarga = 1; const s = window.__s = []; const t0 = performance.now();
  const f = () => {
    const m = document.querySelector('main'), marca = [...document.querySelectorAll('.nav__links a[aria-current], .pf-vistas a[aria-current]')].find(a => a.offsetParent);
    const t = [...m.querySelectorAll('.esp:not([hidden]) h2, h1')].find(x => x.offsetParent), sec = m.querySelector('.esp:not([hidden])');
    const barra = [...document.querySelectorAll('.nav .brand img, .nav__links a, .idioma-menu, .pr-apoyo, .pf-vistas')].filter(a => a.offsetParent).map(a => Math.round(a.getBoundingClientRect().x)).join();
    s.push({ marca: marca ? marca.textContent.trim() : '', titulo: t ? t.textContent.trim() : '', op: sec ? +getComputedStyle(sec).opacity : 1, barra });
    if (performance.now() - t0 < 700) requestAnimationFrame(f); else window.__fin = 1; };
  window.__fin = 0; requestAnimationFrame(f); }"""
TITULO = """() => { const t = [...document.querySelectorAll('main .esp:not([hidden]) h2, main h1')].find(x => x.offsetParent), r = t.getBoundingClientRect(), c = getComputedStyle(t);
  return [Math.round(r.x), Math.round(r.y + scrollY), c.fontSize, c.fontWeight, c.fontFamily.split(',')[0].replace(/"/g, '')]; }"""


def pasar(page, sel, donde):
    page.evaluate("scrollTo(0, 300)")
    page.evaluate(GRABAR)
    page.locator(sel + ":visible").first.click()
    page.wait_for_function("window.__fin === 1")
    assert page.evaluate("window.__sin_recarga") == 1, f"{donde}: la página se recargó"
    s = page.evaluate("window.__s")
    assert all(x["titulo"] for x in s), f"{donde}: hubo un momento sin contenido"
    assert min(x["op"] for x in s) == 1, f"{donde}: el contenido se desvanece"
    pares = []
    for x in s:
        if not pares or pares[-1] != (x["marca"], x["titulo"]):
            pares.append((x["marca"], x["titulo"]))
    assert len(pares) == 2, f"{donde}: la marca y el contenido no cambian juntos: {pares}"
    assert len({x["barra"] for x in s}) == 1, f"{donde}: la barra se corre: {[x['barra'] for x in (s[0], s[-1])]}"
    assert page.evaluate("scrollY") == 0, f"{donde}: no empieza arriba"


def estudiante(b, base, ancho, movil, lengua):
    ctx, page = ini.abrir(b, base, ini.EST, "/estudiantes.html?perfil=1&v=tareas", ancho=ancho, movil=movil, local='{"apoyo":"%s","nivel":"A2"}' % lengua)
    page.wait_for_selector("[data-pf-vista=tareas]")
    base_t = page.evaluate(TITULO)
    practicar = "a[href='estudiantes.html?repaso=1']"
    for n, sel in (("practicar", practicar), ("progreso", "[data-pf-v=progreso]"), ("practicar otra vez", practicar), ("tareas", "[data-pf-v=tareas]")):
        pasar(page, sel, f"estudiante {ancho} {lengua}, {n}")
        assert page.evaluate(TITULO) == base_t, f"estudiante {ancho}, {n}: el título cambia de sitio o de letra: {page.evaluate(TITULO)} y era {base_t}"
        assert page.evaluate("document.documentElement.scrollWidth <= screen.width"), f"{n}: la página se ensancha a {ancho}"
    pasar(page, "[data-pf-v=inicio]", f"estudiante {ancho}, inicio")
    franja(page, f"estudiante {ancho}", ancho)
    assert not page.fallos, page.fallos
    ctx.close()
    print(f"ok   estudiante a {ancho} px ({lengua}): cinco cambios sin recarga, sin blanco y con todo en su sitio")


FRANJA = """() => { const f = document.querySelector('.franja'), r = f.getBoundingClientRect(), hoja = document.querySelector('.franja + *'), h = hoja.getBoundingClientRect();
  const i = document.querySelector('.ini-foto, .pf-paso__foto').getBoundingClientRect(), barra = document.querySelector('header').getBoundingClientRect();
  return { monta: h.top < r.bottom - 20, pegada: Math.abs(r.top - barra.bottom) < 1.5 || innerWidth < 760, foto: i.width, ancho: document.documentElement.scrollWidth <= screen.width }; }"""


def franja(page, donde, ancho):
    """El Inicio en franja azul (Arley, 31-dic-2026): la hoja sobresale y la foto no domina la pantalla."""
    f = page.evaluate(FRANJA)
    assert f["monta"] and f["pegada"] and f["ancho"], f"{donde}: {f}"
    assert ancho < 760 or f["foto"] <= 420, f"{donde}: la foto vuelve a ser demasiado grande: {f['foto']}"


def profe(b, base):
    ctx, page = ini.abrir(b, base, ini.PROFE, "/panel.html")
    page.wait_for_selector(".ini-clase")
    franja(page, "profe", 1366)
    page.evaluate("document.querySelector('.ini-clase').dataset.misma = '1'")
    for s in ("estudiantes", "tareas", "cuenta", "inicio"):
        pasar(page, f"[data-fila={s}]" if s != "cuenta" else "a[href$='#cuenta']", f"profe, {s}")
    assert page.locator(".ini-clase[data-misma]").count() == 1, "el Inicio se volvió a armar sin que nada cambiara"
    # «Atrás» devuelve a la altura donde se dejó
    page.evaluate("scrollTo(0, 260)")
    page.locator("[data-fila=tareas]:visible").first.click()
    page.go_back()
    page.wait_for_function("document.querySelector('#p-inicio:not([hidden])')")
    page.wait_for_timeout(200)
    y = page.evaluate("scrollY")
    assert abs(y - 260) < 3, f"«Atrás» no vuelve a la misma altura: {y}"
    # «Adelante» también, y la búsqueda no se queda abierta encima de la clase
    page.go_forward(); page.wait_for_function("document.querySelector('#p-tareas:not([hidden])')")
    page.evaluate("scrollTo(0, 150)"); page.wait_for_timeout(80)
    page.go_back(); page.wait_for_function("document.querySelector('#p-inicio:not([hidden])')")
    page.go_forward(); page.wait_for_timeout(250)
    y = page.evaluate("scrollY")
    assert abs(y - 150) < 3, f"«Adelante» no vuelve a la misma altura: {y}"
    page.locator("[data-fila=inicio]:visible").first.click()
    page.fill("#ini-q", "a"); page.wait_for_selector(".ini-res__f")
    page.locator(".ini-clase__t").click()
    assert page.locator(".ini-res__f").count() == 0, "tocar fuera no cierra la búsqueda"
    page.locator("#ini-q").focus()
    page.fill("#ini-q", "a"); page.locator("[data-fila=tareas]:visible").first.click(); page.locator("[data-fila=inicio]:visible").first.click()
    assert page.input_value("#ini-q") == "" and page.locator(".ini-res__f").count() == 0, "la búsqueda vieja sigue abierta al volver"
    # dos fichas seguidas con la primera lenta: la que llega tarde no puede quedar como la ficha de la otra persona
    page.evaluate("""() => { const E = window.LA_ESPACIO, f = E.ficha.bind(E), n = E.notasFicha.bind(E);
      E.ficha = async u => { await new Promise(r => setTimeout(r, u === 'e3' ? 700 : 60)); return f(u); };
      E.notasFicha = async u => { await n(u); return { proxima: 'NOTA DE ' + u }; }; }""")
    page.evaluate("location.hash = 'e=e3'")
    page.wait_for_function("(document.querySelector('.fi h2') || {}).textContent === 'Emma Clark'", timeout=150)   # el nombre sale al momento
    page.evaluate("location.hash = 'e=e2'")
    page.wait_for_selector("[data-ficha=e2]"); page.wait_for_timeout(900)
    page.locator("#ft-notas").click()
    notas = page.evaluate("[...document.querySelectorAll('.fpanel textarea, .fpanel input')].map(x => x.value).join('|') + document.querySelector('.fpanel').textContent")
    assert "NOTA DE e2" in notas and "NOTA DE e3" not in notas, "la nota de una ficha salió en la de otro estudiante"
    assert not page.fallos, page.fallos
    ctx.close()
    print("ok   profe: cuatro cambios sin blanco, el Inicio no se rearma y «Atrás» vuelve a su altura")


def main():
    with sync_playwright() as p:
        try:
            b = p.chromium.launch()
        except Exception as e:  # pragma: no cover
            print("SKIP: no hay Chrome", e); return 77
        proc, base = tn.servidor()
        try:
            al = {"e1": ("Valentina Ríos", "A2"), "e2": ("Bruno Alves", "A2"), "e3": ("Emma Clark", "B1"), "e5": ("Lívia Prado", "B1")}
            ts = {"t000000002": ini.tarea("a2-has-acampado", "e2", 9, ini.entrega("e2", 8, 10, 6)), "t000000004": ini.tarea("b1-asi-se-prepara", "e5", 15),
                  "t000000005": ini.tarea("a2-en-el-medico", "e1", 2), "t000000006": ini.tarea("a2-has-acampado", "e1", 9, ini.entrega("e1", 8, 10, 7, ini.ERRS))}
            ini.sembrar(base, al, ts, {"e1": {"a2-este-bus-me-sirve": ini.avance("¿Este bus me sirve?", 2, 5)}}, {})
            profe(b, base)
            for ancho, movil, lengua in ((1366, False, "es"), (820, True, "en"), (390, True, "pt")):
                estudiante(b, base, ancho, movil, lengua)
        finally:
            proc.kill(); b.close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
