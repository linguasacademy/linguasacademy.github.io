#!/usr/bin/env python3
"""Prácticas en el celular (Arley 21-dic-2026: «debo bajar para darle al botón de siguiente todo el tiempo… la letra
es bastante grande»).

En 360×640 y 390×664 (área visible típica con las barras del navegador), en cada práctica del índice, se recorren
los primeros pasos de cada ejercicio y se comprueba en cada pantalla:
  - la barra de botones (si tiene botones) está dentro de la pantalla, sin bajar;
  - la página no se sale por los lados;
  - la letra de las opciones y fichas es de 16 px (la frase del ítem, 18 px).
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
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

MIDE = """() => { const ac = document.querySelector('.pr-practica > .pr-fase[data-tipo] > .pr-acciones, .pr-practica > .pr-reto > .pr-acciones');
  const out = [];
  if (ac && ac.querySelector('button') && ac.getBoundingClientRect().bottom > innerHeight + 1) out.push('barra fuera: ' + Math.round(ac.getBoundingClientRect().bottom - innerHeight) + 'px');
  if (document.scrollingElement.scrollWidth > innerWidth + 1) out.push('desborde lateral ' + (document.scrollingElement.scrollWidth - innerWidth) + 'px');
  for (const s of ['.pr-op', '.pr-ficha', '.pr-par']) { const e = document.querySelector('.pr-fase ' + s); if (e && e.checkVisibility() && getComputedStyle(e).fontSize !== '16px') out.push(s + ' ' + getComputedStyle(e).fontSize); }
  const f = document.querySelector('.pr-fase'); return { out, clave: f ? (f.dataset.ej || f.className) : '' }; }"""


EN_EJ = """([n, ej]) => { const d = window.PRACTICA[n]; const ni = e => e.tipo === 'empareja' ? (e.pares || []).length : (e.items || []).length;
  const st = JSON.parse(localStorage.getItem('la-practica') || '{}'); st.ses = st.ses || {};
  st.ses[n] = { v: 1, f: Date.now(), forma: d.ejercicios.map(ni).join(','), fase: 'ej', ej: ej, item: 0,
    res: d.ejercicios.map(e => Array(ni(e)).fill(null)), sem: 1, marcas: [] };
  localStorage.setItem('la-practica', JSON.stringify(st)); }"""


def main():
    httpd, base = pn.servidor()
    fallos = []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for w, h in [(360, 640), (390, 664)]:
                ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=True, has_touch=True, locale="es-CO")
                ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
                pg = ctx.new_page()
                pg.goto(base + "/estudiantes.html")
                for n in pg.evaluate("window.PRACTICA_INDICE"):
                    total = 0
                    for ej in range(12):
                        pg.evaluate("localStorage.setItem('la-lang','es'); localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1' }))")
                        pg.goto(base + "/estudiantes.html?t=" + n)
                        pg.locator(".pr-inicio").wait_for()
                        if ej >= pg.evaluate("n => window.PRACTICA[n].ejercicios.length", n):
                            break
                        pg.evaluate(EN_EJ, [n, ej])
                        pg.reload()
                        pg.get_by_role("button", name="Continuar").click()
                        pg.locator(".pr-fase[data-tipo]").first.wait_for()
                        for _ in range(8):
                            if not pg.locator(".pr-fase[data-tipo]").count():
                                break
                            m = pg.evaluate(MIDE)
                            for o in m["out"]:
                                fallos.append(f"{w}×{h} {n} [ej {m['clave']}]: {o}")
                            total += 1
                            if not pg.evaluate(PASO):
                                break
                            pg.wait_for_timeout(15)
                    if total < 4:
                        fallos.append(f"{w}×{h} {n}: solo {total} pantallas revisadas")
                ctx.close()
            b.close()
    finally:
        httpd.shutdown()
    fallos = list(dict.fromkeys(fallos))
    if fallos:
        print("\n".join(fallos[:40]))
        sys.exit(1)
    print("OK prácticas en el celular: barra a la vista, sin desborde, letra de 16 px")


if __name__ == "__main__":
    main()
