#!/usr/bin/env python3
"""Quinta auditoría (AUD5-14): diez estudiantes en la misma sala, con el vivo.js real y la base emulada con las reglas.

Qué es compartido y qué es de cada uno (vivo.js + libro.js):
  - compartido: el tablero de la clase (salas/<s>/d: sección, lengua y lo que el profe aplica). Lo escribe solo el profe;
  - de cada uno: la presencia y la cola de acciones de cada estudiante (salas/<s>/pres/<uid>) y sus avisos
    (salas/<s>/ev/<uid>). Ningún estudiante puede escribir en la entrada de otro.
Se comprueba con un tablero de prueba (como sala_vivo_navegador.py) que publica en su presencia lo escrito y la opción:
  1. cinco escriben a la vez textos distintos (con ñ ç ã ¿) y el profe ve los cinco, sin que uno pise a otro;
  2. tres eligen opciones distintas y el profe ve cada una con su dueño;
  3. dos entran tarde y ven la sección actual del profe;
  4. uno pierde la conexión: los demás siguen; al volver, lo que escribió sin red llega;
  5. otro recarga cinco veces seguidas: la sala no duplica presencias (11 = profe + 10);
  6. el profe cambia de sección y los diez lo ven; 7. el profe cierra la sala y los diez lo ven.
Sale con 0 si todo pasa; 77 si falta Playwright.
"""
from __future__ import annotations

import base64
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    from playwright.sync_api import sync_playwright, expect
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    import tareas_navegador as tn
    import sala_vivo_navegador as sv
except Exception:  # pragma: no cover
    print("SKIP: Playwright o cryptography no están instalados")
    sys.exit(77)

sv.HTML = """<!doctype html><html lang="es"><head><meta charset="utf-8"></head><body><main id="escena">
<h1 id="tablero-ok">En el café</h1><p>Sección <b id="sec">1</b> · del profe: <b id="psec"></b></p>
<button id="sig" type="button">Siguiente</button>
<input id="campo" autocomplete="off"> <button class="op" data-op="a">A</button><button class="op" data-op="b">B</button><button class="op" data-op="c">C</button>
<ul id="otros"></ul></main>
<script src="vivo.js"></script>
<script>
(async () => {
  const room = await window.claude.use('room');
  if (!room) return;
  const campo = document.getElementById('campo');
  let sec = +(sessionStorage.getItem('sec') || 1), op = sessionStorage.getItem('op') || '';
  document.getElementById('sec').textContent = sec;
  const pub = () => room.presence({ sec, txt: campo.value, op });
  document.getElementById('sig').onclick = () => { sec++; sessionStorage.setItem('sec', sec); document.getElementById('sec').textContent = sec; pub(); };
  document.querySelectorAll('.op').forEach(b => b.onclick = () => { op = b.dataset.op; sessionStorage.setItem('op', op); pub(); });
  campo.addEventListener('input', () => { sessionStorage.setItem('txt', campo.value); pub(); });
  if (sessionStorage.getItem('txt')) campo.value = sessionStorage.getItem('txt');
  room.onPeers(ch => {
    const ul = document.getElementById('otros'); ul.innerHTML = '';
    ch.peers.forEach(p => { if (p.isMe) return; const pr = p.presence || {};
      if (p.peer === 'P') document.getElementById('psec').textContent = pr.sec || '';
      const li = document.createElement('li'); li.dataset.peer = p.peer; li.dataset.txt = pr.txt || ''; li.dataset.op = pr.op || ''; li.textContent = p.peer + ': ' + (pr.txt || '') + ' ' + (pr.op || ''); ul.appendChild(li); });
    document.body.dataset.n = ch.peers.length;
  });
  pub();
})();
</script></body></html>""".encode("utf-8")


