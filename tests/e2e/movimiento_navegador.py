#!/usr/bin/env python3
"""Prueba de navegador del movimiento de la portada (fase 5 del rediseño).

Uso: python3 tests/e2e/movimiento_navegador.py
Comprueba que el título y los botones del héroe entran escalonados (cada pieza empieza después
de la anterior y todo termina en menos de un segundo) y que con «reducir movimiento» no hay
entrada animada: todo está visible desde el primer momento.
También, que las figuras del fondo del héroe flotan lento (vuelta de 12 s o más), son decorativas
(aria-hidden, sin captar el cursor), no abren scroll horizontal en móvil y se quedan quietas con
«reducir movimiento».
Además, que el cambio entre páginas del sitio se funde (corto) y que el menú del teléfono se abre
con un movimiento breve; ambos sin desplazamiento con «reducir movimiento».
Que el pájaro del logo saluda una vez al cargar la portada y no con «reducir movimiento».
Por último, un barrido: con «reducir movimiento» ninguna página del sitio desplaza nada al cargar,
al bajar ni al pasar el cursor (escritorio y teléfono).
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn  # servidor(), contexto()
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

PIEZAS = [".hero__para", ".hero h1", ".hero__lead", ".puertas"]

ENTRADAS = """sel => sel.map(s => {
  const el = document.querySelector(s);
  const a = el.getAnimations().filter(x => x.animationName);
  return a.map(x => { const t = x.effect.getComputedTiming();
    return { delay: t.delay, fin: t.endTime, nombre: x.animationName }; });
})"""


def con_movimiento(browser, base):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.goto(base + "/index.html")
    entradas = page.evaluate(ENTRADAS, PIEZAS)
    for sel, anim in zip(PIEZAS, entradas):
        assert len(anim) == 1, f"{sel}: debería tener una animación de entrada, tiene {anim}"
    retrasos = [a[0]["delay"] for a in entradas]
    assert retrasos == sorted(retrasos) and len(set(retrasos)) == len(retrasos), f"entrada no escalonada: {retrasos}"
    fin = max(a[0]["fin"] for a in entradas)
    assert fin <= 1000, f"la entrada dura demasiado: {fin} ms"
    page.wait_for_timeout(fin + 100)
    for sel in PIEZAS:
        op = page.evaluate("s => getComputedStyle(document.querySelector(s)).opacity", sel)
        assert op == "1", f"{sel}: después de entrar debería verse (opacidad {op})"
    ctx.close()


def sin_movimiento(browser, base):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/index.html")
    entradas = page.evaluate(ENTRADAS, PIEZAS)
    for sel, anim in zip(PIEZAS, entradas):
        assert anim == [], f"{sel}: con «reducir movimiento» no debe animarse: {anim}"
        op = page.evaluate("s => getComputedStyle(document.querySelector(s)).opacity", sel)
        assert op == "1", f"{sel}: con «reducir movimiento» debe verse de inmediato (opacidad {op})"
    ctx.close()


FIGURAS = """() => [...document.querySelectorAll('.hero__formas > *')].map(el => {
  const a = el.getAnimations().filter(x => x.animationName);
  return { anims: a.map(x => ({ dur: x.effect.getComputedTiming().duration, it: x.effect.getComputedTiming().iterations })),
           eventos: getComputedStyle(el).pointerEvents };
})"""


def figuras_flotan(browser, base):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.goto(base + "/index.html")
    caja = page.locator(".hero__formas")
    assert caja.count() == 1, "falta el contenedor de figuras del héroe"
    assert caja.get_attribute("aria-hidden") == "true", "las figuras deben ser decorativas (aria-hidden)"
    figs = page.evaluate(FIGURAS)
    assert len(figs) >= 3, f"se esperaban al menos 3 figuras, hay {len(figs)}"
    for i, f in enumerate(figs):
        assert len(f["anims"]) == 1, f"figura {i}: debería flotar con una animación: {f}"
        a = f["anims"][0]
        assert a["it"] == float("inf") and a["dur"] >= 12000, f"figura {i}: debe flotar lento y sin fin: {a}"
        assert f["eventos"] == "none", f"figura {i}: no debe captar el cursor"
    ctx.close()
    ctx = tn.contexto(browser, base, ancho=375, alto=740, movil=True)
    page = ctx.new_page()
    page.goto(base + "/index.html")
    ancho = page.evaluate("() => [document.documentElement.scrollWidth, innerWidth]")
    assert ancho[0] <= ancho[1], f"las figuras abren scroll horizontal en móvil: {ancho}"
    ctx.close()


def figuras_quietas(browser, base):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/index.html")
    for i, f in enumerate(page.evaluate(FIGURAS)):
        assert f["anims"] == [], f"figura {i}: con «reducir movimiento» debe quedarse quieta: {f}"
    ctx.close()


PEGADAS = [".mesa__board--back", ".mesa__board--front", ".mesa__foto--profe", ".mesa__foto--estudiante", ".chip-ui--vivo", ".nota--1"]
TITULO = "La clase de mañana ya está lista."


def fotos_se_pegan(browser, base, reducir=False):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    if reducir:
        page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/index.html")
    entradas = page.evaluate(ENTRADAS, PEGADAS)
    if reducir:
        assert all(a == [] for a in entradas), f"con «reducir movimiento» las fotos no se animan: {entradas}"
    else:
        for sel, a in zip(PEGADAS, entradas):
            assert len(a) == 1 and a[0]["nombre"] == "pegar", f"{sel}: debería pegarse al tablero: {a}"
        r = [a[0]["delay"] for a in entradas]
        assert r == sorted(r) and len(set(r)) == len(r), f"las fotos deberían pegarse una tras otra: {r}"
        assert max(a[0]["fin"] for a in entradas) <= 2200, "pegar las fotos tarda demasiado"
    ctx.close()


def titulo_se_escribe(browser, base):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.goto(base + "/index.html")
    h1 = page.locator("#h1")
    expect(h1).to_have_attribute("data-escrito", "")
    expect(page.get_by_role("heading", level=1)).to_have_accessible_name(TITULO)
    pal = page.evaluate("""() => [...document.querySelectorAll('#h1 .palabra')].map(p => ({
      t: p.textContent, d: parseFloat(getComputedStyle(p).animationDelay), dur: parseFloat(getComputedStyle(p).animationDuration) }))""")
    assert " ".join(p["t"] for p in pal) == TITULO, "las palabras no forman el título"
    d = [p["d"] for p in pal]
    assert d == sorted(d) and len(set(d)) == len(d), "las palabras deberían salir una tras otra"
    assert all(p["dur"] >= 0.7 for p in pal), "cada palabra entra con calma (0,7 s o más)"
    assert page.locator("#h1 .letra, #h1 .cursor").count() == 0, "sin letra por letra ni cursor"
    assert page.locator("#h1 em .palabra").count() > 0, "«ya está lista.» conserva su color (em)"
    assert page.locator("#h1 [aria-hidden='true'] .palabra").count() == len(pal), "las palabras van ocultas al lector"
    page.wait_for_timeout(int((d[-1] + pal[-1]["dur"]) * 1000) + 200)
    ops = page.evaluate("() => [...document.querySelectorAll('#h1 .palabra')].map(p => getComputedStyle(p).opacity)")
    assert set(ops) == {"1"}, "al terminar, todo el título se ve"
    page.locator(".idioma-menu__btn").click()
    page.locator(".idioma-menu [data-poner-idioma=en]").click()
    expect(h1).to_contain_text("ready")
    assert page.locator("#h1 .palabra").count() == 0, "al cambiar de idioma el título queda quieto"
    ctx.close()
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/index.html")
    expect(page.locator("#h1")).to_have_text(TITULO)
    assert page.locator("#h1 .palabra").count() == 0, "con «reducir movimiento» el título no se anima"
    ctx.close()


TRANSFORMA = """s => { const m = new DOMMatrix(getComputedStyle(document.querySelector(s)).transform);
  return { y: m.m42, escala: m.a }; }"""


def secciones_suben(browser, base, reducir=False):
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    if reducir:
        page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/index.html")
    # 31-dic-2026: las tarjetas con imagen no esperan ni suben; solo lo hacen los textos de cada sección
    t = page.evaluate(TRANSFORMA, ".momento")
    assert t == {"y": 0, "escala": 1}, f"las tarjetas con imagen se ven desde el principio: {t}"
    opaca = page.evaluate("getComputedStyle(document.querySelector('.momento')).opacity")
    assert opaca == "1", f"las tarjetas con imagen se ven desde el principio: opacidad {opaca}"
    t = page.evaluate(TRANSFORMA, "#como .sec__cab")
    if reducir:
        assert t == {"y": 0, "escala": 1}, f"con «reducir movimiento» solo se desvanecen: {t}"
    else:
        # Portada nueva (Arley, 21-dic-2026): apariciones suaves, un poco más abajo, sin cambiar de tamaño
        assert t["y"] >= 8 and t["escala"] == 1, f"antes de verse deberían esperar un poco más abajo: {t}"
        page.locator("#como .sec__cab").first.scroll_into_view_if_needed()
        page.wait_for_timeout(1400)
        t = page.evaluate(TRANSFORMA, "#como .sec__cab")
        assert t == {"y": 0, "escala": 1}, f"después de verse quedan en su lugar: {t}"
    ctx.close()


def muestras_se_elevan(browser, base, reducir=False):
    """Las tarjetas de tableros de la portada se elevan un poco al pasar el cursor, sin retraso,
    y toda la tarjeta abre la prueba (como en el catálogo). Con «reducir movimiento» no se mueven."""
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    if reducir:
        page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/index.html")
    tarjetas = page.locator(".muestra")
    tarjetas.nth(2).scroll_into_view_if_needed()
    page.wait_for_timeout(2000)
    # la tercera tarjeta entra con retraso al bajar; al pasar el cursor no debe esperar ese retraso
    # con el ratón directo: la tarjeta se mueve al elevarse y una ficha sobre ella no está «quieta»
    caja = tarjetas.nth(2).locator(".muestra__desc").bounding_box()
    page.mouse.move(caja["x"] + caja["width"] / 2, caja["y"] + caja["height"] / 2)
    page.wait_for_timeout(120 if not reducir else 300)
    y = page.evaluate("""() => { const t = getComputedStyle(document.querySelectorAll('.muestra')[2]).translate;
      return t === 'none' ? 0 : parseFloat(t.split(' ')[1] || 0); }""")
    if reducir:
        assert y == 0, f"con «reducir movimiento» la tarjeta no se mueve: {y}"
    else:
        assert -6 <= y <= -1, f"la tarjeta debería elevarse un poco y de inmediato: {y}"
        page.mouse.move(0, 0)
        page.wait_for_timeout(400)
        y = page.evaluate("() => getComputedStyle(document.querySelectorAll('.muestra')[2]).translate")
        assert y in ("none", "0px"), f"al salir el cursor vuelve a su sitio: {y}"
    caja = tarjetas.nth(0).locator(".muestra__desc").bounding_box()
    page.mouse.click(caja["x"] + caja["width"] / 2, caja["y"] + caja["height"] / 2)
    page.wait_for_url("**/a2-a-como-esta-la-pina.html?probar=1", wait_until="commit")
    ctx.close()


PAGINAS_SITIO = ["/index.html", "/entrar.html", "/suscripcion.html", "/tableros.html", "/estudiantes.html", "/404.html"]

# Regla @view-transition activa (dentro de un @media que se cumple) y duración del fundido.
# Se mira la regla y no una navegación real porque, sin pantalla, Chromium a veces omite la
# transición entre documentos aunque la página la pida (pasa también con páginas mínimas).
TRANSICION = """() => {
  const out = { navegacion: null, fundido: [] };
  const ver = (reglas) => { for (const r of reglas) {
    if (r instanceof CSSMediaRule) { if (matchMedia(r.conditionText).matches) ver(r.cssRules); }
    else if (window.CSSViewTransitionRule && r instanceof CSSViewTransitionRule) out.navegacion = r.navigation;
    else if (r.selectorText && r.selectorText.includes('::view-transition-')) out.fundido.push(r.style.animationDuration);
  } };
  for (const h of document.styleSheets) { try { ver(h.cssRules); } catch (e) {} }
  return out;
}"""


def paginas_se_funden(browser, base, reducir=False):
    """Al pasar de una página del sitio a otra, la nueva entra con un fundido corto (transición de
    vista entre documentos). Con «reducir movimiento» el cambio es directo, sin transición."""
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    if reducir:
        page.emulate_media(reduced_motion="reduce")
    for ruta in PAGINAS_SITIO:
        page.goto(base + ruta)
        t = page.evaluate(TRANSICION)
        if reducir:
            assert t["navegacion"] is None, f"{ruta}: con «reducir movimiento» el cambio de página no se anima: {t}"
        else:
            assert t["navegacion"] == "auto", f"{ruta}: el cambio de página debería fundirse: {t}"
            ms = [float(d[:-2]) if d.endswith("ms") else float(d[:-1]) * 1000 for d in t["fundido"]]
            assert ms and max(ms) <= 300, f"{ruta}: el fundido debe ser corto (≤ 300 ms): {t}"
    ctx.close()


def menu_movil_suave(browser, base, reducir=False):
    """El menú del teléfono se abre con un movimiento corto; con «reducir movimiento», solo se funde."""
    ctx = tn.contexto(browser, base, ancho=390, alto=844, movil=True)
    page = ctx.new_page()
    if reducir:
        page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/index.html")
    page.locator(".menu-btn").click()
    t = page.evaluate("""() => { const s = getComputedStyle(document.getElementById('menu'));
      return { props: s.transitionProperty, durs: s.transitionDuration.split(',').map(parseFloat) }; }""")
    assert "opacity" in t["props"] and max(t["durs"]) <= 0.3 and max(t["durs"]) > 0, f"el menú debe fundirse rápido: {t}"
    if reducir:
        assert "transform" not in t["props"], f"con «reducir movimiento» el menú no se desplaza: {t}"
    else:
        assert "transform" in t["props"], f"el menú debería bajar un poco al abrirse: {t}"
    expect(page.locator("#menu")).to_be_visible()
    ctx.close()


BUHO = """() => { const el = document.querySelector('header.nav .brand img');
  return el.getAnimations().filter(x => x.animationName).map(x => { const t = x.effect.getComputedTiming();
    return { nombre: x.animationName, it: t.iterations, delay: t.delay, fin: t.endTime }; }); }"""


def buho_saluda(browser, base, reducir=False):
    """Al cargar la portada, el pájaro del logo saluda una vez (corto, después de la entrada del
    héroe). Con «reducir movimiento» se queda quieto. En otras páginas no saluda al cargar."""
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    if reducir:
        page.emulate_media(reduced_motion="reduce")
    page.goto(base + "/index.html")
    a = page.evaluate(BUHO)
    if reducir:
        assert a == [], f"con «reducir movimiento» el pájaro no saluda: {a}"
    else:
        assert len(a) == 1 and a[0]["nombre"] == "saluda", f"el pájaro debería saludar al cargar: {a}"
        assert a[0]["it"] == 1, f"saluda una sola vez: {a}"
        assert a[0]["delay"] > 0 and a[0]["fin"] <= 2000, f"saluda pronto y corto (≤ 2 s): {a}"
        page.wait_for_timeout(a[0]["fin"] + 100)
        r = page.evaluate("() => getComputedStyle(document.querySelector('header.nav .brand img')).rotate")
        assert r in ("none", "0deg"), f"al terminar el saludo vuelve a su sitio: {r}"
    page.goto(base + "/tableros.html")
    assert page.evaluate(BUHO) == [], "fuera de la portada el pájaro no saluda al cargar"
    ctx.close()


MOVIMIENTO_VIVO = """() => document.getAnimations().map(a => ({
  quien: a.effect && a.effect.target ? (a.effect.target.className || a.effect.target.tagName) + '' : '?',
  nombre: a.animationName || a.transitionProperty || '?',
  mueve: a.effect.getKeyframes().some(k => ['transform', 'translate', 'rotate', 'scale', 'top', 'left']
    .some(p => p in k && k[p] !== 'none')) }))
  .filter(a => a.mueve)"""

INTERACTIVOS = "a, button, .muestra, .tarjeta"


def barrido_reducir(browser, base):
    """Revisión final de la fase 5: con «reducir movimiento», ninguna página del sitio desplaza nada
    al cargar, al bajar hasta el final ni al pasar el cursor por enlaces, botones y tarjetas."""
    for ancho, alto, movil in ((1280, 800, False), (390, 844, True)):
        ctx = tn.contexto(browser, base, ancho=ancho, alto=alto, movil=movil)
        page = ctx.new_page()
        page.emulate_media(reduced_motion="reduce")
        for ruta in PAGINAS_SITIO:
            page.goto(base + ruta)
            page.wait_for_timeout(600)
            vivos = page.evaluate(MOVIMIENTO_VIVO)
            assert vivos == [], f"{ruta} ({ancho}px): algo se mueve al cargar: {vivos}"
            page.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
            page.wait_for_timeout(300)
            vivos = page.evaluate(MOVIMIENTO_VIVO)
            assert vivos == [], f"{ruta} ({ancho}px): algo se mueve al bajar: {vivos}"
            if not movil:
                page.evaluate("() => window.scrollTo(0, 0)")
                piezas = page.locator(INTERACTIVOS).locator("visible=true")
                for i in range(min(piezas.count(), 60)):
                    el = piezas.nth(i)
                    try:
                        el.hover(timeout=500, force=True)
                    except Exception:
                        continue
                    vivos = page.evaluate(MOVIMIENTO_VIVO)
                    assert vivos == [], f"{ruta}: algo se mueve al pasar el cursor: {vivos}"
        ctx.close()


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            # Auditoría 2 (AUD-12): la portada se rediseñó en estilo libro (19–20 dic. 2026). Ya no tiene figuras que
            # flotan, fotos que se pegan, título que se escribe con cursor, muestras que se elevan al entrar ni
            # fundido de páginas; esas comprobaciones se retiraron. Se mantienen las que siguen valiendo y,
            # sobre todo, el barrido de «reducir movimiento».
            con_movimiento(browser, base)
            sin_movimiento(browser, base)
            figuras_quietas(browser, base)
            secciones_suben(browser, base)
            secciones_suben(browser, base, reducir=True)
            paginas_se_funden(browser, base, reducir=True)
            menu_movil_suave(browser, base)
            menu_movil_suave(browser, base, reducir=True)
            buho_saluda(browser, base)
            buho_saluda(browser, base, reducir=True)
            barrido_reducir(browser, base)
            browser.close()
    finally:
        proc.terminate()
    print("OK: movimiento de la portada")
    return 0


if __name__ == "__main__":
    sys.exit(main())
