#!/usr/bin/env python3
"""Cuarta auditoría (AUD4-09, 10 y 11): rejilla de temáticas, navegación entre prácticas y retomar con el estado completo.

- AUD4-09: la rejilla pone tantas columnas como temáticas (A1: 5 → 5 en 1366; C2: 2 → 2) y una sola en el celular.
- AUD4-10: una temática con una sola práctica abre la práctica; «volver» lleva a las temáticas del mismo nivel (no a
  una pantalla de una opción); ?tema= con una sola práctica la abre; la lista de temáticas recuerda la posición.
- AUD4-11: «Continuar» de la portada va directo a la pregunta (sin segunda confirmación); tras recargar vuelven el
  intento gastado, su aviso y la opción descartada, y las fichas puestas; cambiar la lengua de apoyo no mueve el
  avance; las parejas ya hechas siguen hechas.
Sale con 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import practica_navegador as pn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

SIGUIENTE = "[data-accion='siguiente']"


def ses(page, pr):
    return page.evaluate(f"(JSON.parse(localStorage.getItem('la-practica') || '{{}}').ses || {{}})['{pr}'] || null")


def columnas(page):
    return page.evaluate("""() => { const g = document.querySelector('.pr-temas');
      return { n: g.dataset.n, cols: getComputedStyle(g).gridTemplateColumns.split(' ').length }; }""")


def inicio(page, base, nivel="A1", apoyo="es"):
    page.goto(base + "/estudiantes.html")
    page.evaluate(f"localStorage.setItem('la-practica', JSON.stringify({{ apoyo: '{apoyo}', nivel: '{nivel}' }}))")
    page.goto(base + "/estudiantes.html")
    expect(page.locator(".pr-temas")).to_be_visible()


def tipo(page):
    return page.evaluate("""() => { const it = document.querySelector('.pr-item');
      if (!it) return '';
      if (it.querySelector('.pr-op')) return 'op';
      if (it.querySelector('.pr-ficha')) return 'fichas';
      if (it.querySelector('.pr-campo')) return 'campo';
      return 'otro'; }""")


def pasar(page):
    """Responde mal a propósito lo que haya (dos veces, para cerrar) y pasa a la siguiente pregunta."""
    for _ in range(4):
        if page.locator(SIGUIENTE).count():
            page.locator(SIGUIENTE).click()
            return
        page.evaluate("""() => { const c = document.querySelector('.pr-campo'); if (c) { c.value = 'zzz' + Math.random(); c.dispatchEvent(new Event('input', {bubbles:true})); }
          const f = document.querySelector('.pr-item .pr-ficha:not([disabled])'); if (f) f.click();
          const o = document.querySelector('.pr-item .pr-op:not([disabled])'); if (o) { o.click(); return; }
          const k = document.querySelector('[data-accion="comprobar"]'); if (k) k.click(); }""")
        page.wait_for_timeout(20)
    raise AssertionError("no se pudo pasar de pregunta")


def main():
    httpd, base = pn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={"width": 1366, "height": 800}, locale="es-CO")
            ctx.set_default_timeout(8000)
            ctx.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            page = ctx.new_page()
            errores = []
            page.on("pageerror", lambda e: errores.append(str(e)))

            # --- AUD4-09: columnas según cuántas temáticas hay
            inicio(page, base, "A1")
            # A1 tiene muchas temáticas (una por objetivo): la rejilla pasa a columnas que llenan el ancho, no a una por temática
            n1 = page.locator(".pr-temas .pr-tema").count()
            c = columnas(page)
            assert n1 >= 7 and c == {"n": "7", "cols": 4}, f"A1 ({n1} temáticas) en 1366: {c}"
            page.locator(".pr-seg button[data-nivel='C2']").click()
            expect(page.locator(".pr-seg button[data-nivel='C2'][aria-pressed='true']")).to_be_visible()
            # cuántas temáticas tiene C2 cambia al publicar tableros: se cuenta en la página (pocas: una columna por temática)
            n2 = page.locator(".pr-temas .pr-tema").count()
            assert 1 <= n2 < 5, f"C2 debería tener pocas temáticas para esta prueba: {n2}"
            c = columnas(page)
            assert c == {"n": str(n2), "cols": n2}, f"C2 ({n2} temáticas) en 1366: {c}"

            # --- español y portugués no se mezclan: «Estoy aprendiendo» elige la lengua de las temáticas
            page.locator("[data-aprendo='pt']").click()
            expect(page.locator("[data-aprendo='pt'][aria-pressed='true']")).to_be_visible()
            temas_pt = set(pn.re.findall(r'tematica: "([^"]+)"', "".join(p.read_text(encoding="utf-8") for p in (pn.ROOT / "practica/datos").glob("pt-a1-*.js"))))
            expect(page.locator(".pr-tema")).to_have_count(len(temas_pt))
            page.locator("[data-aprendo='es']").click()
            expect(page.locator(".pr-seg button[data-nivel='C2']")).to_be_visible()

            # --- AUD4-10: temática de una sola práctica → la práctica; volver → temáticas del mismo nivel
            inicio(page, base, "A1")
            page.locator(".pr-tema[data-tema='familia']").click()
            expect(page.locator(".pr-practica")).to_be_visible()
            assert "t=a1-es-tu-hermana" in page.url, page.url
            page.locator(".pr-volver").first.click()
            expect(page.locator(".pr-temas")).to_be_visible()
            assert page.locator(".pr-lista").count() == 0, "volvió a una pantalla de una sola opción"
            expect(page.locator(".pr-seg button[data-nivel='A1']")).to_have_attribute("aria-pressed", "true")
            page.goto(base + "/estudiantes.html?tema=familia&nivel=A1")
            expect(page.locator(".pr-practica")).to_be_visible()
            assert "t=a1-es-tu-hermana" in page.url, page.url

            # celular: una columna, y al volver de una temática la lista queda donde estaba
            ctx2 = b.new_context(viewport={"width": 390, "height": 600}, locale="es-CO")
            ctx2.set_default_timeout(8000)
            ctx2.route("**/*", lambda r: r.abort() if not r.request.url.startswith(base) else r.continue_())
            cel = ctx2.new_page()
            cel.on("pageerror", lambda e: errores.append(str(e)))
            inicio(cel, base, "C2")
            assert columnas(cel)["cols"] == 1, "en el celular la rejilla debe ser de una columna"
            tema = cel.locator(".pr-tema[data-tema='relatos'], .pr-tema[data-tema='opiniones']").last
            tema.scroll_into_view_if_needed()
            cel.evaluate("window.scrollBy(0, 120)")
            y0 = cel.evaluate("scrollY")
            assert y0 > 100, f"la lista del celular no baja lo suficiente para probar la posición ({y0})"
            tema.click()
            expect(cel.locator(".pr-lista")).to_be_visible()
            cel.go_back()
            expect(cel.locator(".pr-temas")).to_be_visible()
            cel.wait_for_function(f"Math.abs(scrollY - {y0}) < 40", timeout=3000)
            ctx2.close()

            # --- AUD4-11: primer error en una pregunta de opciones, y vuelta desde la portada
            PR = "a1-en-el-cafe"
            page.goto(base + f"/estudiantes.html?t={PR}")
            page.locator(".pb--main").click()        # Empezar
            page.locator(".pb--main").click()        # repaso → ejercicio 1
            casi = False
            vistas = {}
            for _ in range(30):
                expect(page.locator(".pr-practica[data-fase='ej']")).to_be_visible()
                cab = page.evaluate("""() => { const s = document.querySelector('.pr-fase[data-tipo="mezcla"]');
                  return s ? [s.dataset.tipoItem, s.querySelector('.pr-consigna').textContent] : null; }""")
                if cab:
                    vistas.setdefault(cab[0], set()).add(cab[1])
                if tipo(page) == "op" and not page.locator(SIGUIENTE).count():
                    ops = page.locator(".pr-item .pr-op")
                    for i in range(ops.count()):
                        ops.nth(i).click()
                        if page.locator(".pr-fb--casi").count():
                            casi = True
                            break
                        if page.locator(SIGUIENTE).count():
                            break
                    if casi:
                        break
                pasar(page)
            assert casi, "no apareció una pregunta de opciones donde fallar"
            # AUD4-22: en la sección mezclada, cada tipo de pregunta lleva su propia consigna
            esperado = {"ordena": "Ordena las palabras.", "elige": "Elige la respuesta correcta.", "dialogo": "Elige la respuesta correcta.",
                        "foto": "Elige la foto correcta.", "vf": "Observa y decide.", "completa": "Escribe la palabra que falta."}
            assert vistas, "no se vio la sección mezclada"
            for tp, textos in vistas.items():
                assert textos == {esperado[tp]}, f"consigna de «{tp}» en la mezcla: {textos}"
            s = ses(page, PR)
            assert s and s["intento"] == 1 and s["fbCasi"], f"el intento gastado no se guardó: {s}"
            leer = """() => ({ item: document.querySelector('.pr-item .pr-frase, .pr-item').innerText.slice(0, 80),
              mal: [...document.querySelectorAll('.pr-item .pr-op.es-mal')].map(o => o.dataset.i),
              casi: !!document.querySelector('.pr-fb--casi') })"""
            antes = page.evaluate(leer)
            assert antes["mal"], antes
            page.goto(base + "/estudiantes.html")
            page.locator(f".pr-seguir[data-continuar='{PR}']").click()
            expect(page.locator(".pr-practica[data-fase='ej']")).to_be_visible()
            assert page.locator("[data-retomar]").count() == 0, "pidió confirmar otra vez"
            despues = page.evaluate(leer)
            assert despues == antes, f"no volvió igual: {antes} → {despues}"

            # cambiar la lengua de apoyo a media pregunta no gasta ni borra el intento
            page.locator("#pr-apoyo button[lang='en']").click()
            s2 = ses(page, PR)
            page.wait_for_timeout(50)
            page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
            assert page.locator(".pr-fb--casi").count(), "el aviso del primer error desapareció al cambiar de lengua"
            page.reload()
            page.get_by_role("button", name="Continue").first.click()
            s3 = ses(page, PR)
            assert (s3["ej"], s3["item"], s3["intento"]) == (s["ej"], s["item"], 1), f"cambiar de lengua movió el avance: {s} → {s2} → {s3}"
            assert page.locator(".pr-fb--casi").count(), "tras recargar no volvió el aviso"

            # fichas puestas (ordena) sobreviven a la recarga
            for _ in range(40):
                if tipo(page) == "fichas" and not page.locator(SIGUIENTE).count():
                    break
                pasar(page)
                if page.locator(".pr-practica[data-fase='ej']").count() == 0:
                    raise AssertionError("no apareció un ejercicio de fichas antes del reto")
            # AUD4-14: consigna → actividad 24–40 px; actividad → botones 24–48 px; poner una ficha no mueve nada
            esp = page.evaluate("""() => { const f = document.querySelector('.pr-fase[data-tipo]');
              const cab = f.querySelector('.pr-fase__cab').getBoundingClientRect().bottom;
              const hijos = [...f.querySelectorAll('.pr-item *')].map(e => e.getBoundingClientRect()).filter(r => r.height > 0);
              const top = Math.min(...hijos.map(r => r.top)), bot = Math.max(...hijos.map(r => r.bottom));
              const bt = f.querySelector('.pr-acciones .pb').getBoundingClientRect().top;
              return [Math.round(top - cab), Math.round(bt - bot), Math.round(bt)]; }""")
            assert 24 <= esp[0] <= 40 and 24 <= esp[1] <= 48, f"espacios del ejercicio fuera de rango: {esp}"
            banco = page.locator(".pr-item .pr-ficha:not(.pr-ficha--puesta)")
            banco.nth(0).click()
            page.locator(".pr-item .pr-ficha:not(.pr-ficha--puesta)").nth(0).click()
            puestas = page.evaluate("[...document.querySelectorAll('.pr-item .pr-ficha--puesta')].map(f => f.textContent)")
            assert round(page.evaluate("document.querySelector('.pr-fase[data-tipo] .pr-acciones .pb').getBoundingClientRect().top")) == esp[2], "poner fichas movió la barra"
            assert len(puestas) == 2, puestas
            page.reload()
            page.get_by_role("button", name="Continue").first.click()
            tras = page.evaluate("[...document.querySelectorAll('.pr-item .pr-ficha--puesta')].map(f => f.textContent)")
            assert tras == puestas, f"las fichas puestas no volvieron: {puestas} → {tras}"

            # parejas: lo ya emparejado sigue hecho tras recargar
            PE = "a1-nos-vemos-el-sabado"
            page.goto(base + f"/estudiantes.html?t={PE}")
            page.locator(".pb--main").click()
            while page.locator(".pr-practica[data-fase='repaso']").count():
                page.locator(".pb--main").click()
            expect(page.locator(".pr-parejas")).to_be_visible()
            hecho = False
            izq = page.locator(".pr-parejas__col:not(.pr-parejas__col--der) .pr-par")
            for i in range(izq.count()):
                k = izq.nth(i).get_attribute("data-i")
                izq.nth(i).click()
                page.locator(f".pr-parejas__col--der .pr-par[data-i='{k}']").click()
                hecho = True
                break
            assert hecho, "no hay parejas"
            n1 = ses(page, PE)["pantalla"]["emp"]["hechas"]
            assert n1, "la pareja hecha no quedó guardada"
            page.reload()
            page.get_by_role("button", name="Continue").first.click()
            expect(page.locator(".pr-parejas")).to_be_visible()
            assert page.locator(".pr-par.es-ok").count() >= 2, "la pareja hecha no se ve tras recargar"
            assert ses(page, PE)["pantalla"]["emp"]["hechas"] == n1
            assert not errores, errores
            b.close()
    finally:
        httpd.shutdown()
    print("OK: rejilla, navegación entre prácticas y retomar con el estado completo")
    return 0


if __name__ == "__main__":
    sys.exit(main())
