#!/usr/bin/env python3
"""Arley, 2-ene-2027: la casita y «Empezar clase» en la barra de arriba de los tableros estilo libro, y nada abajo.

  1. El profe ve la casita (a panel.html) y «Empezar clase»; no hay botón abajo. Caben en la barra de 320 a 1920 px.
  2. «Empezar clase» copia el enlace del estudiante y abre la sala; con ese enlace el estudiante entra, y no ve los botones.
  3. «En clase» despliega copiar, ver como estudiante y terminar; Escape y tocar fuera lo cierran.
  4. Si el navegador no deja copiar, el enlace se dice a la vista.
  5. Si la base falla, se avisa de que el enlace copiado no sirve y el botón vuelve a estar listo.
  6. Terminar: «Cancelar» tiene el foco; al confirmar se vuelve al tablero con «Empezar clase».
  7. El enlace de una clase cerrada lo dice debajo de la barra, con la salida al tablero.
Sale con 77 si falta Playwright.
"""
from __future__ import annotations

import base64
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import sala_ensayo_navegador as se
    import sala_vivo_navegador as sv
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

CABE = """() => { const B = document.querySelector('#barra').getBoundingClientRect(), v = [...document.querySelectorAll('#vivoCasa,#cuenta,#vivoEmpezar,#vivo:not([hidden]),#reini,#lenguas button')].map(e => [e.id || e.dataset.l, e.getBoundingClientRect()]);
  const mal = []; v.forEach(([n, r], i) => { if (r.width < 5 || r.left < -.5 || r.right > innerWidth + .5 || r.top < B.top - .5 || r.bottom > B.bottom + .5) mal.push(n + ' se sale'); if (i && v[i - 1][1].right > r.left + .5) mal.push(v[i - 1][0] + ' pisa ' + n); });
  if (document.scrollingElement.scrollWidth > innerWidth + 1) mal.push('desborde'); return mal; }"""


