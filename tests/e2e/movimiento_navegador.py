#!/usr/bin/env python3
"""Prueba de navegador del movimiento de la portada (fase 5 del rediseño).

Uso: python3 tests/e2e/movimiento_navegador.py
Comprueba que el título y los botones del héroe entran escalonados (cada pieza empieza después
de la anterior y todo termina en menos de un segundo) y que con «reducir movimiento» no hay
entrada animada: todo está visible desde el primer momento.
También, que las figuras del fondo del héroe flotan lento (vuelta de 12 s o más), son decorativas
(aria-hidden, sin captar el cursor), no abren scroll horizontal en móvil y se quedan quietas con
«reducir movimiento».
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright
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


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            con_movimiento(browser, base)
            sin_movimiento(browser, base)
            figuras_flotan(browser, base)
            figuras_quietas(browser, base)
            browser.close()
    finally:
        proc.terminate()
    print("OK: movimiento de la portada")
    return 0


if __name__ == "__main__":
    sys.exit(main())
