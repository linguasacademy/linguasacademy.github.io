#!/usr/bin/env python3
"""salas.py · Lingua's Academy · barre las salas en vivo vencidas

Una sala cuyo profe no envía latido hace más de 10 min (o de antes del latido) queda cerrada y
sin datos: se marca cerrada y se borran clave, ajustes, estado, presencia y mensajes. Las reglas
ya impiden leerlas o reabrirlas; este barrido borra físicamente lo que nadie volvió a visitar.

  python3 herramientas/salas.py            (FIREBASE_SA, o FIREBASE_EMULADOR=127.0.0.1:9000 para ensayar)
  python3 herramientas/salas.py --simular  solo dice cuántas cerraría
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from respaldo import Base  # noqa: E402
from tablero import Fallo, Firebase  # noqa: E402

VENCE_MS = 10 * 60 * 1000
BORRAR = ("clave", "ajustes", "d", "pres", "ev")


def vencidas(salas: dict, ahora_ms: int) -> list[str]:
    fuera = []
    for sid, s in (salas or {}).items():
        if not isinstance(s, dict) or s.get("cerrada") is True or not s.get("dueno"):
            continue
        lat = s.get("latido")
        if not isinstance(lat, (int, float)) or ahora_ms - lat > VENCE_MS:
            fuera.append(sid)
    return sorted(fuera)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--simular", action="store_true")
    a = ap.parse_args()
    try:
        emu = os.environ.get("FIREBASE_EMULADOR", "").strip()
        if emu:
            base = Base(f"http://{emu}", "owner")
        else:
            fb = Firebase.desde_entorno()
            base = Base(fb.db_url, fb.token())
        ahora = int(time.time() * 1000)
        # solo las salas con latido viejo o sin latido (los nulos van primero en el orden)
        salas = base.pedir("GET", "salas.json", orderBy='"latido"', endAt=str(ahora - VENCE_MS)) or {}
        ids = vencidas(salas, ahora)
        print(f"Salas vencidas: {len(ids)}")
        if a.simular or not ids:
            return 0
        cambios = {}
        for sid in ids:
            cambios[f"{sid}/cerrada"] = True
            for k in BORRAR:
                cambios[f"{sid}/{k}"] = None
        base.pedir("PATCH", "salas.json", cambios)
        print(f"Cerradas y vaciadas: {len(ids)}")
        return 0
    except Fallo as e:
        print("ERROR:", e, file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
