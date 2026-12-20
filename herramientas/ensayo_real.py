#!/usr/bin/env python3
"""ensayo_real.py · Lingua's Academy · auditoría 2 (AUD-04)

Restaura una copia REAL del bucket en un entorno aparte (nunca en producción) y deja un informe como evidencia.
Se corre en el computador de Arley, donde está la clave privada; la clave no sale de ahí y el informe no
contiene datos personales (solo conteos y huellas).

    python3 herramientas/ensayo_real.py respaldo-AAAAMMDD-HHMMSS.lar --privada RUTA/RESPALDO_PRIVADO.pem

Pasos:
  1. Integridad: sha256 del archivo igual al de su .manifiesto.json.
  2. Descifrado en memoria (nada descifrado se escribe en disco).
  3. Los datos descifrados tienen la huella sha256_datos y los conteos del manifiesto.
  4. Restauración en un entorno aparte: la base emulada del repositorio (tests/e2e/helpers/rtdb-servidor.mjs,
     en 127.0.0.1, con las reglas de database.rules.json). Se cargan los datos y se leen de vuelta: misma huella.
  5. Con los datos restaurados, las reglas siguen protegiendo: sin sesión no se leen profes, alumnos, notas ni
     tareas; un profe solo lee lo suyo.
  6. Informe: ensayo-real-<copia>.txt al lado de la copia.
Necesita: python3 con cryptography y node (para el paso 4). Sale con 0 si todo coincide.
"""
from __future__ import annotations

import argparse
import gzip
import hashlib
import json
import subprocess
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from respaldo import Fallo, descifrar, huella_datos, resumen  # noqa: E402
from cryptography.hazmat.primitives import serialization  # noqa: E402

REPO = Path(__file__).resolve().parents[1]


def api(base, ruta, cuerpo=None):
    req = urllib.request.Request(base + "/__rtdb/" + ruta, data=json.dumps(cuerpo).encode() if cuerpo is not None else None,
                                 headers={"content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read())


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("archivo")
    ap.add_argument("--privada", required=True)
    a = ap.parse_args()
    lar = Path(a.archivo)
    man = Path(str(lar)[:-4] + ".manifiesto.json")
    informe = [f"Ensayo de restauración REAL · {datetime.now(timezone.utc).isoformat(timespec='seconds')}", f"Copia: {lar.name}"]
    try:
        m = json.loads(man.read_text(encoding="utf-8"))
        binario = lar.read_bytes()
        if hashlib.sha256(binario).hexdigest() != m["sha256"]:
            raise Fallo("el archivo no coincide con su manifiesto (dañado o alterado)")
        informe.append(f"1. Integridad: OK (sha256 {m['sha256'][:16]}…, {len(binario)} bytes, copia del {m['fecha']})")
        privada = serialization.load_pem_private_key(Path(a.privada).read_bytes(), password=None)
        paquete = json.loads(gzip.decompress(descifrar(binario, privada)))
        datos = paquete["datos"]
        informe.append("2. Descifrado en memoria: OK")
        if huella_datos(datos) != m["sha256_datos"]:
            raise Fallo("los datos descifrados no tienen la huella del manifiesto")
        if resumen(datos) != m["resumen"]:
            raise Fallo("los conteos de los datos no coinciden con el manifiesto")
        informe.append("3. Huella y conteos de los datos: OK · " + ", ".join(f"{k} {v['hijos']}" for k, v in m["resumen"].items()))
        proc = subprocess.Popen(["node", str(REPO / "tests/e2e/helpers/rtdb-servidor.mjs"), "0"], stdout=subprocess.PIPE, text=True)
        try:
            linea = proc.stdout.readline().strip()
            if not linea.startswith("LISTO "):
                raise Fallo("no arrancó la base emulada: " + linea)
            base = "http://127.0.0.1:" + linea.split()[1]
            api(base, "semilla", {"arbol": datos})
            if huella_datos(api(base, "arbol")) != m["sha256_datos"]:
                raise Fallo("lo restaurado en el entorno aparte no es idéntico a la copia")
            informe.append(f"4. Restaurado en un entorno aparte ({base}, reglas del repositorio): idéntico a la copia")
            prohibidas = [r for r in ("profes", "alumnos", "notas", "tareas", "audios", "clases") if r in datos]
            for r in prohibidas:
                if api(base, "leer", {"ruta": r, "auth": None}).get("ok"):
                    raise Fallo(f"sin sesión se puede leer «{r}» en los datos restaurados")
            profes = list((datos.get("profes") or {}).keys())
            if len(profes) >= 2 and "alumnos" in datos:
                a1, a2 = profes[0], profes[1]
                yo = {"uid": a2, "isAnonymous": False, "provider": "google.com"}
                if api(base, "leer", {"ruta": f"alumnos/{a1}", "auth": yo}).get("ok") and (datos["alumnos"] or {}).get(a1):
                    raise Fallo("un profe puede leer los estudiantes de otro en los datos restaurados")
            informe.append("5. Con los datos restaurados, sin sesión no se lee " + ", ".join(prohibidas) + "; un profe no lee lo de otro: OK")
        finally:
            proc.terminate()
        informe.append("RESULTADO: RESTAURACIÓN REAL SUPERADA")
        codigo = 0
    except (Fallo, KeyError, ValueError, OSError) as e:
        informe.append(f"RESULTADO: FALLÓ · {e}")
        codigo = 1
    salida = lar.with_name("ensayo-real-" + lar.stem + ".txt")
    salida.write_text("\n".join(informe) + "\n", encoding="utf-8")
    print("\n".join(informe))
    print(f"Informe: {salida}")
    return codigo


if __name__ == "__main__":
    sys.exit(main())
