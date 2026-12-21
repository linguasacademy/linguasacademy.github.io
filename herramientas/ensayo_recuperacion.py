#!/usr/bin/env python3
"""ensayo_recuperacion.py · simulacro de desastre y recuperación, SOLO contra el emulador local

No se conecta a producción en ningún momento: se niega a correr si FIREBASE_EMULADOR no es
127.0.0.1 o localhost. Necesita el emulador de Realtime Database escuchando:
  npx firebase-tools setup:emulators:database      (baja el jar una vez)
  java -jar ~/.cache/firebase/emulators/firebase-database-emulator-v*.jar --host 127.0.0.1 --port 9000

Pasos
  1. Namespace «origen» del emulador: datos sintéticos con la forma de los reales + reglas del repo.
  2. Claves desechables y copia cifrada (respaldo.py exportar). Nada personal queda en claro.
  3. comprobar: copia íntegra.
  4. Desastre simulado en el origen: se vacían tareas, audios, alumnos y notas.
  5. Copia siguiente: vigilar debe dar ALERTA (código 2).
  6. Restauración de la primera copia en otro namespace vacío («restaurado»).
  7. Verificación independiente: datos y reglas idénticos; sin sesión, lectura negada.
Sale con 0 solo si todo se cumple. Sin datos reales ni credenciales.
"""
from __future__ import annotations

import json
import os
import random
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
RESPALDO = REPO / "herramientas" / "respaldo.py"
EMU = os.environ.get("FIREBASE_EMULADOR", "127.0.0.1:9000")
NS_ORIGEN = "ensayo-origen"
NS_RESTAURADO = "ensayo-restaurado"

if EMU.split(":")[0] not in ("127.0.0.1", "localhost"):
    sys.exit("Este simulacro solo corre contra el emulador local (FIREBASE_EMULADOR=127.0.0.1:puerto).")


def pedir(metodo, ns, ruta, cuerpo=None, token="owner"):
    datos = None if cuerpo is None else (cuerpo if isinstance(cuerpo, bytes) else json.dumps(cuerpo).encode())
    h = {"Content-Type": "application/json"}
    if token:
        h["Authorization"] = "Bearer " + token
    req = urllib.request.Request(f"http://{EMU}/{ruta}?ns={ns}", data=datos, method=metodo, headers=h)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            crudo = r.read()
            return r.status, (json.loads(crudo) if crudo else None)
    except urllib.error.HTTPError as e:
        return e.code, None


# Tamaño del origen: profes, estudiantes por profe, tareas por estudiante (ENSAYO_ESCALA="10,10,5" = volumen
# de la semana simulada de la quinta auditoría: 10 profes, 100 estudiantes, 500 tareas con entrega y audio).
ESCALA = tuple(int(x) for x in os.environ.get("ENSAYO_ESCALA", "3,6,2").split(","))


def sinteticos(semilla=7) -> dict:
    r = random.Random(semilla)
    n_profes, n_est, n_tareas = ESCALA
    profes, alumnos, tareas, audios, por_profe, notas, salas = {}, {}, {}, {}, {}, {}, {}
    for p in range(n_profes):
        up = f"profe{p}"
        profes[up] = {"nombre": f"Profe {p}", "estado": "aprobado", "idiomas": {"es": True}}
        alumnos[up], por_profe[up], notas[up] = {}, {}, {}
        for e in range(n_est):
            ue = f"g_est{p}_{e}"
            alumnos[up][ue] = {"nombre": f"Estudiante {p}{e}", "idioma": "es", "nivel": r.choice(["A1", "A2", "B1"])}
            notas[up][ue] = {"n1": {"texto": "nota de prueba", "t": 1700000000000}}
            for k in range(n_tareas):
                cod = f"T{p}_{e}_{k}"
                tareas[cod] = {"dueno": up, "tablero": "a2-duermes-bien", "para": ue,
                               "entregas": {ue: {"puntaje": r.randint(40, 100), "errores": {"0": "hay que"}}}}
                audios[cod] = {ue: "data:audio/webm;base64,AAAA"}
                por_profe[up][cod] = True
        salas[f"sala{p}"] = {"dueno": up, "cerrada": False, "d": {"la-tarea": "T000"}}
    return {"profes": profes, "admins": {"profe0": True}, "alumnos": alumnos, "tareas": tareas,
            "audios": audios, "tareasPorProfe": por_profe, "notas": notas, "salas": salas}


