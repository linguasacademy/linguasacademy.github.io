#!/usr/bin/env python3
"""Auditoría 2 (AUD-07 y AUD-08) en la práctica: intentos y retroalimentación progresiva.

Uso: python3 tests/e2e/respuestas_navegador.py
- Repetir la misma respuesta errada (o enviarla dos veces con Enter y clic) no gasta el segundo intento.
- Primer error: pista; segundo error: solución con su explicación y «Intentar otra vez».
- Lo acertado después de ver la solución no cuenta «a la primera».
Sale con 0 si todo pasa; 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import practica_navegador as pn
    from recorrer import PASO, recorrer
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={"width": 1366, "height": 800}, locale="es-CO")
            ctx.set_default_timeout(8000)
            ctx.add_init_script("(() => { let s = 7; Math.random = () => (s = s * 16807 % 2147483647) / 2147483647; })()")
            ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            page = ctx.new_page()
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))
            page.goto(base + "/estudiantes.html?t=a1-en-el-cafe")
            page.evaluate("localStorage.setItem('la-lang', 'es')")
            page.reload()
            page.locator(".pb--main").click(); page.locator(".pb--main").click()
            d = pn.datos(page)
            # avanza (fallando) hasta el ejercicio de transformar
            while page.locator(".pr-fase[data-tipo]").get_attribute("data-tipo") != "transforma":
                r = page.evaluate(PASO); assert r, "atascado"
                pasos = locals().get("pasos", 0) + 1; assert pasos < 400, "no llega a transformar"
                page.wait_for_timeout(10)
            ej = int(page.locator(".pr-fase[data-tipo]").get_attribute("data-ej"))
            idx = int(page.locator(".pr-contador").inner_text().split("/")[0]) - 1
            it = d["ejercicios"][ej]["items"][idx]
            k = it["k"][0] if isinstance(it["k"], list) else it["k"]
            campo, fb = page.locator(".pr-campo"), page.locator(".pr-fb")
            comprobar = page.locator(".pr-acciones--item .pb--main")

            campo.fill("zzz"); comprobar.click()
            expect(page.locator(".pr-fb--casi")).to_be_visible()            # 1.er error: pista
            campo.fill("  ZZZ "); campo.press("Enter"); comprobar.click()   # la misma respuesta, dos veces
            expect(fb).to_contain_text("Es la misma respuesta de antes")
            expect(page.locator("[data-accion='siguiente']")).to_have_count(0)
            campo.fill("yyy"); comprobar.click()                             # 2.º error distinto: solución
            expect(page.locator(".pr-fb--mal")).to_be_visible()
            expect(page.locator(".pr-fb__correcta")).to_have_text(k)
            page.locator("[data-accion='reintentar-item']").click()          # volver a intentar tras la explicación
            expect(page.locator(".pr-campo")).to_have_value("")
            page.locator(".pr-campo").fill(k); page.locator(".pr-acciones--item .pb--main").click()
            expect(page.locator(".pr-fb--ok")).to_be_visible()
            expect(page.locator("[data-accion='reintentar-item']")).to_have_count(0)
            page.locator("[data-accion='siguiente']").click()
            recorrer(page)
            page.locator(".pr-texto").fill("Hola. Quiero un tinto, por favor.")
            page.locator(".pb--main").last.click()
            expect(page.locator(".pr-practica[data-fase='fin']")).to_be_visible()
            cifra = "".join(page.locator(".pr-fin__cifra").inner_text().split())
            # la misma práctica (mismo azar) recorrida sin el reintento da la misma cifra «a la primera»
            base_pg = ctx.new_page()
            base_pg.goto(base + "/estudiantes.html?t=a1-en-el-cafe")
            base_pg.locator(".pb--main").click(); base_pg.locator(".pb--main").click()
            recorrer(base_pg)
            base_pg.locator(".pr-texto").fill("Hola. Quiero un tinto, por favor.")
            base_pg.locator(".pb--main").last.click()
            cifra0 = "".join(base_pg.locator(".pr-fin__cifra").inner_text().split())
            assert cifra == cifra0, f"lo acertado tras ver la solución no cuenta a la primera: {cifra} frente a {cifra0}"
            assert not errores, errores
            b.close()
    finally:
        httpd.shutdown()
    print("OK: respuestas_navegador")


if __name__ == "__main__":
    main()
