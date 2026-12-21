#!/usr/bin/env python3
"""Nada queda cortado debajo de la barra de acciones en el repaso y el reto de ninguna práctica.

A 1280×585 y 1366×650 (el marco del computador), en cada práctica del índice: el repaso inicial y el reto final
(al que se llega con el punto de retomar de AUD3-01). Si algo no cabe, la práctica debe pasar de página (‹ 1/n ›),
nunca esconderlo tras la barra. Antes del arreglo, «Antes de terminar, revisa» quedaba cortado en dos prácticas.
Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright
    import practica_navegador as pn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

CORTADOS = """() => { const f = document.querySelector('.pr-fase'); const bar = f && f.querySelector(':scope > .pr-acciones'); if (!bar) return [];
  const tope = bar.getBoundingClientRect().top, fin = f.getBoundingClientRect().bottom, out = [];
  for (const e of f.querySelectorAll('li, button, p, label, textarea, .pr-tarjeta, .pr-rp__ficha')) {
    if (bar.contains(e) || !e.checkVisibility()) continue;
    const r = e.getBoundingClientRect();
    if (r.height && r.bottom > tope + 1 && r.top < fin) out.push((e.className || e.tagName) + ' ' + Math.round(r.bottom - tope) + 'px');
  }
  return out.slice(0, 4); }"""

AL_RETO = """(n) => { const d = window.PRACTICA[n]; const ni = e => e.tipo === 'empareja' ? (e.pares || []).length : (e.items || []).length;
  const st = JSON.parse(localStorage.getItem('la-practica') || '{}'); st.ses = st.ses || {};
  st.ses[n] = { v: 1, f: Date.now(), forma: d.ejercicios.map(ni).join(','), fase: 'reto', ej: 0, item: 0,
    res: d.ejercicios.map(e => Array(ni(e)).fill(null)), sem: 1, marcas: [] };
  localStorage.setItem('la-practica', JSON.stringify(st)); }"""


def main():
    httpd, base = pn.servidor()
    fallos = []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for w, h in [(1280, 585), (1366, 650)]:
                pg = b.new_page(viewport={"width": w, "height": h})
                pg.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
                pg.goto(base + "/estudiantes.html")
                for n in pg.evaluate("window.PRACTICA_INDICE"):
                    pg.evaluate("localStorage.setItem('la-lang','es'); localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1' }))")
                    pg.goto(base + "/estudiantes.html?t=" + n)
                    pg.locator(".pr-inicio").wait_for()
                    pg.evaluate(AL_RETO, n)
                    pg.reload()
                    pg.get_by_role("button", name="Continuar").click()
                    pg.locator(".pr-practica[data-fase='reto']").wait_for()
                    pg.wait_for_timeout(300)
                    for c in pg.evaluate(CORTADOS):
                        fallos.append(f"{w}×{h} {n} reto: {c}")
                    pg.goto(base + "/estudiantes.html?t=" + n)
                    pg.get_by_role("button", name="Empezar de nuevo").click()
                    pg.locator(".pr-practica[data-fase='repaso']").wait_for()
                    pg.wait_for_timeout(300)
                    for c in pg.evaluate(CORTADOS):
                        fallos.append(f"{w}×{h} {n} repaso: {c}")
                pg.close()
            b.close()
    finally:
        httpd.shutdown()
    assert not fallos, "Cortado bajo la barra:\n" + "\n".join(fallos)
    print("OK: nada cortado bajo la barra en repaso y reto")
    return 0


if __name__ == "__main__":
    sys.exit(main())
