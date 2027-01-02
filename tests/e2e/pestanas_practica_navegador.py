#!/usr/bin/env python3
"""Auditoría del 1-ene-2027: el avance de las prácticas no se pierde entre pestañas, y la dirección manda sobre lo guardado.

DEV-01  cinco prácticas abiertas a la vez conservan cada una su avance, también tras cerrar las pestañas; una pestaña vieja
        de la misma práctica no pisa a la que avanzó y se pone al día al volver a ella; lo borrado al salir no reaparece.
DEV-02  ?idioma= y ?nivel= mandan sobre «Estoy aprendiendo» guardado (y un enlace viejo, solo con ?nivel=, también llega).
DEV-05  sin la foto no se gasta un intento; si no llega, queda su descripción y se puede responder.
UX-02   la página no es más ancha que la pantalla a 320 px, en las tres lenguas.
I18N-03 Sí / No llevan la lengua de las explicaciones.
Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import practica_navegador as pn
    from recorrer import PASO
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

CINCO = ["a1-donde-queda", "a1-en-el-cafe", "a1-la-heladeria-de-frutas", "a2-este-bus-me-sirve", "a2-en-el-medico"]
LEER = "JSON.parse(localStorage.getItem('la-practica') || '{}')"
CAJA = """() => { const c = document.querySelector('.pr-cla__caja'); if (!c) return false;
  (document.querySelector('.pr-acciones .pb--pri') || document.querySelector('.pr-cla__caja:not(.es-mal)')).click(); return true; }"""
PNG = bytes.fromhex("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49444154789c6360f8cfc0f01f00050001ff"
                    "a5f645400000000049454e44ae426082")


def avanzar(page, hasta):
    """Responde hasta quedar en la pregunta `hasta` (desde 0) o en otro ejercicio."""
    for _ in range(400):
        s = page.evaluate(LEER)["ses"].get(page.locator(".pr-practica").get_attribute("data-practica")) or {}
        hechas = sum(1 for r in (s.get("res") or [[]])[0] if r)
        if s.get("ej", 0) > 0 or (s.get("item", 0) or hechas) >= hasta:
            return
        assert page.evaluate(CAJA) or page.evaluate(PASO), "atascado: " + page.locator(".pr-fase").inner_html()[:900]
        page.wait_for_timeout(10)
    raise AssertionError("no avanzó")


def empezar(page, base, pr):
    page.goto(f"{base}/estudiantes.html?t={pr}")
    page.locator(".pb--main").click()
    page.locator(".pb--main").click()
    expect(page.locator(".pr-practica[data-fase='ej']")).to_be_visible()


def punto(s):
    return (s["fase"], s["ej"], s["item"], [[bool(r) for r in l] for l in s["res"]])


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            errores = []

            def contexto(guardado, **kw):
                c = b.new_context(**{"viewport": {"width": 1366, "height": 800}, "locale": "es-CO", **kw})
                c.set_default_timeout(8000)
                c.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
                c.on("page", lambda pg: pg.on("pageerror", lambda e: errores.append(str(e))))
                pg = c.new_page()
                pg.goto(base + "/robots.txt")
                pg.evaluate("g => { localStorage.setItem('la-lang','es'); localStorage.setItem('la-practica', JSON.stringify(g)); }", guardado)
                return c, pg

            # DEV-01 · lo que ya había (formato de siempre) sigue, y cinco pestañas no se pisan
            viejo = {"bien": 20, "total": 24, "estado": "hecho", "fecha": "2026-12-20"}
            ctx, ctl = contexto({"apoyo": "es", "nivel": "A1", "p": {"a1-en-la-plaza": viejo}, "borradores": {"a1-en-la-plaza": "Hola"}})
            tabs = []
            for pr in CINCO:
                t = ctx.new_page()
                t.goto(f"{base}/estudiantes.html?t={pr}")
                tabs.append(t)
            for t in tabs:
                t.locator(".pb--main").click()
                t.locator(".pb--main").click()
            for n in (1, 2):   # alternando, como quien salta de una a otra
                for t in tabs:
                    avanzar(t, n)
            antes = ctl.evaluate(LEER)
            assert sorted(antes["ses"]) == sorted(CINCO), f"se perdió avance: {sorted(antes['ses'])}"
            for t in tabs:
                t.close(run_before_unload=False)
            despues = ctl.evaluate(LEER)
            assert all(punto(despues["ses"][x]) == punto(antes["ses"][x]) for x in CINCO), "cerrar las pestañas cambió el avance"
            assert despues["p"]["a1-en-la-plaza"] == viejo and despues["borradores"]["a1-en-la-plaza"] == "Hola", despues
            for pr in CINCO:
                ctl.goto(f"{base}/estudiantes.html?t={pr}")
                expect(ctl.locator("[data-retomar]")).to_be_visible()
            print("  ok · cinco prácticas a la vez")

            # DEV-01 · la misma práctica en dos pestañas
            pr = CINCO[1]
            ctl.goto(base + "/robots.txt")
            ctl.evaluate("localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1' }))")
            vieja, nueva = ctx.new_page(), ctx.new_page()
            empezar(vieja, base, pr)
            nueva.goto(f"{base}/estudiantes.html?t={pr}")
            nueva.get_by_role("button", name="Continuar").click()
            avanzar(nueva, 3)
            s = ctl.evaluate(LEER)["ses"][pr]
            vieja.evaluate("window.dispatchEvent(new Event('pagehide'))")
            assert punto(ctl.evaluate(LEER)["ses"][pr]) == punto(s), "la pestaña vieja pisó el avance al salir"
            vieja.evaluate("window.dispatchEvent(new Event('focus'))")
            expect(vieja.locator(".pr-contador")).to_contain_text(f"{s['item'] + 1} /")
            quieta = vieja.evaluate("(window.__n1 = document.querySelector('.pr-item'), 1)")
            vieja.evaluate("window.dispatchEvent(new Event('focus'))")
            assert quieta and vieja.evaluate("window.__n1 === document.querySelector('.pr-item')"), "volver sin cambios no debe repintar"
            # salir de la cuenta en otra pestaña borra lo guardado: esta no lo devuelve
            ctl.evaluate("localStorage.removeItem('la-practica')")
            nueva.evaluate("window.dispatchEvent(new Event('pagehide'))")
            assert not (ctl.evaluate(LEER).get("ses") or {}), "reapareció lo que se borró al salir"
            ctx.close()
            print("  ok · la misma práctica en dos pestañas")

            # DEV-02
            ctx, pg = contexto({"apoyo": "es", "nivel": "A1", "meta": "pt"})
            for q in ("nivel=B2&idioma=es", "nivel=B2"):
                pg.evaluate("localStorage.setItem('la-practica', JSON.stringify({ apoyo: 'es', nivel: 'A1', meta: 'pt' }))")
                pg.goto(f"{base}/estudiantes.html?{q}")
                expect(pg.locator(".pr-barra [data-nivel='B2']")).to_have_attribute("aria-pressed", "true")
                expect(pg.locator("[data-aprendo='es']")).to_have_attribute("aria-pressed", "true")
            pg.goto(f"{base}/estudiantes.html?nivel=A1&idioma=pt")
            expect(pg.locator("[data-aprendo='pt']")).to_have_attribute("aria-pressed", "true")
            pg.locator("[data-aprendo='es']").click()
            expect(pg.locator("[data-aprendo='es']")).to_have_attribute("aria-pressed", "true")
            pg.go_back()
            expect(pg.locator("[data-aprendo='pt']")).to_have_attribute("aria-pressed", "true")
            ctx.close()
            print("  ok · idioma y nivel de la dirección")

            # UX-02
            for l in ("es", "en", "pt"):
                ctx, pg = contexto({"apoyo": l, "nivel": "A1"}, viewport={"width": 320, "height": 700}, has_touch=True)
                pg.goto(f"{base}/estudiantes.html?nivel=A1&idioma=es")
                expect(pg.locator(".pr-barra .pr-seg")).to_be_visible()
                ancho = pg.evaluate("document.documentElement.scrollWidth")
                assert ancho <= 320, f"{l}: {ancho}px de ancho en una pantalla de 320"
                toque = pg.evaluate("[...document.querySelectorAll('.pr-barra .pr-seg button')].map(x => x.getBoundingClientRect()).map(r => Math.min(r.width, r.height))")
                assert min(toque) >= 44, toque
                ctx.close()
            print("  ok · 320 px sin desborde")

            # DEV-05 + I18N-03: la foto tarda, llega, o falla
            ctx, pg = contexto({"apoyo": "en", "nivel": "A1"})
            pend, modo = [], {"m": "espera"}

            def fotos(r):
                if modo["m"] == "espera":
                    pend.append(r)
                elif modo["m"] == "falla":
                    r.abort()
                else:
                    r.fulfill(body=PNG, content_type="image/png")
            ctx.route("https://images.unsplash.com/**", fotos)
            vistos = set()
            pg.goto(f"{base}/estudiantes.html?t={CINCO[1]}", wait_until="domcontentloaded")
            pg.locator(".pb--main").click()
            pg.locator(".pb--main").click()
            while vistos != {"foto", "vf"}:
                tipo = pg.locator(".pr-fase").get_attribute("data-tipo-item")
                if tipo in ("foto", "vf") and tipo not in vistos and pg.locator(".pr-foto.es-espera").count():
                    op = pg.locator(".pr-op").first
                    op.click()
                    assert pg.locator(".pr-op.es-ok, .pr-op.es-mal").count() == 0, "gastó un intento sin la foto"
                    caja = pg.locator(".pr-foto").first.bounding_box()
                    if tipo == "foto":
                        modo["m"] = "llega"
                        for r in pend:
                            r.fulfill(body=PNG, content_type="image/png")
                        pend.clear()
                        expect(pg.locator(".pr-foto.es-espera")).to_have_count(0)
                        assert pg.locator(".pr-foto__alt").count() == 0
                        modo["m"] = "espera"
                    else:
                        modo["m"] = "falla"
                        for r in pend:
                            r.abort()
                        pend.clear()
                        expect(pg.locator(".pr-foto__alt")).not_to_be_empty()
                        assert pg.locator(".pr-op").first.get_attribute("lang") == "en"
                        modo["m"] = "espera"
                    assert pg.locator(".pr-foto").first.bounding_box() == caja, "la foto movió el ejercicio al llegar"
                    vistos.add(tipo)
                    op.click()
                    assert pg.locator(".pr-op.es-ok, .pr-op.es-mal").count() >= 1, "con la foto resuelta se debe poder responder"
                for r in pend:
                    r.abort()
                pend.clear()
                if pg.locator(".pr-practica").get_attribute("data-fase") != "ej":
                    break
                assert pg.evaluate(PASO), "atascado"
                pg.wait_for_timeout(15)
            assert vistos == {"foto", "vf"}, vistos
            ctx.unroute_all(behavior="ignoreErrors")
            ctx.close()
            print("  ok · fotos que tardan o fallan")
            assert not errores, errores
            b.close()
    finally:
        httpd.shutdown()
    print("OK: pestañas, dirección y fotos de las prácticas")
    return 0


if __name__ == "__main__":
    sys.exit(main())
