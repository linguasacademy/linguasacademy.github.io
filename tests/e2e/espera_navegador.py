#!/usr/bin/env python3
"""Auditoría del 1-ene-2027 (UX-03 y DEV-05): una carga que tarda lo dice y deja volver a cargar, y los círculos de una foto
esperan a la foto.

1. Panel, perfil del estudiante y un tablero con la red colgada: a los 8 s, aviso y «Volver a cargar».
2. Panel sin Firebase: el error trae su botón.
3. Tablero con una foto de círculos: no salen antes que la foto; si la foto falla dos veces, salen igual.
Uso: python3 tests/e2e/espera_navegador.py [--capturas /tmp/espera]. Sale con 77 si falta Playwright.
"""
from __future__ import annotations

import base64
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
    import sala_vivo_navegador as sv
    import sala_ensayo_navegador as se   # noqa: F401  deja en sv.HTML el tablero de ensayo estilo libro
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

FOTO = "https://images.unsplash.com/photo-prueba?w=900"
PIXEL = b'src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="'


def main():
    cap = Path(sys.argv[sys.argv.index("--capturas") + 1]) if "--capturas" in sys.argv else None
    if cap:
        cap.mkdir(parents=True, exist_ok=True)
    assert PIXEL in sv.HTML
    sv.HTML = sv.HTML.replace(PIXEL, f'src="{FOTO}"'.encode(), 1)
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {
                "profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
                "claves": {sv.TABLERO: base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")}}})

            # 1 · la red no responde (ni falla): todas las páginas a la vez
            c = sv.contexto(b, base, tn.PROFE)
            c.route("https://www.gstatic.com/firebasejs/**", lambda r: None)
            paginas = {"panel": "panel.html", "perfil": "estudiantes.html?perfil=1", "tablero": sv.TABLERO + ".html"}
            abiertas = {}
            for n, u in paginas.items():
                abiertas[n] = c.new_page()
                abiertas[n].goto(f"{base}/{u}", wait_until="domcontentloaded")
            for n, pg in abiertas.items():
                aviso = pg.locator("[data-tarda]")
                try:
                    expect(aviso).to_have_text("Está tardando más de lo normal.", timeout=12000)
                except AssertionError:
                    if cap:
                        pg.screenshot(path=str(cap / f"{n}-falla.png"))
                    raise AssertionError(f"{n}: no avisa que tarda: {pg.locator('body').inner_text()[:300]}")
                boton = pg.locator("[data-recargar]")
                expect(boton).to_be_visible()
                tn.sin_desborde(pg, n)
                if cap:
                    pg.screenshot(path=str(cap / f"{n}.png"))
                with pg.expect_navigation(wait_until="domcontentloaded"):
                    boton.click()
            c.unroute_all(behavior="ignoreErrors")
            c.close()
            print("[OK] 1 la espera larga se dice y se puede volver a cargar: " + ", ".join(paginas))

            # 2 · Firebase no llega: error con botón
            c = sv.contexto(b, base, tn.PROFE)
            c.route("https://www.gstatic.com/firebasejs/**", lambda r: r.abort())
            pg = c.new_page()
            pg.goto(base + "/panel.html")
            expect(pg.locator(".panel__estado--error [data-recargar]")).to_be_visible(timeout=20000)
            if cap:
                pg.screenshot(path=str(cap / "panel-error.png"))
            c.close()
            print("[OK] 2 el error del panel trae su botón")

            # 3 · los círculos esperan a la foto
            for falla in (False, True):
                c = sv.contexto(b, base, tn.PROFE)
                pend = []
                c.route(re.compile(r"https://images\.unsplash\.com/photo-prueba.*"), lambda r: pend.append(r))
                pg = c.new_page()
                pg.goto(f"{base}/{sv.TABLERO}.html", wait_until="domcontentloaded")
                expect(pg.locator("#pz.pz--espera")).to_be_visible()
                expect(pg.locator("#q1")).to_be_hidden()
                sitio = pg.locator("#pz").bounding_box()
                if cap and not falla:
                    pg.screenshot(path=str(cap / "foto-esperando.png"))
                if falla:
                    pend.pop().abort()
                    pg.wait_for_timeout(700)
                    expect(pg.locator("#q1")).to_be_hidden()
                    for _ in range(40):
                        if pend: break
                        pg.wait_for_timeout(100)
                    assert pend and "otra=1" in pend[0].request.url, "no volvió a pedir la foto"
                    pend.pop().abort()
                else:
                    pend.pop().fulfill(content_type="image/jpeg", body=tn.FOTOS[0].read_bytes())
                expect(pg.locator("#pz.pz--espera")).to_have_count(0)
                expect(pg.locator("#q1")).to_be_visible()
                assert pg.locator("#pz").bounding_box() == sitio, "la foto movió la página"
                if cap and not falla:
                    pg.screenshot(path=str(cap / "foto-lista.png"))
                c.unroute_all(behavior="ignoreErrors")
                c.close()
            print("[OK] 3 los círculos salen con su foto, o sin ella si falla dos veces")
            b.close()
    finally:
        proc.terminate()
    return 0


if __name__ == "__main__":
    sys.exit(main())
