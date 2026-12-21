#!/usr/bin/env python3
"""Auditoría de acceso y clases en vivo (21-dic), criterio de cierre 2: una clase completa simulada.

Un tablero de prueba de 11 páginas (como «Siempre y cuando»), con el motor real (libro.js, vivo.js, abrir.js) y la
base emulada con las reglas reales (helpers/rtdb-servidor.mjs). Nada toca producción.
La clase dura 50 «minutos» comprimidos (cada minuto, ~1 s de espera más lo que tarde lo que se hace en él):
el profe recorre las 11 páginas, el estudiante (tablet 1024×768, sin cuenta) responde en todas y, a propósito:
  · min  9  el estudiante cambia de app: la pestaña se congela 6 s (Chromium) y el profe sigue de página;
  · min 14  el estudiante recarga justo después de escribir;
  · min 18  el estudiante gira la tablet a vertical, responde y vuelve a horizontal;
  · min 23  el profe pierde la conexión 6 s mientras el estudiante responde;
  · min 27  el estudiante pierde la conexión 15 s mientras el profe cambia de página y escribe;
  · min 32  el profe recarga;
  · min 36  la presencia del estudiante parpadea 1 s: el profe no debe ver «Sin estudiante»;
  · min 41  el profe cambia la lengua a inglés: el estudiante lee sus avisos en inglés;
  · min 46  el estudiante escribe un texto largo (C1: ~200 palabras);
  · min 50  repaso: cada página tiene en las dos pantallas exactamente lo que respondió el estudiante, los
            registros guardados lo tienen, la base no rechazó ninguna escritura, y se cierra la sala.
Al recargar, el estudiante nunca ve una página distinta de la del profe (vigía de sala_ensayo_navegador).
Sale con 0 si todo pasa; 77 si falta Playwright.
"""
from __future__ import annotations

import base64
import json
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

N = 11


def pagina(n: int) -> str:
    return (f'<section class="doble{" activa" if n == 1 else ""}" data-n="{n}"><div class="ej"><p class="t">Página {n}</p>'
            f'<button class="op" data-g="{n}" id="a{n}">uno</button><button class="op" data-g="{n}" data-ok id="b{n}">dos</button>'
            f'<input class="hueco" data-a="r{n}" id="h{n}" aria-label="hueco {n}"> <button class="comp" id="c{n}">Comprobar</button>'
            f'<textarea class="escribe" id="t{n}" aria-label="escribe {n}"></textarea><span class="contador"></span></div></section>')


sv.HTML = ("""<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Clase completa</title>
<link rel="stylesheet" href="assets/libro.css"></head><body>
<div id="barra"><b id="tablero-ok">Lingua's Academy · Clase</b><span id="cuenta">1 / 11</span>
<div class="der"><span id="vivo" hidden></span><button id="reini" type="button">Reiniciar página</button>
<div id="lenguas"><button data-l="es" class="on">ES</button><button data-l="en">EN</button><button data-l="pt">PT</button></div></div></div>
<main id="mesa"><button class="flecha" id="ant" aria-label="Anterior">‹</button>"""
           + "".join(pagina(n) for n in range(1, N + 1)) +
           """<button class="flecha" id="sig" aria-label="Siguiente">›</button></main>
<div id="velo"><div id="vent"><b id="vt"></b><span id="vs"></span></div></div>
<script>window.LIBRO = { gl: {} };</script>
<script src="vivo.js"></script>
<script src="assets/libro.js"></script>
</body></html>""").encode("utf-8")

LARGO = " ".join(f"idea{n}" for n in range(200))


def texto(n: int) -> str:
    return LARGO if n == N else f"respuesta de la página {n}"


def minuto(pg, m: int, reloj: dict):
    """Avanza el reloj de la clase hasta el minuto m (cada minuto, ~1 s)."""
    falta = m - reloj["min"]
    if falta > 0:
        pg.wait_for_timeout(1000 * falta)
        reloj["min"] = m


