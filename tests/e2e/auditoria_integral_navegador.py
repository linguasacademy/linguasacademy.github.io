#!/usr/bin/env python3
"""Auditoría integral del 21-dic-2026: portada y catálogo (secciones 2 y 3.2–3.5).

Uso: python3 tests/e2e/auditoria_integral_navegador.py
- 2.1 Terminología: «Explorar tableros» (nunca «Explorar clases» ni «Ver todas las clases»); la demostración es
  «Probar una clase gratis».
- 2.2 «Dos experiencias» ya no repite los pasos: 3 puntos por lado.
- 2.3 A 360×800 la vista del tablero empieza en la primera pantalla y el botón principal mide al menos 48 px.
- 2.5 El correo del pie es un enlace mailto: con la dirección visible.
- 2.4 Las preguntas frecuentes dicen lo mismo sobre dispositivos: computador o tablet para el tablero, celular para la práctica.
- 3.2 «Para» no ofrece «Clase de prueba» si ningún tablero la marca. 3.3 «Solo en vivo» no aparece si no reduce nada.
- 3.4 A 390×844 la primera tarjeta asoma sin plegar nada; habilidad y «Para» quedan bajo «Más filtros».
- 3.5 Inglés dice «Próximamente» también en el celular.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)


def portada(browser, base):
    ctx = tn.contexto(browser, base, ancho=360, alto=800, movil=True)
    page = ctx.new_page()
    page.goto(base + "/practicar.html")
    texto = page.locator("body").inner_text()
    for viejo in ["Explorar clases", "Ver todas las clases", "Probar esta clase", "Elige tu clase"]:
        assert viejo not in texto, f"portada: queda «{viejo}»"
    # Página del estudiante, «la ruta por niveles» (Arley, 1-ene-2027)
    assert "Empezar a practicar" in texto and "Gratis y sin cuenta." in texto
    tabs = page.locator("#niveles [role=tab]")
    assert tabs.count() == 6, f"la ruta: {tabs.count()} niveles"
    for n in ("A1", "A2", "B1", "B2", "C1", "C2"):
        page.locator(f"#rt-{n}").click()
        expect(page.locator("#niveles [role=tabpanel]:visible")).to_have_count(1)
        expect(page.locator(f"#rtp-{n} a.fila")).to_have_count(4)
        expect(page.locator(f"#rtp-{n} h3")).to_contain_text(f"prácticas en {n}")
    # El ejercicio: pista, porqué y acierto
    r = page.locator("[data-resp]")
    page.locator("[data-op='0']").click()
    expect(r).to_contain_text("cómo la mandaste")
    page.locator("[data-op='0']").click()
    expect(r).to_contain_text("el medio")
    page.locator("[data-op='1']").click()
    expect(r.locator("a")).to_have_attribute("href", re.compile("b1-para-donde-va"))
    # El avance: ejemplo hasta la primera práctica; después, el de esta persona
    expect(page.locator("[data-mapa-nota]")).to_contain_text("Ejemplo")
    page.evaluate("localStorage.setItem('la-practica', JSON.stringify({ p: { 'a1-en-el-cafe': { bien: 9, total: 10, estado: 'hecho', fecha: 1 } } }))")
    page.reload()
    expect(page.locator("[data-mapa-nota]")).to_contain_text("en este navegador")
    expect(page.locator("[data-nivel=A1] span")).to_contain_text("1 de ")
    expect(page.locator("[data-nivel=B1] span")).to_contain_text("0 de ")
    alto = page.evaluate("document.querySelector('.hero .btn').getBoundingClientRect().height")
    assert alto >= 48, f"botón principal de {alto}px"
    # 2.5 (Arley eligió mailto): el correo del pie abre el programa de correo y la dirección se ve para copiarla
    a = page.locator(".pie__correo a")
    assert (a.get_attribute("href") or "").startswith("mailto:"), a.get_attribute("href")
    assert "@" in a.inner_text()
    tn.sin_desborde(page, "página del estudiante 360")
    # La dirección anterior de los profes lleva a la portada
    page.goto(base + "/profesores.html#dentro")
    page.wait_for_url("**/#dentro")
    assert "Una plataforma pensada para profes de idiomas" in page.locator("h1").inner_text()
    expect(page.locator("[data-idioma-n=es]")).to_contain_text("tableros, de A1 a C2")
    assert page.locator("#estudiantes a.btn").get_attribute("href") == "practicar.html"
    for i in range(1, 7):
        page.locator(f"#dt-{i}").click()
        expect(page.locator("#dentro [role=tabpanel]:visible")).to_have_count(1)
        expect(page.locator(f"#dp-{i}")).to_be_visible()
    faq = page.evaluate("document.body.textContent")
    assert "desde el computador o el celular" not in faq
    assert "un computador o una tablet" in faq
    tn.sin_desborde(page, "portada de los profes 360")
    ctx.close()


def catalogo(browser, base):
    ctx = tn.contexto(browser, base, ancho=390, alto=844, movil=True)
    page = ctx.new_page()
    page.goto(base + "/tableros.html")
    page.wait_for_selector(".t", timeout=8000)
    # «Clase de prueba» se ofrece solo si el catálogo tiene alguna (la primera, a1-el-taller-de-ceramica, el 26-dic)
    oculta = page.locator("#b-publico option[value='prueba']").evaluate("o => o.hidden")
    hay = page.evaluate("window.CATALOGO.some(t => t.prueba && t.idioma === 'es')")
    assert oculta == (not hay), f"«Clase de prueba»: oculta={oculta} y hay tableros={hay}"
    assert not page.locator("input[name='vivo']").is_visible(), "«Solo en vivo» no reduce nada y sigue a la vista"
    assert not page.locator("#b-habilidad").is_visible(), "habilidad debería ir plegada en el celular"
    assert page.locator("#b-texto").is_visible() and page.locator(".niveles").is_visible()
    top = page.evaluate("document.querySelector('.t').getBoundingClientRect().top")
    assert top < 844, f"la primera tarjeta empieza en {top}px a 390×844"
    page.locator("[data-mas-filtros]").click()
    expect(page.locator("#b-habilidad")).to_be_visible()
    expect(page.locator("[data-mas-filtros]")).to_have_attribute("aria-expanded", "true")
    page.select_option("#b-habilidad", "interaccion-oral")
    expect(page.locator("[data-mas-n]")).to_have_text("(1)")
    c = page.locator('[data-cuenta-idioma="en"]')
    expect(c).to_be_visible()
    expect(c).to_have_text("Próximamente")
    expect(page.locator('[data-cuenta-idioma="pt"]')).to_have_text("")   # portugués ya tiene tableros
    tn.sin_desborde(page, "catálogo 390")
    ctx.close()
    # en PC todo sigue a la vista y no hay botón «Más filtros»
    ctx = tn.contexto(browser, base)
    page = ctx.new_page()
    page.goto(base + "/tableros.html")
    page.wait_for_selector(".t", timeout=8000)
    assert page.locator("#b-habilidad").is_visible() and not page.locator("[data-mas-filtros]").is_visible()
    if hay:   # el filtro deja exactamente las clases de prueba
        n = page.evaluate("window.CATALOGO.filter(t => t.prueba && t.idioma === 'es').length")
        page.select_option("#b-publico", "prueba")
        expect(page.locator(".t")).to_have_count(n)
        expect(page.locator(".t .tag--prueba")).to_have_count(n)
    ctx.close()


def nueva_revision(browser, base):
    """Auditoría 21-dic, nueva revisión: §3.2/§13 una sola explicación del acceso; §4.2 catálogo en celular."""
    ctx = browser.new_context(viewport={"width": 360, "height": 800}, is_mobile=True, has_touch=True, locale="es-CO")
    page = ctx.new_page()
    page.goto(base + "/tableros.html")
    page.wait_for_selector(".t", timeout=8000)
    top = page.evaluate("document.querySelector('.t').getBoundingClientRect().top")
    assert top < 720, f"la primera tarjeta empieza en {top}px a 360×800"
    assert "cuando la aprobemos" in page.locator("[data-saludo]").inner_text()
    assert page.locator('.app__cta a[href="entrar.html#crear"]').count() == 1
    # filtros recordados al volver de un tablero (sessionStorage la-catalogo)
    page.locator("[data-mas-filtros]").click()
    page.select_option("#b-publico", "adultos")
    page.fill("#b-texto", "cafe")
    page.goto(base + "/a1-en-el-cafe.html?probar=1", wait_until="domcontentloaded")
    page.goto(base + "/tableros.html")
    page.wait_for_selector(".t", timeout=8000)
    assert page.input_value("#b-texto") == "cafe" and page.input_value("#b-publico") == "adultos"
    assert page.locator("[data-mas-filtros]").get_attribute("aria-expanded") == "true", "«Más filtros» llega abierto si hay extras"
    page.goto(base + "/suscripcion.html")
    page.wait_for_load_state("domcontentloaded")
    assert page.locator("h1").inner_text().strip() == "Acceso para profesores"
    cuerpo = page.locator("main").inner_text()
    assert "entras directo" not in cuerpo and "candado" not in cuerpo and "suscripción" not in cuerpo.lower()
    assert page.locator(".pasos li").count() == 2
    assert page.locator("[data-contacto]").get_attribute("href").startswith("mailto:")
    assert page.locator("[data-sin-precio]").is_visible()
    ctx.close()


def main():
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)
            portada(browser, base)
            catalogo(browser, base)
            nueva_revision(browser, base)
            browser.close()
        print("OK · auditoría integral: portada y catálogo")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
