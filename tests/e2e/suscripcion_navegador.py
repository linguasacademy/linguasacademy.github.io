#!/usr/bin/env python3
"""Suscripción mensual y anual (Arley, 1-ene-2027), con el servicio de cobro simulado: aquí no se toca PayPal.

Uso: python3 tests/e2e/suscripcion_navegador.py [--capturas DIR]
  apagada()   sin servicio configurado, ni planes ni precios: la página de siempre
  cuenta()    visitante → su cuenta → vuelve con el plan elegido, sin esperar la aprobación
  pagar()     elegir, ir a PayPal, volver, confirmar (también si PayPal tarda o si no pagó), cancelar
  estados()   cobro fallido, vencida (página y tablero), cortesía, rechazado, error del servicio, «Mi cuenta»
  tamanos()   sin desborde a 1366, 820, 390 y 320 en ES/EN/PT
"""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado"); sys.exit(77)

CAPTURAS: Path | None = None
ANA = {"uid": "ana", "isAnonymous": False, "provider": "google.com", "email": "ana@ejemplo.co", "displayName": "Ana Gómez"}
DIA = 86400000
CFG = {"servicio": "https://pagos.prueba", "planes": {"mensual": 10, "anual": 96}, "precio": {}, "contacto": "mailto:x@ejemplo.co"}


def ahora():
    return int(time.time() * 1000)


