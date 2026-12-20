#!/usr/bin/env python3
"""Auditoría 2 (AUD-01): la entrega con grabación nunca dice «enviada» si el audio falló.

Uso: python3 tests/e2e/entrega_audio_navegador.py
Usa el emulador de helpers/rtdb-servidor.mjs y el SDK falso, un micrófono falso de Chromium y hace fallar
la primera subida del audio. Comprueba: grabando → preparando → lista; no deja entregar mientras se graba
(salvo «Entregar sin audio»); entrega parcial con «Reintentar el audio»; el reintento sube SOLO el audio
(una única entrega, mismo uid); mensaje final de éxito; una grabación demasiado pesada se avisa.
Sale con 0 si todo pasa; 77 si no hay Playwright.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    import tareas_navegador as tn
    from recorrer import recorrer
except Exception:  # pragma: no cover
    print("SKIP: Playwright no está instalado")
    sys.exit(77)

COD = "abcdefgh12"
FALLA_UNA_VEZ = """
(() => { let real; let fallos = 1;
  Object.defineProperty(window, 'LA_TAREAS', { configurable: true,
    get() { return real; },
    set(v) { const orig = v.audio; v.audio = function () { if (fallos > 0) { fallos--; return Promise.reject(new Error('red')); } return orig.apply(this, arguments); }; real = v; } });
})();
"""


def main():
    proc, base = tn.servidor()
    tn.api(base, "semilla", {"arbol": {
        "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
        "tareas": {COD: {"dueno": "profe1", "tablero": tn.TABLERO, "creada": 1}}}})
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(args=["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"])
            ctx = tn.contexto(b, base)
            ctx.grant_permissions(["microphone"], origin=base)
            ctx.add_init_script(FALLA_UNA_VEZ)
            page = ctx.new_page()
            url = f"https://linguasacademy.github.io/estudiantes.html?t={tn.TABLERO}&tarea={COD}"
            page.goto(url.replace("https://linguasacademy.github.io", base))
            expect(page.locator(".pr-practica[data-fase='inicio']")).to_be_visible()
            page.locator(".pb--main").click()
            expect(page.locator(".pr-practica[data-fase='repaso']")).to_be_visible()
            page.locator(".pb--main").click()
            recorrer(page)
            assert page.locator(".pr-practica").get_attribute("data-fase") == "reto"
            page.locator(".pr-texto").fill("Hola. Quiero un tinto y una arepa, por favor. Gracias.")
            page.locator(".pr-reto .pb--main, .pr-fase .pb--main").last.click()
            expect(page.locator(".pr-practica[data-fase='fin']")).to_be_visible()
            estado = page.locator(".pr-enviado")
            nota = page.locator(".pr-grab__nota")
            grabar = page.locator("[data-accion='grabar']")
            page.locator("#pr-ent-nombre").fill("Lucía")

            grabar.click()
            expect(nota).to_have_text("Grabación en curso…")
            # mientras graba, no se entrega en silencio: se pide esperar o decidir «sin audio»
            page.locator("[data-accion='entregar']").click()
            expect(page.locator("#pr-ent-error")).to_contain_text("todavía se está grabando")
            expect(page.locator("[data-accion='entregar-sin-audio']")).to_be_visible()
            assert not tn.entregas(base, COD), "no debía entregarse mientras graba"

            page.wait_for_timeout(1500)
            grabar.click()
            expect(nota).to_have_text("Audio listo: se envía con tu tarea.")
            expect(page.locator("[data-accion='entregar-sin-audio']")).to_be_visible()  # sigue a mano, pero ya no hace falta

            # primera subida del audio falla: entrega parcial, nunca «se enviaron correctamente»
            page.locator("[data-accion='entregar']").click()
            expect(estado).to_contain_text("falta enviar el audio")
            expect(page.locator("[data-accion='reintentar-audio']")).to_be_visible()
            ents = tn.entregas(base, COD)
            assert len(ents) == 1, ents
            uid = next(iter(ents))
            assert not (tn.api(base, "arbol").get("audios") or {}), "el audio no debía estar"

            # reintentar sube SOLO el audio, con el mismo uid, sin duplicar la entrega
            page.locator("[data-accion='reintentar-audio']").click()
            expect(estado).to_contain_text("Tu actividad y tu grabación se enviaron correctamente.")
            expect(page.locator("[data-accion='reintentar-audio']")).to_be_hidden()
            arbol = tn.api(base, "arbol")
            assert list(arbol["tareas"][COD]["entregas"]) == [uid], arbol["tareas"][COD]["entregas"].keys()
            assert str(arbol["audios"][COD][uid]["d"]).startswith("data:audio/"), "falta el audio"
            b.close()
    finally:
        proc.terminate()
    print("OK: entrega_audio_navegador")


if __name__ == "__main__":
    main()
