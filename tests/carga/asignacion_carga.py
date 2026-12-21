#!/usr/bin/env python3
"""AUD6-12 (sexta auditoría): simulación de 10 profes y 100 estudiantes asignando, cambiando y abriendo clases.

Entorno: servidor local tests/e2e/helpers/rtdb-servidor.mjs (base emulada en memoria con las reglas reales de
database.rules.json), panel.html real, SDK de Firebase falso y Chromium sin interfaz. NO toca producción.

Uso: python3 tests/carga/asignacion_carga.py [PROFES] [ESTUDIANTES_POR_PROFE] [--json salida.json]
Cada profe, por la interfaz (no por la base): asigna un tablero a cada uno de sus estudiantes, cambia cinco
asignaciones, cancela dos cambios, consulta las fichas en otro orden, recarga, abre sesión nueva y comprueba que
«Comenzar la clase» abre el tablero asignado. Al final se compara la base con lo esperado:
asignaciones conservadas, cambios aplicados, cero cruzadas, cero progreso perdido.
"""
from __future__ import annotations

import json
import random
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "e2e"))

from playwright.sync_api import sync_playwright, expect  # noqa: E402
import tareas_navegador as tn  # noqa: E402

NIVELES = ["A1", "A2"]


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--") and not a.endswith(".json")]
    n_profes = int(args[0]) if args else 10
    por_profe = int(args[1]) if len(args) > 1 else 10
    salida = sys.argv[sys.argv.index("--json") + 1] if "--json" in sys.argv else None
    rnd = random.Random(6)
    proc, base = tn.servidor()
    t0 = time.time()
    res = {"profes": n_profes, "estudiantes": n_profes * por_profe, "asignaciones": 0, "cambios": 0, "cancelados": 0,
           "aperturas_comprobadas": 0, "errores_js": [], "fallos": []}
    try:
        profes = {f"p{i:02d}": {"nombre": f"Profe {i}", "correo": f"p{i}@ejemplo.co", "estado": "aprobado"} for i in range(n_profes)}
        alumnos, avance = {}, {}
        for p in profes:
            alumnos[p] = {}
            for j in range(por_profe):
                e = f"{p}e{j:02d}"
                alumnos[p][e] = {"nombre": f"Est {p[1:]}-{j:02d}", "unido": 1764000000000 + j, "idioma": "es", "nivel": NIVELES[j % 2]}
            # progreso previo que no debe perderse
            avance[p] = {f"{p}e00": {"a2-en-el-medico": {"titulo": "En el médico", "t": 1796000000000, "paso": 4, "de": 9}}}
        tn.api(base, "semilla", {"arbol": {"admins": {}, "profes": profes, "alumnos": alumnos, "avance": avance}})
        esperado = {}
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for p in profes:
                usuario = {"uid": p, "isAnonymous": False, "provider": "google.com", "email": profes[p]["correo"], "displayName": profes[p]["nombre"]}
                ctx = tn.contexto(browser, base, usuario)
                ctx.set_default_timeout(10000)
                page = ctx.new_page()
                page.on("pageerror", lambda e, p=p: res["errores_js"].append(f"{p}: {e}"))
                page.goto(base + "/panel.html#estudiantes")
                expect(page.locator("[data-alumno]").first).to_be_visible()
                cat = page.evaluate("() => Object.entries(LA_PANEL.CAT).filter(([, c]) => c.idioma === 'es' && !c.prueba).map(([k]) => k)")
                ests = list(alumnos[p])

                def asignar(e, k, cambio=False, cancelar=False):
                    page.goto(base + "/panel.html#e=" + e)
                    expect(page.locator("[data-ficha] h2").first).to_have_text(alumnos[p][e]["nombre"])
                    page.locator('[data-prep-cambiar], [data-fi-principal="preparar"], [data-prep-abrir]').first.click()
                    d = page.locator("dialog[data-selector][open]")
                    expect(d).to_be_visible()
                    d.locator("[data-sel-nivel]").select_option("")
                    d.locator("[data-sel-q]").fill("")
                    d.locator(f'[data-sel-grid] [data-sel-asignar="{k}"]').click()
                    if cambio:
                        if cancelar:
                            d.locator("[data-conf-no]").click()
                            d.locator(".sel__x").click()
                            expect(page.locator("dialog[data-selector]")).to_have_count(0)
                            return
                        d.locator("[data-conf-si]").click()
                    expect(page.locator("dialog[data-selector]")).to_have_count(0)
                    expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", k)

                # 1 · asignar uno a cada estudiante
                for e in ests:
                    k = rnd.choice(cat)
                    asignar(e, k)
                    esperado[(p, e)] = k
                    res["asignaciones"] += 1
                # 2 · cambiar cinco y 3 · cancelar dos
                for e in rnd.sample(ests, min(5, len(ests))):
                    k = rnd.choice([x for x in cat if x != esperado[(p, e)]])
                    asignar(e, k, cambio=True)
                    esperado[(p, e)] = k
                    res["cambios"] += 1
                for e in rnd.sample(ests, min(2, len(ests))):
                    k = rnd.choice([x for x in cat if x != esperado[(p, e)]])
                    asignar(e, k, cambio=True, cancelar=True)
                    res["cancelados"] += 1
                # 4 · consultar en otro orden y 5 · recargar
                orden = ests[:]
                rnd.shuffle(orden)
                for e in orden:
                    page.goto(base + "/panel.html#e=" + e)
                    expect(page.locator("[data-ficha] h2").first).to_have_text(alumnos[p][e]["nombre"])
                    expect(page.locator("[data-fi-proxima] [data-prep]")).to_have_attribute("data-prep", esperado[(p, e)])
                page.reload()
                ctx.close()
                # 6 · sesión nueva y 7 · abrir las clases asignadas (el enlace de «Comenzar la clase»)
                ctx = tn.contexto(browser, base, usuario)
                ctx.set_default_timeout(10000)
                page = ctx.new_page()
                page.on("pageerror", lambda e, p=p: res["errores_js"].append(f"{p}: {e}"))
                page.goto(base + "/panel.html#estudiantes")
                expect(page.locator("[data-alumno]").first).to_be_visible()
                for e in ests:
                    if page.locator(f'[data-alumno="{e}"] [data-al-asignado="{esperado[(p, e)]}"], [data-al-asignado="{esperado[(p, e)]}"][href*="con={e}"]').count() < 1:
                        res["fallos"].append(f"{p}/{e}: la lista no muestra {esperado[(p, e)]}")
                for e in orden:
                    page.goto(base + "/panel.html#e=" + e)
                    expect(page.locator("[data-ficha] h2").first).to_have_text(alumnos[p][e]["nombre"])
                    href = page.locator("[data-fi-proxima] [data-prep-comenzar]").get_attribute("href")
                    if href != f"{esperado[(p, e)]}.html?con={e}":
                        res["fallos"].append(f"{p}/{e}: Comenzar abre {href}")
                    res["aperturas_comprobadas"] += 1
                ctx.close()
                print(f"{p}: {por_profe} asignados, 5 cambiados, 2 cancelados · {time.time() - t0:.0f} s", flush=True)
            browser.close()
        arbol = tn.api(base, "arbol")
        fn = arbol.get("fichaNotas") or {}
        for (p, e), k in esperado.items():
            pr = ((fn.get(p) or {}).get(e) or {}).get("prep") or {}
            if pr.get("tablero") != k:
                res["fallos"].append(f"{p}/{e}: guardado {pr.get('tablero')} y se esperaba {k}")
        res["cruzadas"] = sum(1 for p, ests in fn.items() for e in ests if not e.startswith(p))
        res["registros_prep"] = sum(1 for p, ests in fn.items() for e in ests if (ests[e] or {}).get("prep"))
        for p in profes:
            av = ((arbol.get("avance") or {}).get(p) or {}).get(f"{p}e00", {}).get("a2-en-el-medico") or {}
            if av.get("paso") != 4:
                res["fallos"].append(f"{p}: se perdió el progreso previo")
        res["clases_creadas_al_asignar"] = sum(len(v or {}) for v in (arbol.get("clases") or {}).values())
        res["correctas"] = sum(1 for (p, e), k in esperado.items() if (((fn.get(p) or {}).get(e) or {}).get("prep") or {}).get("tablero") == k)
        res["esperadas"] = len(esperado)
        res["segundos"] = round(time.time() - t0)
    finally:
        proc.terminate()
    print(json.dumps(res, ensure_ascii=False, indent=1))
    if salida:
        Path(salida).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    sys.exit(1 if res["fallos"] or res["errores_js"] or res.get("cruzadas") else 0)


if __name__ == "__main__":
    main()
