#!/usr/bin/env python3
"""caducar_audios.py · Lingua's Academy · borra las grabaciones de las tareas a los 90 días

Decisión de Arley (25-dic-2026): la voz del estudiante (audios/<tarea>/<quien>) se borra sola a los 90 días para que
no se acumule. La tarea, el texto entregado y la corrección se quedan. NO se borra:
  · la grabación propuesta en «Escúchate» (tareas/<cod>/escucha/quien) ni la nueva (audios2 no se toca nunca);
  · la de una tarea que el profe todavía no ha corregido (sin comentario);
  · nada cuya fecha falte o no se entienda.
Corre cada día en respaldo.yml, solo si la copia de seguridad de ese día terminó bien. Nunca descarga la voz: lee
códigos y fechas. El registro del workflow es público: solo escribe cantidades.

Uso: python3 herramientas/caducar_audios.py [--simular]
Entorno: FIREBASE_SA, o FIREBASE_EMULADOR (host:puerto) para ensayos.
"""
from __future__ import annotations

import argparse
import os
import sys
import time

DIAS = 90
DIA_MS = 86_400_000


def vencida(fecha, quien: str, tarea, ahora_ms: float, dias: int = DIAS) -> bool:
    """¿Se puede borrar esta grabación? «tarea» trae solo { dueno, comentario, escucha } o None si ya no existe."""
    if isinstance(fecha, bool) or not isinstance(fecha, (int, float)) or fecha <= 0:
        return False
    if ahora_ms - fecha < dias * DIA_MS:
        return False
    if not tarea:
        return True   # la tarea ya se borró: la grabación quedó suelta
    if (tarea.get("escucha") or {}).get("quien") == quien:
        return False
    return bool(tarea.get("comentario"))


def contar_vencidas(datos, ahora_ms: float, dias: int) -> int:
    """Cuántas grabaciones de una copia completa están vencidas (lo usa la alerta de borrado masivo)."""
    tareas = (datos or {}).get("tareas") or {}
    return sum(1 for cod, por in ((datos or {}).get("audios") or {}).items() if isinstance(por, dict)
               for quien, a in por.items() if isinstance(a, dict) and vencida(a.get("fecha"), quien, tareas.get(cod), ahora_ms, dias))


def caducar(base, ahora_ms: float, simular: bool = False) -> dict:
    r = {"revisadas": 0, "borradas": 0, "conservadas_vencidas": 0}
    for cod in sorted(base.pedir("GET", "audios.json", shallow="true") or {}):
        for quien in sorted(base.pedir("GET", f"audios/{cod}.json", shallow="true") or {}):
            r["revisadas"] += 1
            ruta = f"audios/{cod}/{quien}"
            fecha = base.pedir("GET", f"{ruta}/fecha.json")
            if not vencida(fecha, quien, None, ahora_ms):
                continue
            # justo antes de borrar se mira la tarea: el profe pudo proponerla en «Escúchate» hace un momento
            tarea = {k: base.pedir("GET", f"tareas/{cod}/{k}.json") for k in ("dueno", "comentario", "escucha")}
            if not vencida(fecha, quien, tarea if any(tarea.values()) else None, ahora_ms):
                r["conservadas_vencidas"] += 1
                continue
            if not simular:
                base.pedir("DELETE", f"{ruta}.json")
            r["borradas"] += 1
    return r


def main() -> int:
    ap = argparse.ArgumentParser(description="Borra las grabaciones de tareas con más de 90 días.")
    ap.add_argument("--simular", action="store_true", help="cuenta sin borrar")
    a = ap.parse_args()
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from respaldo import Base
    from tablero import Fallo, Firebase
    try:
        emu = os.environ.get("FIREBASE_EMULADOR", "").strip()
        if emu:
            base = Base(f"http://{emu}", "owner")
        else:
            fb = Firebase.desde_entorno()
            base = Base(fb.db_url, fb.token())
        r = caducar(base, time.time() * 1000, a.simular)
    except Fallo as e:
        print("ERROR:", e, file=sys.stderr)
        return 1
    print(f"Grabaciones revisadas: {r['revisadas']} · {'se borrarían' if a.simular else 'borradas'}: {r['borradas']}"
          f" · vencidas que se conservan (sin corregir o en «Escúchate»): {r['conservadas_vencidas']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