def main():
    proc, base = tn.servidor()
    errores = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {"profe1": {"nombre": "Ana Profe", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
                                               "claves": {sv.TABLERO: base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")}}})
            cp = sv.contexto(browser, base, tn.PROFE)
            profe = cp.new_page()
            profe.on("pageerror", lambda e: errores.append("profe: " + str(e)))
            profe.goto(f"{base}/{sv.TABLERO}.html")
            expect(profe.locator("#tablero-ok")).to_be_visible()
            sv.desplegar(profe, ".abre")
            profe.locator("#vivoChip .abre").click()
            profe.wait_for_url(re.compile(r"\?sala=[0-9a-z]+"))
            sala = re.search(r"sala=([0-9A-Za-z]+)", profe.url).group(1)
            enlace = f"{base}/{sv.TABLERO}.html?sala={sala}"
            est = []
            for i in range(8):   # dos más entran tarde (paso 3)
                c = sv.contexto(browser, base)
                pg = c.new_page()
                pg.on("pageerror", lambda e, i=i: errores.append(f"est{i}: {e}"))
                pg.goto(enlace)
                expect(pg.locator("#tablero-ok")).to_be_visible()
                est.append(pg)
            expect(profe.locator("body")).to_have_attribute("data-n", "9")
            # 1. cinco escriben a la vez
            textos = [f"Estudiante {i}: mañana ç ã ¿sí?" for i in range(5)]
            for i in range(5):
                est[i].locator("#campo").fill(textos[i])
            profe.wait_for_function("t => t.every(x => [...document.querySelectorAll('#otros li')].some(li => li.dataset.txt === x))", arg=textos, timeout=15000)
            # 2. tres eligen opciones distintas
            for i, o in zip((5, 6, 7), "abc"):
                est[i].locator(f".op[data-op='{o}']").click()
            profe.wait_for_function("() => ['a','b','c'].every(o => [...document.querySelectorAll('#otros li')].filter(li => li.dataset.op === o).length === 1)", timeout=15000)
            ops = profe.evaluate("() => Object.fromEntries([...document.querySelectorAll('#otros li')].filter(li => li.dataset.op).map(li => [li.dataset.peer, li.dataset.op]))")
            assert len(set(ops)) == 3, ops
            # 6 (antes de los tardíos). el profe cambia de sección
            profe.locator("#sig").click(); profe.locator("#sig").click()
            for pg in est:
                expect(pg.locator("#psec")).to_have_text("3")
            # 3. dos entran tarde y ven la sección del profe
            for i in (8, 9):
                c = sv.contexto(browser, base)
                pg = c.new_page()
                pg.on("pageerror", lambda e, i=i: errores.append(f"est{i}: {e}"))
                pg.goto(enlace)
                expect(pg.locator("#psec")).to_have_text("3")
                est.append(pg)
            expect(profe.locator("body")).to_have_attribute("data-n", "11")
            # 4. uno pierde la conexión; los demás siguen; al volver, lo escrito llega
            est[0].evaluate("__fbRed(false)")
            est[0].locator("#campo").fill("escrito sin red ñ")
            est[1].locator("#campo").fill("sigo conectado")
            profe.wait_for_function("() => [...document.querySelectorAll('#otros li')].some(li => li.dataset.txt === 'sigo conectado')", timeout=15000)
            est[0].evaluate("__fbRed(true)")
            profe.wait_for_function("() => [...document.querySelectorAll('#otros li')].some(li => li.dataset.txt === 'escrito sin red ñ')", timeout=15000)
            # 5. otro recarga cinco veces seguidas
            for _ in range(5):
                est[2].reload()
            expect(est[2].locator("#psec")).to_have_text("3")
            for _ in range(50):
                pres = (tn.api(base, "arbol")["salas"][sala] or {}).get("pres") or {}
                if len(pres) == 11:
                    break
                time.sleep(0.2)
            assert len(pres) == 11, f"presencias en la sala: {len(pres)} (se esperaban 11)"
            # ningún texto de los cinco se perdió ni quedó pisado por otro
            vistos = profe.evaluate("() => [...document.querySelectorAll('#otros li')].map(li => li.dataset.txt)")
            for t in textos[2:5]:
                assert t in vistos, (t, vistos)
            assert tn.api(base, "rechazos") == [], tn.api(base, "rechazos")
            # 7. el profe cierra la sala y los diez lo ven
            sv.desplegar(profe, ".sale")
            profe.locator("#vivoChip .sale").click()
            profe.locator("#vivoChip .si").click()
            for pg in est:
                expect(pg.get_by_text(re.compile("cerr", re.I)).first).to_be_visible()
            assert not errores, errores
            print("cuenta", tn.api(base, "cuenta"))
            browser.close()
    finally:
        proc.terminate()
    print("OK: diez estudiantes en una sala sin pisarse (AUD5-14)")


if __name__ == "__main__":
    main()