def ir(profe, est, n: int):
    for _ in range(40):
        actual = int(profe.locator("#cuenta").inner_text().split("/")[0])
        if actual == n:
            break
        profe.locator("#sig" if actual < n else "#ant").click()
    expect(se.cuenta(profe)).to_have_text(f"{n} / {N}")
    expect(se.cuenta(est)).to_have_text(f"{n} / {N}", timeout=30000)


def responder(est, n: int, escribir=True):
    est.locator(f"#b{n}").click()
    est.locator(f"#h{n}").fill(f"r{n}")
    est.locator(f"#c{n}").click()
    if escribir:
        t = texto(n)
        for k in (3, 2, 1):   # se escribe por partes, como una persona
            est.locator(f"#t{n}").fill(t[: len(t) // k])


def comprobar(pg, n: int, quien: str):
    try:
        se.clase(pg, f"#b{n}", "ok")
        expect(pg.locator(f"#h{n}")).to_have_value(f"r{n}")
        se.clase(pg, f"#h{n}", "ok")
        expect(pg.locator(f"#t{n}")).to_have_value(texto(n))
    except AssertionError as e:
        raise AssertionError(f"página {n}, pantalla del {quien}: {e}") from None


def main():
    proc, base = tn.servidor()
    errores: list[str] = []
    hechas: list[str] = []
    reloj = {"min": 0}
    t0 = time.time()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {
                "profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
                "claves": {sv.TABLERO: base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")}}})

            # min 0–2: el profe abre la sala; el estudiante entra por el enlace, sin cuenta, en tablet
            profe, sala = se.abrir_sala(browser, base, tn.PROFE, errores, "profe")
            est = se.entrar(browser, base, sala, errores, "est", 1024, 768)
            expect(profe.locator("#vivo")).to_have_text(re.compile("Estudiante en línea"))
            cdp = est.context.new_cdp_session(est)
            minuto(est, 2, reloj)
            hechas.append("min 0–2 el profe abre la sala y el estudiante entra sin cuenta (tablet)")

            for n in range(1, N + 1):
                ir(profe, est, n)
                if n == 3:
                    # min 9: el estudiante cambia de app; la pestaña queda congelada y el profe sigue
                    responder(est, n)
                    comprobar(profe, n, "profe")
                    cdp.send("Page.setWebLifecycleState", {"state": "frozen"})
                    profe.locator("#sig").click()
                    profe.locator("#ant").click()
                    profe.locator("#sig").click()
                    profe.wait_for_timeout(6000)
                    cdp.send("Page.setWebLifecycleState", {"state": "active"})
                    est.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
                    expect(se.cuenta(est)).to_have_text(f"4 / {N}")
                    profe.locator("#ant").click()
                    expect(se.cuenta(est)).to_have_text(f"3 / {N}")
                    hechas.append("min 9 cambio de app: pestaña congelada 6 s, vuelve a la página del profe")
                elif n == 4:
                    # min 14: recarga justo después de escribir
                    responder(est, n)
                    est.add_init_script(se.VIGIA)
                    est.reload()
                    expect(se.cuenta(est)).to_have_text(f"4 / {N}")
                    comprobar(profe, n, "profe")
                    comprobar(est, n, "estudiante")
                    vistas = est.evaluate("window.__vistas")
                    assert vistas == [3], f"al recargar el estudiante vio las páginas {[v + 1 for v in vistas]}"
                    hechas.append("min 14 recarga justo después de escribir: nada se pierde y entra directo en la página 4")
                elif n == 5:
                    # min 18: gira la tablet
                    est.set_viewport_size({"width": 768, "height": 1024})
                    responder(est, n)
                    est.set_viewport_size({"width": 1024, "height": 768})
                    hechas.append("min 18 giro a vertical y vuelta, respondiendo en medio")
                elif n == 6:
                    # min 23: el profe pierde la conexión mientras el estudiante responde
                    profe.evaluate("__fbRed(false)")
                    responder(est, n)
                    profe.wait_for_timeout(6000)
                    profe.evaluate("__fbRed(true)")
                    hechas.append("min 23 el profe sin conexión 6 s: lo respondido llega al volver")
                elif n == 7:
                    # min 27: el estudiante pierde la conexión 15 s; el profe va y vuelve y escribe en la página
                    responder(est, n, escribir=False)
                    expect(profe.locator(f"#h{n}")).to_have_value(f"r{n}")
                    est.evaluate("__fbRed(false)")
                    profe.locator("#sig").click()
                    profe.locator("#ant").click()
                    for k in range(22):
                        profe.locator(f"#h{n}").fill(f"r{n}" if k == 21 else f"borrador{k}")
                    est.locator(f"#t{n}").fill(texto(n))     # lo escribe sin red
                    profe.wait_for_timeout(13000)
                    est.evaluate("__fbRed(true)")
                    est.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
                    profe.locator(f"#c{n}").click()
                    hechas.append("min 27 el estudiante sin conexión 15 s: se pone al día sin perder lo que escribió")
                elif n == 8:
                    # min 32: el profe recarga
                    responder(est, n)
                    profe.reload()
                    expect(se.cuenta(profe)).to_have_text(f"8 / {N}")
                    hechas.append("min 32 el profe recarga y sigue la clase")
                elif n == 9:
                    # min 36: la presencia del estudiante parpadea 1 s
                    responder(est, n)
                    expect(profe.locator("#vivo")).to_have_text(re.compile("Estudiante en línea"))
                    est.evaluate("__fbRed(false)")
                    textos = set()
                    tm = time.time()
                    while time.time() - tm < 1.0:
                        textos.add(profe.locator("#vivo").inner_text())
                        profe.wait_for_timeout(100)
                    est.evaluate("__fbRed(true)")
                    for _ in range(25):
                        textos.add(profe.locator("#vivo").inner_text())
                        profe.wait_for_timeout(100)
                    assert not any("Sin estudiante" in t for t in textos), f"el aviso parpadeó: {textos}"
                    hechas.append("min 36 caída de 1 s: el profe no ve «Sin estudiante» (tolerancia)")
                elif n == 10:
                    # min 41: el profe pone el tablero en inglés
                    profe.locator("#lenguas [data-l='en']").click()
                    expect(est.locator("#vivo")).to_have_text(re.compile("Your teacher is online"))
                    responder(est, n)
                    profe.locator("#lenguas [data-l='es']").click()
                    expect(est.locator("#vivo")).to_have_text(re.compile("Tu profe está en línea"))
                    hechas.append("min 41 lengua en inglés: los avisos del estudiante cambian con el tablero")
                else:
                    responder(est, n)
                comprobar(profe, n, "profe")
                comprobar(est, n, "estudiante")
                minuto(est, round(2 + n * 46 / N), reloj)
            hechas.append("min 46 texto largo de ~200 palabras llega entero")

            # min 48–50: repaso de las 11 páginas en las dos pantallas y en los registros guardados
            for n in range(N, 0, -1):
                ir(profe, est, n)
                comprobar(profe, n, "profe")
                comprobar(est, n, "estudiante")
            d = tn.api(base, "arbol")["salas"][sala].get("d") or {}
            guardado = [a["p"] for k, v in d.items() if k.startswith("vivo") for a in (json.loads(v["j"]).get("acts") or [])]
            for n in range(1, N + 1):
                assert any(t.endswith("\u0001" + texto(n)) for t in guardado), f"el registro no guardó el texto de la página {n}"
            assert tn.api(base, "rechazos") == [], tn.api(base, "rechazos")
            hechas.append("min 48–50 repaso: las 11 páginas iguales en las dos pantallas y en los registros; 0 escrituras rechazadas")

            sv.desplegar(profe, ".sale")
            profe.locator("#vivoChip .sale").click()
            profe.locator("#vivoChip .si").click()
            expect(est.get_by_text(re.compile("cerr|terminado", re.I)).first).to_be_visible()
            hechas.append("min 50 el profe cierra la sala y el estudiante lo ve")
            assert not errores, errores
            browser.close()
    finally:
        proc.terminate()
        for h in hechas:
            print("[OK]", h)
    print(f"OK: clase_completa_navegador ({len(hechas)} momentos, {round(time.time() - t0)} s reales)")


if __name__ == "__main__":
    main()
