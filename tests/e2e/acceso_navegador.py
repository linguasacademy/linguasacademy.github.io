#!/usr/bin/env python3
"""Auditoría de acceso y clases en vivo (21-dic-2026), parte del perfil del estudiante.

Uso: python3 tests/e2e/acceso_navegador.py
Levanta helpers/rtdb-servidor.mjs (reglas de database.rules.json) y el SDK falso de Firebase.
- 4.4  Un error de lectura (no un permiso negado) muestra «No se pudo cargar» con «Volver a intentarlo»,
       nunca «Esta cuenta aún no está en ninguna clase». Al reintentar con red, aparece el perfil.
- 5.1  La clase de hoy con la sala abierta muestra arriba «Entrar a la clase» con el enlace de la sala.
- 5.3  Sin recargar: al cerrar la sala, «Entrar a la clase» desaparece; al asignar una tarea, aparece.
       Una sala vencida (más de 12 h) no se ofrece.
Sale con 0 si todo pasa; 77 si no hay Playwright o Chrome.
"""
from __future__ import annotations

import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

EST = {"uid": "est1", "isAnonymous": False, "provider": "google.com", "email": "vale@ejemplo.co", "displayName": "Valentina Ríos"}
SALA = "salaabc123"


def arbol_base(ahora, sala=None, tareas=None):
    a = {"admins": {}, "profes": {"profe1": {"nombre": "Ana Gómez", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
         "alumnos": {"profe1": {"est1": {"nombre": "Valentina Ríos", "unido": 1}}},
         "estudiantes": {"est1": {"nombre": "Valentina Ríos", "creado": 1, "profes": {"profe1": "Ana Gómez"}}},
         "clases": {"profe1": {"c000000001": {"inicio": ahora - 10 * 60000, "zona": "America/Bogota", "tablero": "a1-en-el-cafe",
                                              "estudiantes": {"est1": True}, "hecha": True, "sala": SALA}}},
         "clasesDe": {"est1": {"profe1": {"c000000001": True}}}}
    if sala is not None:
        a["salas"] = {SALA: sala}
    if tareas:
        a["tareas"], a["tareasDe"] = tareas, {"est1": {k: True for k in tareas}}
    return a


def main() -> int:
    proc, base = tn.servidor()
    errores = []
    try:
        with sync_playwright() as p:
            nav = p.chromium.launch()
            ahora = int(time.time() * 1000)

            # 4.4 · error de lectura ≠ cuenta sin vincular
            tn.api(base, "semilla", {"arbol": arbol_base(ahora)})
            ctx = tn.contexto(nav, base, EST)
            page = ctx.new_page(); page.on("pageerror", lambda e: errores.append(str(e)))
            corta = lambda r: r.abort() if '"ruta":"estudiantes/est1"' in (r.request.post_data or "") else r.continue_()
            page.route("**/__rtdb/leer", corta)
            page.goto(base + "/estudiantes.html?perfil=1")
            expect(page.get_by_role("heading", name="No se pudo cargar. Revisa tu conexión e inténtalo otra vez.")).to_be_visible(timeout=20000)
            expect(page.get_by_text("Esta cuenta aún no está en ninguna clase")).to_have_count(0)
            page.unroute("**/__rtdb/leer", corta)
            page.get_by_role("button", name="Volver a intentarlo").click()
            expect(page.locator("[data-perfil]")).to_be_visible(timeout=15000)
            ctx.close()

            # 5.1 · sala abierta → «Entrar a la clase» arriba, con el enlace de la sala
            tn.api(base, "semilla", {"arbol": arbol_base(ahora, {"dueno": "profe1", "creada": ahora - 5 * 60000})})
            ctx = tn.contexto(nav, base, EST)
            page = ctx.new_page(); page.on("pageerror", lambda e: errores.append(str(e)))
            page.goto(base + "/estudiantes.html?perfil=1")
            vivo = page.locator("[data-pf-envivo]")
            expect(vivo).to_be_visible(timeout=15000)
            enlace = vivo.locator("a[data-pf-entrar-sala]")
            assert enlace.get_attribute("href").endswith("a1-en-el-cafe.html?sala=" + SALA), enlace.get_attribute("href")
            primero = page.locator(".pf__bloque").first
            assert primero.get_attribute("data-pf-envivo") is not None, "el bloque de la clase en vivo va primero"

            # 5.3 · el profe cierra la sala: desaparece sin recargar
            page.evaluate("window.__sinRecargar = 1")
            tn.api(base, "semilla", {"arbol": arbol_base(ahora, {"dueno": "profe1", "creada": ahora - 5 * 60000, "cerrada": True})})
            expect(vivo).to_have_count(0, timeout=10000)
            assert page.evaluate("window.__sinRecargar") == 1, "no recargó la página"

            # 5.3 · el profe asigna una tarea: aparece sin recargar
            tareas = {"t000000009": {"dueno": "profe1", "tablero": "a1-en-el-cafe", "creada": ahora, "para": "est1"}}
            tn.api(base, "semilla", {"arbol": arbol_base(ahora, {"dueno": "profe1", "creada": ahora - 5 * 60000, "cerrada": True}, tareas)})
            expect(page.locator("[data-pf-tarea='t000000009']").first).to_be_visible(timeout=10000)
            assert page.evaluate("window.__sinRecargar") == 1
            ctx.close()

            # sala vencida (creada hace 13 h): no se ofrece
            tn.api(base, "semilla", {"arbol": arbol_base(ahora, {"dueno": "profe1", "creada": ahora - 13 * 3600000})})
            ctx = tn.contexto(nav, base, EST)
            page = ctx.new_page(); page.on("pageerror", lambda e: errores.append(str(e)))
            page.goto(base + "/estudiantes.html?perfil=1")
            expect(page.locator("[data-perfil]")).to_be_visible(timeout=15000)
            page.wait_for_timeout(500)
            expect(page.locator("[data-pf-envivo]")).to_have_count(0)
            expect(page.locator("a[href*='?sala=']")).to_have_count(0)
            ctx.close()

            assert not errores, errores
            nav.close()
    finally:
        proc.terminate()
    print("OK: acceso_navegador")
    return 0


if __name__ == "__main__":
    sys.exit(main())