def correr(*args, entorno=None, esperado=0):
    env = dict(os.environ, FIREBASE_EMULADOR=EMU, **(entorno or {}))
    p = subprocess.run([sys.executable, str(RESPALDO), *args], capture_output=True, text=True, env=env)
    print(f"  $ respaldo.py {' '.join(Path(a).name if '/' in a else a for a in args)}  ->  código {p.returncode}")
    for linea in (p.stdout + p.stderr).strip().splitlines():
        print("    " + linea)
    if p.returncode != esperado:
        raise SystemExit(f"FALLO: se esperaba código {esperado} y salió {p.returncode}")


def main() -> int:
    reglas = (REPO / "database.rules.json").read_text("utf-8")
    datos = sinteticos()
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        print("1. Origen simulado en el emulador: datos sintéticos + reglas del repositorio")
        assert pedir("PUT", NS_ORIGEN, ".settings/rules.json", reglas.encode())[0] == 200
        assert pedir("PUT", NS_ORIGEN, ".json", datos)[0] == 200
        assert pedir("PUT", NS_RESTAURADO, ".json", {"vacio": True})[0] == 200
        _, original = pedir("GET", NS_ORIGEN, ".json")  # tal como la base lo guarda (claves 0,1… pasan a listas)

        print("2. Claves desechables y copia cifrada")
        correr("claves", "--salida", str(tmp / "claves"))
        priv = str(tmp / "claves" / "RESPALDO_PRIVADO.pem")
        entorno = {"RESPALDO_PUBLICA": str(tmp / "claves" / "respaldo_publico.pem"), "FIREBASE_NS": NS_ORIGEN}
        t0 = time.monotonic()
        correr("exportar", "--salida", str(tmp / "c1"), entorno=entorno)
        print(f"  tiempo de la copia cifrada: {time.monotonic() - t0:.1f} s")
        lar1 = next((tmp / "c1").glob("*.lar"))
        man1 = next((tmp / "c1").glob("*.manifiesto.json"))
        crudo = lar1.read_bytes() + man1.read_bytes()
        if b"Estudiante" in crudo or b"g_est" in crudo:
            raise SystemExit("FALLO: la copia o su manifiesto dejan ver datos personales")

        print("3. Integridad")
        correr("comprobar", str(lar1))

        print("4. Desastre simulado en el origen del emulador")
        for nodo in ("tareas", "audios", "alumnos", "notas"):
            pedir("DELETE", NS_ORIGEN, nodo + ".json")

        print("5. La copia siguiente debe dar la alerta de borrado masivo")
        correr("exportar", "--salida", str(tmp / "c2"), entorno=entorno)
        man2 = next((tmp / "c2").glob("*.manifiesto.json"))
        correr("vigilar", str(man2), str(man1), esperado=2)

        print("6. Restauración en otro namespace del emulador")
        t0 = time.monotonic()
        correr("restaurar", str(lar1), "--privada", priv, "--destino", f"http://{EMU}",
               entorno={"FIREBASE_NS": NS_RESTAURADO})
        print(f"  tiempo de restauración: {time.monotonic() - t0:.1f} s")

        print("7. Verificación independiente")
        _, restaurado = pedir("GET", NS_RESTAURADO, ".json")
        if restaurado != original:
            raise SystemExit("FALLO: los datos restaurados no son iguales a los originales")
        _, r_rest = pedir("GET", NS_RESTAURADO, ".settings/rules.json")
        if r_rest != json.loads(reglas):
            raise SystemExit("FALLO: las reglas restauradas no son las del repositorio")
        for nodo in ("alumnos", "tareas", "audios", "notas"):
            cod, _ = pedir("GET", NS_RESTAURADO, nodo + ".json", token=None)
            if cod != 401:
                raise SystemExit(f"FALLO: sin sesión se pudo leer {nodo} (HTTP {cod})")
        print(f"  datos idénticos ({len(datos['tareas'])} tareas con entregas y audios, "
              f"{sum(len(v) for v in datos['alumnos'].values())} estudiantes, notas, salas); reglas idénticas; "
              "sin sesión: 401 en alumnos, tareas, audios y notas")
    print("\nSIMULACRO SUPERADO: la plataforma completa se recuperó desde la copia cifrada.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
