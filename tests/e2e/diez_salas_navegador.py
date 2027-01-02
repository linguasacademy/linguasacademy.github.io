#!/usr/bin/env python3
"""Diez profes con diez salas a la vez (auditoría integral del 1-ene-2027, equipo 8), en el entorno de ensayo.

Todos usan el mismo tablero, con el motor real (libro.js, vivo.js, abrir.js) y la base emulada con las reglas reales.
En cada sala hay un profe distinto y sus estudiantes, sin cuenta (el segundo, en tamaño de tablet). A la vez:
  1. cada profe pasa a una página distinta y cada estudiante escribe algo propio → nada aparece en otra sala;
  2. en las salas pares el estudiante se queda sin conexión y sigue escribiendo; en las impares recarga → nada se pierde;
  3. un profe cambia de tablero → la sala anterior conserva lo suyo y el tablero nuevo abre su propia sala, vacía;
  4. se cierran las salas pares → las impares siguen;
  5. la base no rechaza ninguna escritura y ninguna página da error.
No mide Firebase: el límite de conexiones del plan y la red real solo se ven con aparatos reales.
Uso: python3 tests/e2e/diez_salas_navegador.py [salas] [estudiantes por sala]      (por defecto, 10 y 2; al publicar, 4 y 2 para no
alargar la publicación: un solo equipo mueve todas las pantallas y con diez tarda unos cuatro minutos)
"""
from __future__ import annotations

import base64
import os
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
    import sala_vivo_navegador as sv
    import sala_ensayo_navegador as se
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

expect.set_options(timeout=20000)
OTRO = "a2-en-el-medico"
NUM = [int(a) for a in sys.argv[1:] if a.isdigit()]
SALAS, EST = (NUM + [4 if os.environ.get("CI") else 10, 2][len(NUM):])[:2]