def sembrar(base, estado=None, sus=None):
    arbol = {"claves": {"a2-en-el-medico": "k" * 43}}
    if estado:
        arbol["profes"] = {"ana": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": estado, "idiomas": {"es": True}, "idioma": "es", "creado": 1764000000000}}
    if sus:
        arbol["suscripciones"] = {"ana": sus}
    tn.api(base, "semilla", {"arbol": arbol})


def registro(plan="mensual", estado="activa", dias=30, gracia=6):
    return {"sub": "I-1", "plan": plan, "estado": estado, "pagadoHasta": ahora() + dias * DIA, "hasta": ahora() + (dias + (0 if estado == "cancelada" else gracia)) * DIA}


def abrir(b, base, quien=ANA, url="/suscripcion.html", servicio=None, ancho=1366, lengua="es", cfg=CFG):
    ctx = tn.contexto(b, base, quien, ancho=ancho, alto=860, movil=ancho < 700)
    ctx.add_init_script(f"localStorage.setItem('la-lang', '{lengua}')" + (f";window.LA_SUSCRIPCION = {json.dumps(cfg)}" if cfg else ""))
    page = ctx.new_page()
    page.errores, page.pedidos = [], []
    page.on("pageerror", lambda e: page.errores.append(str(e)))

    def pagos(route):
        r = route.request
        if r.method == "OPTIONS":
            return route.fulfill(status=204, headers={"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*"})
        ruta = r.url.split("pagos.prueba")[1]
        page.pedidos.append((ruta, r.post_data_json, r.headers.get("authorization")))
        estado, cuerpo = servicio(ruta, r.post_data_json)
        route.fulfill(status=estado, json=cuerpo, headers={"Access-Control-Allow-Origin": "*"})
    ctx.route("https://pagos.prueba/**", pagos)
    ctx.route("https://paypal.prueba/**", lambda r: r.fulfill(status=200, content_type="text/html", body="<h1>PayPal simulado</h1>"))
    page.goto(base + url)
    return ctx, page


def cerrar(ctx, page):
    assert not page.errores, page.errores
    ctx.close()


def foto(page, nombre):
    if CAPTURAS:
        page.wait_for_timeout(300)
        page.screenshot(path=str(CAPTURAS / f"{nombre}.png"), full_page="tableros" not in nombre)


def ok(t):
    print("ok ·", t, flush=True)


def apagada(b, base):
    sembrar(base)
    ctx, page = abrir(b, base, None, cfg=None)
    page.wait_for_function("window.LA_SUSCRIPCION")
    assert page.evaluate("LA_SUSCRIPCION.servicio") == "", "el servicio solo se enciende con permiso de Arley"
    expect(page.locator("[data-plan] .pasos li")).to_have_count(2)
    expect(page.locator(".sus-op")).to_have_count(0)
    assert "USD" not in page.locator("main").inner_text()
    cerrar(ctx, page); ok("apagada: la página de siempre, sin precios")


def cuenta(b, base):
    sembrar(base)
    ctx, page = abrir(b, base, None)
    plan = page.locator("[data-plan]")
    expect(plan.locator(".sus-op")).to_have_count(2)
    expect(plan).to_contain_text("10 USD al mes"); expect(plan).to_contain_text("96 USD al año"); expect(plan).to_contain_text("Equivale a 8 USD al mes")
    foto(page, "visitante")
    plan.get_by_role("radio", name="Anual").check()
    expect(plan.locator("[data-renueva]")).to_contain_text("cada año")
    plan.locator("[data-crear]").click()
    page.wait_for_url("**/entrar.html?volver=suscripcion.html%3Fplan%3Danual**#crear")
    cerrar(ctx, page)
    # con la sesión de Google abierta: confirma su ficha y vuelve con el plan elegido
    ctx, page = abrir(b, base, ANA, "/entrar.html?volver=suscripcion.html%3Fplan%3Danual")
    page.locator('#f-confirmar input[name="idiomas"][value="es"]').check()
    page.locator('#f-confirmar button[type="submit"]').click()
    page.wait_for_url("**/suscripcion.html?plan=anual*")
    expect(page.get_by_role("radio", name="Anual")).to_be_checked()
    expect(page.get_by_role("button", name="Suscribirme con PayPal")).to_be_enabled()
    cerrar(ctx, page)
    # si entra por su lado, la pantalla «en revisión» también le deja suscribirse
    ctx, page = abrir(b, base, ANA, "/entrar.html?rol=profe")
    expect(page.locator("[data-estado-pagar]")).to_be_visible(); foto(page, "en-revision")
    cerrar(ctx, page)
    ctx, page = abrir(b, base, ANA, "/entrar.html?rol=profe", cfg=None)
    expect(page.locator("[data-estado-probar]")).to_be_visible(); expect(page.locator("[data-estado-pagar]")).to_be_hidden()
    cerrar(ctx, page); ok("cuenta: crea su ficha y vuelve con el plan elegido")


def pagar(b, base):
    sembrar(base, "pendiente")
    s = registro("anual", dias=365)
    vueltas = []

    def servicio(ruta, cuerpo):
        if ruta == "/crear":
            return 200, {"ir": "https://paypal.prueba/aprobar"}
        if ruta == "/sincronizar":
            vueltas.append(cuerpo)
            if len(vueltas) < 2:
                return 200, {}            # PayPal aún no muestra el cobro
            sembrar(base, "aprobado", s); return 200, s
        c = dict(s, estado="cancelada", hasta=s["pagadoHasta"]); sembrar(base, "aprobado", c); return 200, c

    ctx, page = abrir(b, base, servicio=servicio)
    page.get_by_role("radio", name="Anual").check()
    page.get_by_role("button", name="Suscribirme con PayPal").click()
    page.wait_for_url("https://paypal.prueba/**")
    assert page.pedidos == [("/crear", {"plan": "anual"}, "Bearer ana")], page.pedidos
    page.goto(base + "/suscripcion.html?pago=no")
    expect(page.locator(".sus-aviso")).to_contain_text("No se hizo ningún cobro")
    page.goto(base + "/suscripcion.html?pago=listo&subscription_id=I-1")
    expect(page.locator("[data-plan]")).to_contain_text("Confirmando tu pago"); foto(page, "confirmando")
    expect(page.locator(".sus-aviso")).to_contain_text("Tu suscripción está activa", timeout=15000)
    assert vueltas[0] == {"sub": "I-1"} and "pago=" not in page.url
    expect(page.locator("[data-plan]")).to_contain_text("Plan anual"); foto(page, "activa")
    page.get_by_role("button", name="Cancelar la suscripción").click()
    expect(page.locator("#sus-conf-t")).to_be_focused(); foto(page, "cancelar")
    page.get_by_role("button", name="Conservarla").click()
    assert not [p for p in page.pedidos if p[0] == "/cancelar"]
    page.get_by_role("button", name="Cancelar la suscripción").click()
    page.get_by_role("button", name="Sí, cancelar").click()
    expect(page.locator(".plan__sin").first).to_have_text("Tu suscripción está cancelada"); foto(page, "cancelada")
    cerrar(ctx, page)
    # PayPal no confirma a tiempo: no se promete acceso ni se ofrece pagar otra vez
    sembrar(base, "pendiente")
    ctx, page = abrir(b, base, url="/entrar.html?rol=profe", servicio=lambda r, c: (200, {}))
    page.add_init_script("const st = setTimeout; window.setTimeout = (f, n, ...a) => st(f, n === 4000 ? 20 : n, ...a)")
    page.goto(base + "/suscripcion.html?pago=listo&subscription_id=I-1")
    expect(page.get_by_role("button", name="Revisar de nuevo")).to_be_visible(timeout=10000)
    expect(page.get_by_role("button", name="Suscribirme con PayPal")).to_have_count(0); foto(page, "tarda")
    cerrar(ctx, page); ok("pagar: PayPal, confirmación, demora y cancelación")


def estados(b, base):
    plan = "[data-plan]"
    sembrar(base, "aprobado", registro(estado="suspendida", dias=-2))
    ctx, page = abrir(b, base, servicio=lambda r, c: (502, {"error": "paypal"}))
    expect(page.locator(plan)).to_contain_text("No pudimos renovar tu plan"); foto(page, "cobro-fallido")
    page.get_by_role("button", name="Suscribirme con PayPal").click()
    expect(page.locator(".sus-aviso--mal")).to_contain_text("No pudimos comunicarnos con PayPal"); expect(page.get_by_role("button", name="Suscribirme con PayPal")).to_be_enabled()
    cerrar(ctx, page)
    sembrar(base, "aprobado", registro(dias=-20))
    ctx, page = abrir(b, base)
    expect(page.locator(plan)).to_contain_text("Tu suscripción terminó el"); foto(page, "vencida")
    page.goto(base + "/a2-en-el-medico.html")
    expect(page.locator("body")).to_contain_text("Tu suscripción terminó. Tus estudiantes y sus tareas siguen guardados."); foto(page, "tablero-vencida")
    cerrar(ctx, page)
    sembrar(base, "aprobado")
    ctx, page = abrir(b, base)
    expect(page.locator("[data-activa]")).to_be_visible(); expect(page.locator(plan)).to_be_hidden()
    page.goto(base + "/panel.html#cuenta")
    expect(page.locator('[data-cta="suscripcion"] a')).to_be_visible(); foto(page, "mi-cuenta")
    cerrar(ctx, page)
    sembrar(base, "rechazado")
    ctx, page = abrir(b, base)
    expect(page.locator(plan)).to_contain_text("Esta cuenta no tiene acceso"); expect(page.locator(".sus-op")).to_have_count(0)
    cerrar(ctx, page); ok("estados: fallido, vencida, cortesía y rechazado")


def tamanos(b, base):
    for nombre, sus in (("elegir", None), ("cancelada", registro("anual", "cancelada", 100)), ("fallido", registro(estado="suspendida", dias=-2))):
        sembrar(base, "aprobado" if sus else "pendiente", sus)
        for lengua in ("es", "en", "pt"):
            for ancho in (1366, 820, 390, 320):
                ctx, page = abrir(b, base, ancho=ancho, lengua=lengua)
                expect(page.locator(".sus-op")).to_have_count(2)
                tn.sin_desborde(page, f"{nombre} {lengua} {ancho}")
                assert "{" not in page.locator("[data-plan]").inner_text() and "sus." not in page.locator("[data-plan]").inner_text()
                if (lengua, ancho) in (("es", 390), ("pt", 390), ("en", 1366), ("es", 820)):
                    foto(page, f"{nombre}-{lengua}-{ancho}")
                cerrar(ctx, page)
    ok("tamaños: sin desborde en ES/EN/PT")


def main():
    global CAPTURAS
    if "--capturas" in sys.argv:
        CAPTURAS = Path(sys.argv[sys.argv.index("--capturas") + 1]); CAPTURAS.mkdir(parents=True, exist_ok=True)
    todas = (apagada, cuenta, pagar, estados, tamanos)
    solo = [a for a in sys.argv[1:] if a in {f.__name__ for f in todas}]
    proc, base = tn.servidor()
    try:
        with sync_playwright() as p:
            try:
                b = p.chromium.launch()
            except Exception as e:  # pragma: no cover
                print("SKIP: no se pudo abrir Chrome:", e); sys.exit(77)
            for f in todas:
                if not solo or f.__name__ in solo:
                    f(b, base)
            b.close()
    finally:
        proc.terminate()
    print("Suscripción: todo bien")


if __name__ == "__main__":
    main()
