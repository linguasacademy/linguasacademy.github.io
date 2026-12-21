#!/usr/bin/env python3
"""Auditoría 2 (AUD-01): la entrega con grabación nunca dice «enviada» si el audio falló.

Uso: python3 tests/e2e/entrega_audio_navegador.py
Usa el emulador de helpers/rtdb-servidor.mjs y el SDK falso, un micrófono falso de Chromium y hace fallar
la primera subida del audio. Comprueba: grabando → preparando → lista; no deja entregar mientras se graba
(salvo «Entregar sin audio»); entrega parcial con «Reintentar el audio»; el reintento sube SOLO el audio
(una única entrega, mismo uid); mensaje final de éxito. Tercera auditoría (AUD3-04): con el audio pendiente,
salir avisa; al recargar, la tarea ofrece enviar la grabación guardada (sessionStorage) sin rehacer la práctica;
en otra pestaña pide grabarla otra vez; al llegar se borran la marca y la copia temporal.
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
COD_B = "bcdefghi23"   # §12.2: otra tarea del mismo estudiante, en la misma pestaña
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
        "tareas": {COD: {"dueno": "profe1", "tablero": tn.TABLERO, "creada": 1},
                   COD_B: {"dueno": "profe1", "tablero": tn.TABLERO, "creada": 2}}}})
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

            # Tercera auditoría (AUD3-04): con el audio sin enviar, salir de la página pide confirmación…
            dialogos = []
            page.on("dialog", lambda d: (dialogos.append(d.type), d.accept()))
            page.reload()
            assert "beforeunload" in dialogos, f"no avisó antes de salir con el audio pendiente: {dialogos}"
            # …y al volver a abrir la tarea, la grabación sigue ahí para enviarla sin rehacer la práctica
            expect(page.locator(".pr-practica[data-fase='inicio']")).to_be_visible()
            pend = page.locator("[data-audio-pendiente]")
            expect(pend).to_contain_text("falta enviar el audio")
            ls = page.evaluate("JSON.parse(localStorage.getItem('la-practica')).parciales")
            assert ls.get(COD, {}).get("uid") == uid and "d" not in ls[COD], f"parcial mal guardado: {ls}"
            # Auditoría integral 2 (§12.2): con el audio de la tarea A pendiente, hacer y entregar la tarea B en la
            # misma pestaña (con su propia grabación, que también queda pendiente) no toca la grabación de A.
            clave = lambda c: f"sessionStorage.getItem('la-practica:audio:{c}')"
            audio_a = page.evaluate(clave(COD))
            assert audio_a and '"uid":"%s"' % uid in audio_a, "la grabación pendiente de A debía estar guardada con su tarea y su entrega"
            page.goto(url.replace("https://linguasacademy.github.io", base).replace(COD, COD_B))
            expect(page.locator(".pr-practica[data-fase='inicio']")).to_be_visible()
            expect(page.locator("[data-audio-pendiente]")).to_have_count(0)   # B no muestra el pendiente de A
            page.locator(".pb--main").click()
            if page.locator(".pr-practica").get_attribute("data-fase") == "repaso": page.locator(".pb--main").click()
            recorrer(page)
            page.locator(".pr-texto").fill("Buenas. Un jugo de mora y un pan, por favor. Gracias.")
            page.locator(".pr-reto .pb--main, .pr-fase .pb--main").last.click()
            expect(page.locator(".pr-practica[data-fase='fin']")).to_be_visible()
            page.locator("[data-accion='grabar']").click(); page.wait_for_timeout(1200); page.locator("[data-accion='grabar']").click()
            expect(page.locator(".pr-grab__nota")).to_have_text("Audio listo: se envía con tu tarea.")
            page.locator("[data-accion='entregar']").click()                # la 1.ª subida del audio de B falla
            expect(page.locator(".pr-enviado")).to_contain_text("falta enviar el audio")
            uid_b = next(iter(tn.entregas(base, COD_B)))
            audio_b = page.evaluate(clave(COD_B))
            assert audio_b and '"uid":"%s"' % uid_b in audio_b, "la grabación de B debía guardarse aparte"
            assert page.evaluate(clave(COD)) == audio_a, "entregar la tarea B cambió o borró la grabación pendiente de A"
            page.goto(url.replace("https://linguasacademy.github.io", base))   # de vuelta en A: su grabación sigue ahí
            pend = page.locator("[data-audio-pendiente]")
            expect(pend).to_contain_text("falta enviar el audio")
            pend.locator("[data-accion='reintentar-audio']").click()        # tras recargar, la 1.ª subida vuelve a fallar
            expect(pend.locator(".pr-enviado")).to_contain_text("falta enviar el audio")
            pend.locator("[data-accion='reintentar-audio']").click()        # la 2.ª llega
            expect(pend.locator(".pr-enviado")).to_contain_text("Tu actividad y tu grabación se enviaron correctamente.")
            expect(pend.locator("[data-accion='reintentar-audio']")).to_be_hidden()
            arbol = tn.api(base, "arbol")
            assert list(arbol["tareas"][COD]["entregas"]) == [uid], arbol["tareas"][COD]["entregas"].keys()
            assert str(arbol["audios"][COD][uid]["d"]).startswith("data:audio/"), "falta el audio"
            assert list(page.evaluate("JSON.parse(localStorage.getItem('la-practica')).parciales")) == [COD_B], "solo B sigue pendiente"
            assert page.evaluate(clave(COD)) is None, "la copia temporal del audio confirmado debía borrarse"
            assert page.evaluate(clave(COD_B)) == audio_b, "confirmar el audio de A borró la grabación pendiente de B"
            n = len(dialogos); page.reload(); assert len(dialogos) == n, "ya no hay nada pendiente: no debía avisar"
            expect(page.locator("[data-audio-pendiente]")).to_have_count(0)

            # otra pestaña (la copia temporal no existe ahí, p. ej. tras cerrar el navegador): se pide grabar de nuevo
            tn.api(base, "semilla", {"arbol": {**{k: v for k, v in arbol.items() if k != "audios"}}})
            page.evaluate(f"(() => {{ const s = JSON.parse(localStorage.getItem('la-practica')); s.parciales = {{ '{COD}': {{ uid: '{uid}', f: Date.now() }} }}; localStorage.setItem('la-practica', JSON.stringify(s)); }})()")
            otra = ctx.new_page()
            otra.on("dialog", lambda d: d.accept())
            otra.goto(url.replace("https://linguasacademy.github.io", base))
            pend = otra.locator("[data-audio-pendiente]")
            expect(pend).to_contain_text("tu grabación no llegó")
            pend.locator("[data-accion='reintentar-audio']").click()        # sin grabación: lo vuelve a pedir
            expect(pend.locator(".pr-enviado")).to_contain_text("Grábala otra vez")
            pend.locator("[data-accion='grabar']").click(); otra.wait_for_timeout(1200); pend.locator("[data-accion='grabar']").click()
            expect(pend.locator(".pr-grab__nota")).to_have_text("Audio listo: se envía con tu tarea.")
            pend.locator("[data-accion='reintentar-audio']").click()        # 1.ª subida de esta pestaña: falla
            expect(pend.locator(".pr-enviado")).to_contain_text("falta enviar el audio")
            pend.locator("[data-accion='reintentar-audio']").click()
            expect(pend.locator(".pr-enviado")).to_contain_text("se enviaron correctamente")
            assert str(tn.api(base, "arbol")["audios"][COD][uid]["d"]).startswith("data:audio/")
            b.close()
    finally:
        proc.terminate()
    print("OK: entrega_audio_navegador")


if __name__ == "__main__":
    main()
