#!/usr/bin/env python3
"""AUD5-12 (quinta auditoría): carga controlada de salas en vivo, en un entorno aparte de producción.

Entorno: servidor local tests/e2e/helpers/rtdb-servidor.mjs (base emulada en memoria con las reglas reales), vivo.js
real, SDK de Firebase falso y Chromium sin interfaz. NO es Firebase: los tiempos miden la página y el emulador de este
equipo; el consumo de Firebase se ESTIMA a partir de las escrituras contadas (ver docs/auditoria/quinta-auditoria.md).

Uso: python3 tests/carga/sala_carga.py PROFES ESTUDIANTES_POR_SALA MINUTOS [--json salida.json]
Cada profe abre una sala; sus estudiantes entran por el enlace; cada estudiante escribe cada ~3 s (marca de tiempo) y
el profe cambia de sección cada 20 s. Se mide: apertura de sala, entrada, latencia estudiante→profe y profe→estudiante
(p50/p95), memoria JS por página, errores de JavaScript, escrituras rechazadas y presencias duplicadas.
"""
from __future__ import annotations

import base64
import json
import random
import re
import statistics
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "e2e"))
from playwright.sync_api import sync_playwright, expect   # noqa: E402
import tareas_navegador as tn   # noqa: E402
import sala_vivo_navegador as sv   # noqa: E402

sv.HTML = """<!doctype html><html lang="es"><head><meta charset="utf-8"></head><body><main id="escena">
<h1 id="tablero-ok">Carga</h1><b id="sec">1</b><b id="psec"></b><input id="campo">
<script src="vivo.js"></script>
<script>
window.__lat = []; window.__latP = [];
(async () => {
  const room = await window.claude.use('room'); if (!room) return;
  window.__room = room;
  let sec = 1, visto = {};
  window.__pub = (txt) => room.presence({ sec, txt });
  window.__sig = () => { sec++; room.presence({ sec, ts: Date.now() }); };
  room.onPeers(ch => { const ahora = Date.now(); window.__n = ch.peers.length;
    ch.peers.forEach(p => { if (p.isMe) return; const pr = p.presence || {};
      if (pr.txt && pr.txt !== visto[p.peer]) { visto[p.peer] = pr.txt; const t = +String(pr.txt).split(':')[1]; if (t) window.__lat.push(ahora - t); }
      if (p.peer === 'P' && pr.ts && pr.ts !== visto.P) { visto.P = pr.ts; window.__latP.push(ahora - pr.ts); document.getElementById('psec').textContent = pr.sec; } }); });
  room.presence({ sec });
})();
</script></main></body></html>""".encode()


def pct(xs, q):
    if not xs:
        return None
    xs = sorted(xs)
    return round(xs[min(len(xs) - 1, int(q * len(xs)))])


def main():
    profes, por_sala, minutos = int(sys.argv[1]), int(sys.argv[2]), float(sys.argv[3])
    salida = sys.argv[sys.argv.index("--json") + 1] if "--json" in sys.argv else None
    proc, base = tn.servidor()
    errores, t_sala, t_entra = [], [], []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(args=["--disable-gpu", "--js-flags=--expose-gc"])
            tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": {"profe1": {"nombre": "Ana", "correo": "ana@ejemplo.co", "estado": "aprobado"}},
                                               "claves": {sv.TABLERO: base64.urlsafe_b64encode(sv.CLAVE).decode().rstrip("=")}}})
            salas = []
            for i in range(profes):
                pg = sv.contexto(browser, base, tn.PROFE).new_page()
                pg.on("pageerror", lambda e: errores.append(str(e)))
                pg.goto(f"{base}/{sv.TABLERO}.html")
                expect(pg.locator("#tablero-ok")).to_be_visible()
                sv.desplegar(pg, ".abre")
                t0 = time.time(); pg.locator("#vivoChip .abre").click(); pg.wait_for_url(re.compile(r"\?sala=")); pg.wait_for_function("window.__room")
                t_sala.append((time.time() - t0) * 1000)
                salas.append({"profe": pg, "id": re.search(r"sala=([0-9A-Za-z]+)", pg.url).group(1), "est": []})
            for s in salas:
                for j in range(por_sala):
                    pg = sv.contexto(browser, base).new_page()
                    pg.on("pageerror", lambda e: errores.append(str(e)))
                    t0 = time.time(); pg.goto(f"{base}/{sv.TABLERO}.html?sala={s['id']}"); pg.wait_for_function("window.__room", timeout=60000)
                    t_entra.append((time.time() - t0) * 1000)
                    s["est"].append(pg)
            c0 = tn.api(base, "cuenta")
            fin, n, prox_sec = time.time() + minutos * 60, 0, time.time() + 20
            todas = [e for s in salas for e in s["est"]]
            while time.time() < fin:
                for e in random.sample(todas, max(1, len(todas) // 3)):   # cada vuelta escribe un tercio: ~cada 3 s cada uno
                    n += 1
                    e.evaluate("n => window.__pub('m:' + Date.now() + ':' + n)", n)
                if time.time() > prox_sec:
                    for s in salas:
                        s["profe"].evaluate("window.__sig()")
                    prox_sec = time.time() + 20
                time.sleep(1)
            time.sleep(3)
            c1 = tn.api(base, "cuenta")
            lat = [x for s in salas for x in s["profe"].evaluate("window.__lat")]
            latp = [x for e in todas for x in e.evaluate("window.__latP")]
            mem = [pg.evaluate("performance.memory ? performance.memory.usedJSHeapSize : 0") for pg in [s["profe"] for s in salas] + todas]
            pres = tn.api(base, "arbol")["salas"]
            dup = [s["id"] for s in salas if len((pres.get(s["id"]) or {}).get("pres") or {}) != por_sala + 1]
            r = {"profes": profes, "estudiantes": profes * por_sala, "minutos": minutos, "mensajes": n,
                 "apertura_sala_ms": {"p50": pct(t_sala, .5), "p95": pct(t_sala, .95)},
                 "entrada_ms": {"p50": pct(t_entra, .5), "p95": pct(t_entra, .95)},
                 "latencia_est_a_profe_ms": {"n": len(lat), "p50": pct(lat, .5), "p95": pct(lat, .95), "max": max(lat) if lat else None},
                 "latencia_profe_a_est_ms": {"n": len(latp), "p50": pct(latp, .5), "p95": pct(latp, .95)},
                 "memoria_js_mb_por_pagina": {"media": round(statistics.mean(mem) / 1e6, 1), "max": round(max(mem) / 1e6, 1)},
                 "errores_js": len(errores), "errores_ejemplo": errores[:3], "escrituras_rechazadas": c1["rechazos"],
                 "salas_con_presencias_de_mas_o_de_menos": dup,
                 "durante_la_prueba": {k: c1[k] - c0[k] for k in ("escrituras", "ops", "bytesEscritos", "lecturas", "bytesLeidos")},
                 "escrituras_por_ruta": c1["porRuta"]}
            print(json.dumps(r, ensure_ascii=False, indent=1))
            if salida:
                Path(salida).write_text(json.dumps(r, ensure_ascii=False, indent=1))
            browser.close()
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