def main():
    proc, base = tn.servidor()
    errores: list[str] = []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            clave = base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")
            quien = [{"uid": f"profe{i}", "isAnonymous": False, "provider": "password", "email": f"p{i}@ejemplo.co", "displayName": f"Profe {i}"} for i in range(SALAS)]
            tn.api(base, "semilla", {"arbol": {"profes": {u["uid"]: {"nombre": u["displayName"], "correo": u["email"], "estado": "aprobado"} for u in quien},
                                               "claves": {sv.TABLERO: clave, OTRO: clave}}})
            t0 = time.time()
            salas = []
            for i, u in enumerate(quien):
                profe, sala = se.abrir_sala(b, base, u, errores, f"profe{i}")
                salas.append((profe, sala, [se.entrar(b, base, sala, errores, f"est{i}.{k}", *((1366, 800) if k % 2 == 0 else (1024, 768))) for k in range(EST)]))
            assert len({s for _, s, _ in salas}) == SALAS, "dos salas con el mismo código"
            print(f"[OK] {SALAS} salas abiertas a la vez, {EST} estudiantes en cada una ({time.time() - t0:.0f} s)", flush=True)

            # 1. todos se mueven y escriben a la vez (cada acción se manda sin esperar a que la anterior llegue)
            for i, (profe, _, _) in enumerate(salas):
                for _ in range(1 + i % 2):
                    profe.locator("#sig").click()
            for i, (profe, _, ests) in enumerate(salas):
                for pg in (profe, *ests):
                    expect(se.cuenta(pg)).to_have_text(f"{2 + i % 2} / 3")
                if i % 2:
                    profe.locator("#ant").click()
            for _, _, ests in salas:
                for e in ests:
                    expect(se.cuenta(e)).to_have_text("2 / 3")
            time.sleep(0.6)
            for vuelta in range(3):
                for i, (profe, _, ests) in enumerate(salas):
                    for k, e in enumerate(ests):
                        e.locator("#ta").press_sequentially(f"<s{i}e{k}v{vuelta}>")
                    profe.locator("#ta").press_sequentially(f"<s{i}P{vuelta}>")

            def todo(i):
                return [f"<s{i}e{k}v{v}>" for k in range(EST) for v in range(3)] + [f"<s{i}P{v}>" for v in range(3)]

            def revisa(i, extra=()):
                profe, _, ests = salas[i]
                letras = sorted("".join(todo(i)) + "".join(extra))
                for _ in range(400):   # un solo equipo mueve todas las pantallas
                    vs = {pg.locator("#ta").input_value() for pg in (profe, *ests)}
                    if len(vs) == 1 and sorted(next(iter(vs))) == letras:
                        return next(iter(vs))
                    time.sleep(0.1)
                raise AssertionError((i, vs))
            t1 = time.time()
            for i in range(SALAS):
                revisa(i)
            print(f"[OK] 1 cada sala tiene solo lo suyo, completo y en todas sus pantallas (al día en {time.time() - t1:.0f} s)", flush=True)

            # 2. cortes y recargas mientras las demás siguen
            for i, (profe, _, ests) in enumerate(salas):
                if i % 2 == 0:
                    ests[0].evaluate("__fbRed(false)")
                    ests[0].locator("#ta").press_sequentially("sin")
                else:
                    ests[0].locator("#ta").press_sequentially("rec")
                    ests[0].reload()
                profe.locator("#ta").press_sequentially("P")
            for i, (_, _, ests) in enumerate(salas):
                if i % 2 == 0:
                    ests[0].evaluate("__fbRed(true)")
            for i in range(SALAS):
                revisa(i, ("sin" if i % 2 == 0 else "rec", "P"))
            print("[OK] 2 con cortes y recargas en todas, nada se pierde ni se mezcla", flush=True)

            # 3. el profe cambia de tablero
            profe, sala, ests = salas[-1]
            antes = profe.locator("#ta").input_value()
            time.sleep(0.6)
            profe.goto(f"{base}/{OTRO}.html")
            expect(profe.locator("#tablero-ok")).to_be_visible()
            sv.desplegar(profe, ".abre")
            profe.locator("#vivoChip .abre").click()
            profe.wait_for_url(re.compile(r"\?sala=[0-9a-z]+"))
            nueva = re.search(r"sala=([0-9A-Za-z]+)", profe.url).group(1)
            assert nueva != sala
            expect(ests[0].locator("#ta")).to_have_value(antes)
            ctx = sv.contexto(b, base)
            e = ctx.new_page()
            e.goto(f"{base}/{OTRO}.html?sala={nueva}")
            expect(se.cuenta(e)).to_have_text("1 / 3")
            expect(e.locator("#ta")).to_have_value("")
            e.locator("#o2").click()
            se.clase(profe, "#o2", "ok")
            ctx.close()
            profe.goto(f"{base}/{sv.TABLERO}.html?sala={sala}")          # vuelve a la primera: todo sigue ahí
            expect(se.cuenta(profe)).to_have_text("2 / 3")
            expect(profe.locator("#ta")).to_have_value(antes)
            print("[OK] 3 al cambiar de tablero, cada sala conserva lo suyo", flush=True)

            assert tn.api(base, "rechazos") == [], tn.api(base, "rechazos")

            # 4. se cierran (después, las reglas niegan la lectura de esas salas a todos, como debe ser) las pares; las impares siguen
            for i, (profe, _, _) in enumerate(salas):
                if i % 2 == 0:
                    sv.desplegar(profe, ".sale")
                    profe.locator("#vivoChip .sale").click()
                    profe.locator("#vivoChip .si").click()
            for i, (profe, _, ests) in enumerate(salas):
                if i % 2 == 0:
                    for e in ests:
                        expect(e.locator("#vivoFin")).to_be_visible()
                else:
                    profe.locator("#sig").click()
                    for e in ests:
                        expect(se.cuenta(e)).to_have_text("3 / 3")
            print("[OK] 4 cerrar unas salas no toca las demás", flush=True)

            # con muchas pantallas en un solo equipo se corta alguna petición al servidor de pruebas (/__rtdb/); con Firebase
            # real no existe esa petición. Cualquier otra dirección cortada, o cualquier otro error, cuenta.
            cortadas = {u for _, u in se.CORTES}
            if all("/__rtdb/" in u for u in cortadas):
                errores = [e for e in errores if not e.endswith(": Failed to fetch")]
            assert not errores, (errores, sorted(cortadas))
            b.close()
        print(f"OK: diez_salas_navegador ({SALAS} salas, {SALAS * (EST + 1)} pantallas, {time.time() - t0:.0f} s)")
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
