#!/usr/bin/env python3
"""reglas.py · Lingua's Academy

Publica database.rules.json en la Realtime Database de Firebase con la cuenta
de servicio de FIREBASE_SA (la misma que usa tablero.py). Lo ejecuta el
workflow .github/workflows/reglas.yml cada vez que cambia database.rules.json.

    FIREBASE_SA='{...}' python3 herramientas/reglas.py

Si falla, se pueden pegar a mano en Firebase → Realtime Database → Reglas.
"""
import json
import os
import sys
import urllib.error
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tablero import Fallo, Firebase  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def desplegadas(fb) -> dict:
    """Las reglas que de verdad tiene la base (para comparar con las del repositorio)."""
    req = urllib.request.Request(f"{fb.db_url}/.settings/rules.json", headers={"Authorization": f"Bearer {fb.token()}"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


def main() -> int:
    """Sin argumentos publica y luego comprueba; con --comprobar solo compara (detecta cambios hechos a mano en la consola)."""
    with open(os.path.join(REPO, "database.rules.json"), encoding="utf-8") as f:
        texto = f.read()
    repo = json.loads(texto)  # que sea JSON válido antes de enviarlo
    try:
        fb = Firebase.desde_entorno()
        if "--comprobar" not in sys.argv:
            req = urllib.request.Request(f"{fb.db_url}/.settings/rules.json", data=texto.encode("utf-8"), method="PUT",
                                         headers={"Authorization": f"Bearer {fb.token()}", "Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=30) as r:
                print("Reglas publicadas:", r.status, r.read().decode()[:200])
        # Auditoría 2 (sección 8): verificar la configuración desplegada, no solo la del repositorio
        if desplegadas(fb) != repo:
            print("ERROR: las reglas de la base NO coinciden con database.rules.json (¿alguien las cambió en la consola?).",
                  file=sys.stderr)
            return 1
        print("Comprobado: las reglas de la base coinciden con database.rules.json.")
    except Fallo as e:
        print("ERROR:", e, file=sys.stderr)
        return 1
    except urllib.error.HTTPError as e:
        print(f"ERROR: Firebase respondió HTTP {e.code}: {e.read().decode()[:400]}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