def main() -> int:
    nav = next((a for a in sys.argv[1:] if not a.startswith("-")), "chromium")
    proc, base = tn.servidor()
    url = f"{base}/{sv.TABLERO}.html"
    try:
        with sync_playwright() as p:
            b = getattr(p, nav).launch()
            tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
                                               "claves": {sv.TABLERO: base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")}}})
            errores: list[str] = []
            c = sv.contexto(b, base, tn.PROFE)
            c.add_init_script("""window.__copiado = null; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => {
              if (sessionStorage.getItem('sin-copia')) return Promise.reject(new Error('no')); sessionStorage.setItem('copiado', t); return navigator.userActivation && !navigator.userActivation.isActive ? Promise.reject(new Error('sin gesto')) : Promise.resolve(); } } });
              document.execCommand = () => false;""")
            pg = c.new_page()
            pg.on("pageerror", lambda e: se.anota_error(errores, "profe", e))
            medidas = ((1280, 585), (1920, 880), (1140, 620), (820, 1180), (390, 844), (360, 740), (320, 640))

            def caben(que):
                for w, h in medidas:
                    pg.set_viewport_size({"width": w, "height": h})
                    pg.wait_for_timeout(200)
                    assert pg.evaluate(CABE) == [], f"{que} a {w} px: {pg.evaluate(CABE)}"
                pg.set_viewport_size({"width": 1280, "height": 585})

            pg.goto(url)
            expect(pg.get_by_role("link", name="Ir a mi inicio")).to_have_attribute("href", "panel.html")
            empezar = pg.get_by_role("button", name="Empezar clase")
            expect(empezar).to_be_visible()
            expect(pg.locator("#vivoChip")).to_be_hidden()
            assert pg.locator("[data-la-casa]").count() == 1 and pg.locator("[data-la-empezar]").count() == 1
            caben("sin clase")
            print("[OK] 1 casita y «Empezar clase» arriba, nada abajo")

            # 5 · la base falla: antes de abrir ninguna sala
            pg.evaluate("() => { window.__crear = LA_FB.sala.crear; LA_FB.sala.crear = () => Promise.reject(new Error('prueba')); }")
            empezar.click()
            expect(pg.locator("#vivoAviso")).to_contain_text("el enlace copiado no sirve")
            expect(empezar).to_be_enabled()
            pg.evaluate("() => { LA_FB.sala.crear = window.__crear; }")
            print("[OK] 5 si no se puede abrir, lo dice")

            empezar.click()
            pg.wait_for_url(re.compile(r"\?sala=[0-9a-z]+$"))
            en = pg.get_by_role("button", name="En clase")
            expect(en).to_be_visible()
            expect(pg.locator("#vivoAviso")).to_contain_text("El enlace ya está copiado")
            enlace = pg.evaluate("sessionStorage.getItem('copiado')")
            assert enlace == pg.url, (enlace, pg.url)
            al = se.entrar(b, base, enlace.split("sala=")[1], errores, "estudiante")
            assert al.locator("#vivoCasa,#vivoEmpezar,#vivoChip").count() == 0, "el estudiante ve los botones del profe"
            expect(pg.locator("#vivo")).to_contain_text("en línea")
            caben("en clase")
            print("[OK] 2 copia el enlace, abre la clase y el estudiante entra")

            menu = pg.locator("#vivoChip")
            en.click()
            expect(menu.get_by_role("button", name="Copiar enlace del estudiante")).to_be_focused()
            expect(en).to_have_attribute("aria-expanded", "true")
            pg.keyboard.press("Escape")
            expect(menu).to_be_hidden(); expect(en).to_be_focused()
            en.click(); expect(menu).to_be_visible()
            pg.mouse.click(640, 560); expect(menu).to_be_hidden()
            for w, h in medidas:
                pg.set_viewport_size({"width": w, "height": h}); pg.wait_for_timeout(200)
                en.click(); expect(menu).to_be_visible()
                r = menu.bounding_box()
                assert r["x"] >= 0 and r["x"] + r["width"] <= w and r["y"] + r["height"] <= h, f"menú fuera a {w} px: {r}"
                en.click(); expect(menu).to_be_hidden()
            pg.set_viewport_size({"width": 1280, "height": 585})
            print("[OK] 3 el menú de «En clase»")

            en.click(); menu.locator(".sale").click()
            expect(menu.locator(".no")).to_be_focused()
            pg.mouse.click(640, 560); expect(menu.locator(".si")).to_be_visible()
            pg.keyboard.press("Tab"); menu.locator(".no").focus(); pg.keyboard.press("Escape")
            expect(menu.locator(".sale")).to_be_visible()
            menu.locator(".sale").click(); menu.locator(".si").click()
            pg.wait_for_url(re.compile(r"\.html$"))
            expect(empezar).to_be_visible()
            print("[OK] 6 terminar la clase")

            pg.evaluate("sessionStorage.setItem('sin-copia', '1')")
            empezar.click(); pg.wait_for_url(re.compile(r"\?sala=[0-9a-z]+$"))
            expect(pg.locator("#vivoAviso")).to_contain_text(pg.url)
            print("[OK] 4 sin permiso para copiar, el enlace queda a la vista")

            # 7 · el enlace de una clase ya cerrada: lo dice debajo de la barra, a la vista, con la salida
            sala = pg.url.split("sala=")[1]
            pg.evaluate("s => firebase.apps[0].database().ref('salas/' + s + '/cerrada').set(true)", sala)
            pg.close(); pg = c.new_page(); pg.set_viewport_size({"width": 1280, "height": 585})
            pg.goto(url + "?sala=" + sala); menu = pg.locator("#vivoChip")
            expect(menu.locator(".sinsala")).to_be_visible()
            r, t = menu.bounding_box(), pg.locator("#barra").bounding_box()
            assert r["y"] >= t["y"] + t["height"] and r["x"] > 640, f"el aviso de sala cerrada tapa la barra: {r}"
            print("[OK] 7 sala cerrada")
            assert not errores, errores
            b.close()
    finally:
        proc.terminate()
    return 0


if __name__ == "__main__":
    sys.exit(main())
