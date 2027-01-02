#!/usr/bin/env python3
"""Corre las pruebas de navegador (Playwright) que forman parte de la publicación.

Uso: python3 tests/navegador.py [nombre ...]
Sin argumentos corre la lista PUBLICAR. Una prueba que sale con 77 (sin Playwright) cuenta como omitida;
cualquier otro código distinto de 0 detiene la publicación.
"""
from __future__ import annotations

import subprocess
import sys
import time
from pathlib import Path

E2E = Path(__file__).resolve().parent / "e2e"
# Al día con la interfaz actual (auditoría 2, AUD-12). Las demás *_navegador.py se van sumando al ponerlas al día.
PUBLICAR = [
    "fluidez", "sugerencia", "entrega_audio", "practica", "respuestas", "sala_vivo", "avance", "plantilla", "prueba", "extremos", "enlace", "tareas", "espacio",
    "entrar", "entrar_confirmacion", "entrar_errores", "entrar_google", "menu_publico", "movimiento", "ajuste", "transicion", "entrar_clave", "retomar", "corte", "diagnostico", "busqueda_vacia", "celular", "navegacion_practicas", "movil", "crucigrama", "continuidad", "aud6", "sala_varios", "diez_salas", "sala_ensayo", "clase_completa", "auditoria_integral", "acceso", "continuar_nivel", "google_nombre", "barra_celular", "lectura_titulo", "misma_lamina", "barra_clase", "ver_todos", "inicio", "aparato_compartido", "escuchate", "perfil_sin_recarga", "cuenta", "primer_dia", "pestanas", "suscripcion", "pestanas_practica", "espera",
]


def main(nombres):
    fallos, omitidas = [], []
    for n in nombres or PUBLICAR:
        t0 = time.time()
        print(f"[...] {n}", flush=True)   # se ve cuál corre aunque se cuelgue (el 23-dic una corrida se colgó sin dejar rastro)
        try:
            r = subprocess.run([sys.executable, str(E2E / f"{n}_navegador.py")], capture_output=True, text=True, timeout=900)
        except subprocess.TimeoutExpired as e:
            fallos.append(n); print(f"[FALLA] {n}: sin terminar a los 900 s\n{str((e.stdout or b'')[-2000:])}", flush=True)
            continue
        seg = time.time() - t0
        if r.returncode == 77:
            omitidas.append(n); print(f"[OMITIDA] {n}: {r.stdout.strip()[-200:]}", flush=True)
        elif r.returncode:
            fallos.append(n); print(f"[FALLA] {n} ({seg:.0f} s)\n{(r.stdout + r.stderr)[-4000:]}", flush=True)
        else:
            print(f"[OK] {n} ({seg:.0f} s)", flush=True)
    if fallos:
        print("Fallan:", ", ".join(fallos)); return 1
    if omitidas and "--exigir" in sys.argv:
        print("Omitidas sin Playwright:", ", ".join(omitidas)); return 1
    return 0


if __name__ == "__main__":
    sys.exit(main([a for a in sys.argv[1:] if not a.startswith("--")]))
