#!/usr/bin/env python3
"""Prueba gratis de 15 días (Arley, 1-ene-2027), con la base simulada y las reglas reales.

Uso: python3 tests/e2e/prueba_gratis_navegador.py [--capturas DIR]
  aprobar()   la administración ve quién pide acceso y aprueba con 15 días; el profe de antes sigue sin vencimiento
  profe()     el profe ve los días que le quedan en el panel y en su página de acceso; al terminar, el tablero se cierra
  novedades() número junto a «Solicitudes» y lista de lo que pasó: terminó sin suscribirse, se suscribió, profe nuevo
  planes()    con el cobro encendido, durante la prueba se ofrecen los planes y se dice cuándo es el primer cobro
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
    import suscripcion_navegador as sn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado"); sys.exit(77)

DIA = sn.DIA
JEFE = {"uid": "jefe", "isAnonymous": False, "provider": "google.com", "email": "jefe@ejemplo.co", "displayName": "Jefe Prueba"}


def ficha(nombre, estado, hace=40):
    return {"nombre": nombre, "correo": nombre.split()[0].lower() + "@ejemplo.co", "estado": estado, "idiomas": {"es": True}, "idioma": "es", "creado": sn.ahora() - hace * DIA}


def prueba(dias):
    return {"plan": "prueba", "estado": "prueba", "hasta": int(sn.ahora() + dias * DIA), "actualizado": sn.ahora() - DIA}


def sembrar(base, profes, sus=None):
    tn.api(base, "semilla", {"arbol": {"admins": {"jefe": True}, "claves": {"a2-en-el-medico": "k" * 43}, "profes": profes, "suscripciones": sus or {}}})


def aprobar(b, base):
    for ancho in (1366, 390):
        sembrar(base, {"ana": ficha("Ana Gómez", "pendiente", 0), "beto": ficha("Beto Ruiz", "aprobado")})
        ctx, page = sn.abrir(b, base, JEFE, "/admin.html", ancho=ancho, cfg=None)
        expect(page.locator("[data-novedades]")).to_contain_text("Ana Gómez pidió acceso")
        expect(page.locator("[data-novedades]")).not_to_contain_text("Beto Ruiz")
        tn.sin_desborde(page, f"admin {ancho}"); sn.foto(page, f"admin-solicitud-{ancho}")
        page.get_by_role("button", name="Aprobar a Ana con 15 días gratis").click()
        expect(page.locator("[data-lista]")).to_contain_text("Nada en esta lista")
        arbol = tn.api(base, "arbol")
        s = arbol["suscripciones"]["ana"]
        assert arbol["profes"]["ana"]["estado"] == "aprobado" and s["plan"] == "prueba", arbol
        assert abs(s["hasta"] - sn.ahora() - 15 * DIA) < 60000, s
        page.get_by_role("button", name="Aprobadas").click()
        filas = page.locator("[data-lista] li")
        expect(filas.filter(has_text="Ana Gómez")).to_contain_text("Prueba gratis hasta el")
        expect(filas.filter(has_text="Beto Ruiz")).to_contain_text("Acceso sin vencimiento")
        tn.sin_desborde(page, f"admin aprobadas {ancho}"); sn.foto(page, f"admin-aprobadas-{ancho}")
        # volver a aprobar no da otros 15 días
        filas.filter(has_text="Ana Gómez").get_by_role("button", name="Volver a pendiente").click()
        page.get_by_role("button", name="Pendientes").click()
        page.get_by_role("button", name="Aprobar a Ana", exact=True).click()
        expect(page.locator("[data-lista]")).to_contain_text("Nada en esta lista")
        assert tn.api(base, "arbol")["suscripciones"]["ana"] == s
        page.get_by_role("button", name="Aprobadas").click()
        page.get_by_role("button", name="Dar acceso sin vencimiento").click()
        expect(filas.filter(has_text="Ana Gómez")).to_contain_text("Acceso sin vencimiento")
        assert "ana" not in (tn.api(base, "arbol").get("suscripciones") or {})
        sn.cerrar(ctx, page)
    sn.ok("aprobar: 15 días, una sola vez, y los de antes sin vencimiento")


def profe(b, base):
    casos = (("activa", 11.5, "te quedan 12 días", "Tu prueba gratis"), ("ultimo", .4, "menos de un día", "Tu prueba gratis"), ("fin", -1, "Tu prueba gratis terminó", "Tu prueba terminó el"))
    for nombre, dias, aviso, tarjeta in casos:
        sembrar(base, {"ana": ficha("Ana Gómez", "aprobado")}, {"ana": prueba(dias)})
        for ancho in (1366, 390):
            ctx, page = sn.abrir(b, base, sn.ANA, "/panel.html", ancho=ancho, cfg=None)
            expect(page.locator(".prueba-aviso")).to_contain_text(aviso)
            expect(page.locator(".prueba-aviso")).to_have_count(1)
            tn.sin_desborde(page, f"panel {nombre} {ancho}"); sn.foto(page, f"panel-{nombre}-{ancho}")
            page.locator(".prueba-aviso a").click()
            page.wait_for_url("**/suscripcion.html*")
            expect(page.locator("[data-plan] .plan__sin")).to_contain_text(tarjeta)
            expect(page.locator(".sus-op")).to_have_count(0)
            assert "USD" not in page.locator("main").inner_text(), "sin cobro encendido no se ven precios"
            tn.sin_desborde(page, f"acceso {nombre} {ancho}"); sn.foto(page, f"acceso-{nombre}-{ancho}")
            if nombre == "fin":
                expect(page.get_by_role("link", name="Escríbenos para seguir")).to_be_visible()
                page.goto(base + "/a2-en-el-medico.html")
                expect(page.locator("body")).to_contain_text("Tu prueba gratis terminó. Tus estudiantes y sus tareas siguen guardados.")
                sn.foto(page, f"tablero-fin-{ancho}")
            sn.cerrar(ctx, page)
    for lengua, texto in (("en", "12 days left"), ("pt", "faltam 12 dias")):
        sembrar(base, {"ana": ficha("Ana Gómez", "aprobado")}, {"ana": prueba(11.5)})
        ctx, page = sn.abrir(b, base, sn.ANA, "/tableros.html", ancho=390, lengua=lengua, cfg=None)
        expect(page.locator(".prueba-aviso")).to_contain_text(texto); tn.sin_desborde(page, "tableros " + lengua); sn.foto(page, "tableros-" + lengua)
        sn.cerrar(ctx, page)
    # aprobado antes de la prueba: no ve ningún aviso
    sembrar(base, {"ana": ficha("Ana Gómez", "aprobado")})
    ctx, page = sn.abrir(b, base, sn.ANA, "/suscripcion.html", cfg=None)
    expect(page.locator("[data-activa]")).to_be_visible(); expect(page.locator(".prueba-aviso")).to_have_count(0)
    sn.cerrar(ctx, page); sn.ok("profe: días que quedan, último día y final")


def novedades(b, base):
    pagada = {"sub": "I-1", "plan": "mensual", "estado": "activa", "pagadoHasta": sn.ahora() + 30 * DIA, "hasta": sn.ahora() + 36 * DIA, "desde": sn.ahora() - DIA, "actualizado": sn.ahora()}
    sembrar(base, {"ana": ficha("Ana Gómez", "aprobado"), "beto": ficha("Beto Ruiz", "aprobado"), "caro": ficha("Caro Díaz", "pendiente", 1), "dani": ficha("Dani Paz", "aprobado")},
            {"ana": prueba(-1), "beto": pagada, "dani": prueba(5)})
    ctx, page = sn.abrir(b, base, JEFE, "/tableros.html", cfg=None)
    page.evaluate("localStorage.setItem('la-admin-visto', Date.now() - 10 * 86400000)"); page.reload()
    expect(page.locator(".nav__links .nav-cuenta")).to_have_text("3"); sn.foto(page, "aviso-numero")
    page.locator(".nav__links [data-fila=solicitudes]").click()
    caja = page.locator("[data-novedades]")
    expect(caja.locator("li")).to_have_count(3)
    expect(caja).to_contain_text("La prueba de Ana Gómez terminó el"); expect(caja).to_contain_text("y no se suscribió")
    expect(caja).to_contain_text("Beto Ruiz se suscribió: plan mensual"); expect(caja).to_contain_text("Caro Díaz pidió acceso")
    page.get_by_role("button", name="Aprobadas").click(); sn.foto(page, "novedades")
    page.reload(); expect(page.locator("[data-lista] li").first).to_be_visible(); expect(caja).to_be_hidden()
    sn.cerrar(ctx, page); sn.ok("novedades: terminó, se suscribió y nuevo; al volver a entrar ya no salen")


def pagos(b, base):
    """Cobro a mano (Arley no tiene PayPal Business, 1-ene-2027): la administración anota que pagó un mes o un año."""
    for ancho in (1366, 390):
        sembrar(base, {"ana": ficha("Ana Gómez", "aprobado"), "beto": ficha("Beto Ruiz", "aprobado")}, {"ana": prueba(3)})
        ctx, page = sn.abrir(b, base, JEFE, "/admin.html", ancho=ancho, cfg=None)
        ana, beto = (page.locator("[data-lista] li").filter(has_text=n) for n in ("Ana Gómez", "Beto Ruiz"))
        expect(beto).to_contain_text("Acceso sin vencimiento"); expect(beto.get_by_role("button", name="Pagó un mes")).to_have_count(0)
        antes = tn.api(base, "arbol")["suscripciones"]["ana"]["hasta"]
        ana.get_by_role("button", name="Pagó un mes").click()
        expect(ana.locator(".confirma")).to_contain_text("¿Pagó un mes? Tendrá acceso hasta el"); tn.sin_desborde(page, f"confirmar pago {ancho}"); sn.foto(page, f"pago-confirmar-{ancho}")
        ana.get_by_role("button", name="No", exact=True).click()
        assert tn.api(base, "arbol")["suscripciones"]["ana"]["plan"] == "prueba"
        for boton, plan, lo, hi in (("Pagó un mes", "mensual", 28, 31), ("Pagó un año", "anual", 365, 366)):
            ana.get_by_role("button", name=boton).click(); ana.get_by_role("button", name="Sí, anotar el pago").click()
            expect(ana).to_contain_text(f"Pagó el plan {plan}; tiene acceso hasta el")
            s = tn.api(base, "arbol")["suscripciones"]["ana"]
            assert s["plan"] == plan and s["estado"] == "manual" and lo * DIA - 2 * 3600000 <= s["hasta"] - antes <= hi * DIA + 2 * 3600000, (s, antes)
            antes = s["hasta"]
        tn.sin_desborde(page, f"pago {ancho}"); sn.foto(page, f"pago-anotado-{ancho}")
        sn.cerrar(ctx, page)
    for dias, aviso, tarjeta in ((20, None, "Plan mensual"), (3, "Tu plan termina el", "Plan mensual"), (-1, "Tu plan terminó el", "Tu suscripción terminó el")):
        sembrar(base, {"ana": ficha("Ana Gómez", "aprobado")}, {"ana": {**prueba(dias), "plan": "mensual", "estado": "manual"}})
        ctx, page = sn.abrir(b, base, sn.ANA, "/suscripcion.html", ancho=390, cfg=None)
        expect(page.locator("[data-plan] .plan__sin")).to_contain_text(tarjeta); expect(page.locator(".sus-op")).to_have_count(0)
        expect(page.locator("[data-plan]")).not_to_contain_text("sus.")
        page.goto(base + "/panel.html"); page.wait_for_timeout(800)
        if aviso:
            expect(page.locator(".prueba-aviso")).to_contain_text(aviso)
        else:
            expect(page.locator(".prueba-aviso")).to_have_count(0)
        sn.cerrar(ctx, page)
    sn.ok("pagos: un mes o un año a mano, con la fecha antes de guardar")


def planes(b, base):
    for dias, boton in ((9, "btn--secondary"), (-1, "btn--primary")):
        sembrar(base, {"ana": ficha("Ana Gómez", "aprobado")}, {"ana": prueba(dias)})
        for ancho in (1366, 390):
            ctx, page = sn.abrir(b, base, ancho=ancho)
            plan = page.locator("[data-plan]")
            expect(plan).to_contain_text("10 USD al mes")
            expect(plan.get_by_role("button", name="Suscribirme con PayPal")).to_have_class("btn " + boton)
            (expect(plan).to_contain_text if dias > 0 else expect(plan).not_to_contain_text)("El primer cobro se hace ese día")
            tn.sin_desborde(page, f"planes {dias} {ancho}"); sn.foto(page, f"planes-{'durante' if dias > 0 else 'fin'}-{ancho}")
            sn.cerrar(ctx, page)
    sn.ok("planes: durante y después de la prueba")


def main():
    if "--capturas" in sys.argv:
        sn.CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1]); sn.CAPTURAS.mkdir(parents=True, exist_ok=True)
    todas = (aprobar, profe, novedades, pagos, planes)
    solo = [a for a in sys.argv[1:] if a in {f.__name__ for f in todas}]
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            for f in todas:
                if not solo or f.__name__ in solo:
                    f(b, base)
            b.close()
    finally:
        proc.terminate()
    print("Prueba gratis: todo bien")


if __name__ == "__main__":
    main()
