#!/usr/bin/env python3
"""Prueba de navegador del movimiento de la portada (fase 5 del rediseño).

Uso: python3 tests/e2e/movimiento_navegador.py
Comprueba que el título y los botones del héroe entran escalonados (cada pieza empieza después
de la anterior y todo termina en menos de un segundo) y que con «reducir movimiento» no hay
entrada animada: todo está visible desde el primer momento.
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


def main() -> int:
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            con_movimiento(browser, base)
            sin_movimiento(browser, base)
            browser.close()
    finally:
        proc.terminate()
    print("OK: movimiento de la portada")
    return 0


if __name__ == "__main__":
    sys.exit(main())
