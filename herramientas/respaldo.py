#!/usr/bin/env python3
"""respaldo.py · Lingua's Academy · copias de seguridad y recuperación

Copia completa de la Realtime Database (datos + reglas), cifrada con una clave pública
cuya privada NUNCA está en GitHub ni en Firebase: solo Arley la guarda, fuera de línea.
Así, quien tome el control de GitHub o de Firebase puede borrar producción, pero no leer
ni borrar las copias (van a un bucket con retención bloqueada; ver docs/seguridad/).

Subcomandos
  claves   --salida DIR                 crea el par de claves (una vez, en el equipo de Arley)
  exportar --salida DIR                 baja la base y las reglas, cifra y escribe .lar + .manifiesto.json
  subir    ARCHIVO...                   sube al bucket (cuenta solo-crear: no puede borrar ni sobrescribir)
  vigilar  NUEVO.manifiesto.json [ANTERIOR.manifiesto.json]
                                        falla si desaparecieron muchos datos (posible borrado masivo)
  comprobar ARCHIVO.lar                 integridad sin descifrar (sha256 del manifiesto)
  restaurar ARCHIVO.lar --privada PEM --destino URL [--produccion]
                                        descifra y carga datos y reglas en el destino (por defecto, solo
                                        un entorno de pruebas: emulador o proyecto distinto de producción)

Entorno
  FIREBASE_RESPALDO_SA  cuenta de servicio de SOLO LECTURA de la base (Firebase Realtime Database Viewer)
  FIREBASE_SA           (alternativa) la de administración, si aún no hay una de solo lectura
  RESPALDO_GCS_SA       cuenta de servicio del bucket con Storage Object Creator (+ Viewer para vigilar)
  RESPALDO_BUCKET       nombre del bucket
  FIREBASE_EMULADOR     host:puerto del emulador de la base (ensayos; usa el token «owner»)

Formato .lar: b"LAR1" + len(sello) (4 bytes) + sello JSON + iv(12) + AES-256-GCM(gzip(json)).
El sello lleva la clave AES envuelta con RSA-OAEP-SHA256 (etiqueta «linguas-respaldo»).
"""
from __future__ import annotations

import argparse
import base64
import datetime as dt
import gzip
import hashlib
import json
import os
import struct
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cryptography.hazmat.primitives import hashes, serialization  # noqa: E402
from cryptography.hazmat.primitives.asymmetric import padding, rsa  # noqa: E402
from cryptography.hazmat.primitives.ciphers.aead import AESGCM  # noqa: E402
from caducar_audios import DIAS, contar_vencidas  # noqa: E402
from tablero import DB_URL, Fallo, Firebase, enmascarar  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
PUBLICA = REPO / "herramientas" / "respaldo_publico.pem"
MAGIA = b"LAR1"
ETIQUETA = b"linguas-respaldo"
PRODUCCION = DB_URL.rstrip("/")
# Si un nodo principal pierde más de esta fracción de sus registros entre dos copias, se avisa.
CAIDA_MAXIMA = 0.30


def oaep() -> padding.OAEP:
    return padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=ETIQUETA)


def huella(publica) -> str:
    der = publica.public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    return hashlib.sha256(der).hexdigest()[:16]


# ---------------------------------------------------------------- acceso a la base

class Base:
    """Lectura y escritura completas por REST. Con emulador usa el token «owner»."""

    def __init__(self, url: str, token: str):
        self.url = url.rstrip("/")
        self._token = token

    @classmethod
    def produccion_lectura(cls) -> "Base":
        emu = os.environ.get("FIREBASE_EMULADOR", "").strip()
        if emu:
            return cls(f"http://{emu}", "owner")
        crudo = os.environ.get("FIREBASE_RESPALDO_SA") or os.environ.get("FIREBASE_SA") or ""
        if not crudo.strip():
            raise Fallo("Falta FIREBASE_RESPALDO_SA (cuenta de servicio de solo lectura de la base).")
        os.environ["FIREBASE_SA"] = crudo
        fb = Firebase.desde_entorno()
        return cls(fb.db_url, fb.token())

    def _local(self) -> bool:
        return "localhost" in self.url or "127.0.0.1" in self.url

    def _url(self, ruta: str, **q) -> str:
        if self._local():
            q["ns"] = os.environ.get("FIREBASE_NS", "linguas-tableros-default-rtdb")
        return f"{self.url}/{ruta}" + ("?" + urllib.parse.urlencode(q) if q else "")

    def pedir(self, metodo: str, ruta: str, cuerpo=None, **q):
        datos = None if cuerpo is None else (cuerpo if isinstance(cuerpo, bytes) else json.dumps(cuerpo).encode())
        req = urllib.request.Request(self._url(ruta, **q), method=metodo, data=datos,
                                     headers={"Authorization": "Bearer " + self._token, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                crudo = r.read()
                return json.loads(crudo) if crudo else None
        except urllib.error.HTTPError as e:
            raise Fallo(f"Firebase respondió HTTP {e.code} en {metodo} /{ruta}: {e.read().decode()[:200]}")

    def datos(self):
        return self.pedir("GET", ".json", format="export")

    def reglas(self) -> str | None:
        """Reglas publicadas. La cuenta de solo lectura (Realtime Database Viewer) no puede leerlas:
        entonces devuelve None y se guardan las del repositorio, que son las que publica reglas.yml."""
        req = urllib.request.Request(self._url(".settings/rules.json"), headers={"Authorization": "Bearer " + self._token})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read().decode("utf-8")
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                return None
            raise


# ---------------------------------------------------------------- resumen sin datos personales

def resumen(datos) -> dict:
    """Cuántos registros hay en cada nodo principal (y en su segundo nivel). Sin nombres ni contenido."""
    out = {}
    for k, v in sorted((datos or {}).items()):
        if isinstance(v, dict):
            n2 = sum(len(x) if isinstance(x, dict) else 1 for x in v.values())
            out[k] = {"hijos": len(v), "nietos": n2}
        else:
            out[k] = {"hijos": 1, "nietos": 0}
    return out


# ---------------------------------------------------------------- cifrado

def cifrar(paquete: bytes, publica) -> bytes:
    clave = AESGCM.generate_key(bit_length=256)
    iv = os.urandom(12)
    sello = json.dumps({"v": 1, "alg": "RSA-OAEP-256+AES-256-GCM", "huella": huella(publica),
                        "clave": base64.b64encode(publica.encrypt(clave, oaep())).decode()}).encode()
    return MAGIA + struct.pack(">I", len(sello)) + sello + iv + AESGCM(clave).encrypt(iv, paquete, MAGIA)


def descifrar(binario: bytes, privada) -> bytes:
    if binario[:4] != MAGIA:
        raise Fallo("No es una copia de Lingua's Academy (falta la marca LAR1).")
    n = struct.unpack(">I", binario[4:8])[0]
    sello = json.loads(binario[8:8 + n])
    if sello.get("huella") != huella(privada.public_key()):
        raise Fallo("La clave privada no corresponde a esta copia (huella distinta).")
    clave = privada.decrypt(base64.b64decode(sello["clave"]), oaep())
    resto = binario[8 + n:]
    return AESGCM(clave).decrypt(resto[:12], resto[12:], MAGIA)


def cargar_publica():
    ruta = Path(os.environ.get("RESPALDO_PUBLICA") or PUBLICA)
    if not ruta.is_file():
        raise Fallo(f"Falta {ruta}. Crea las claves con «respaldo.py claves» y sube solo la pública a herramientas/.")
    return serialization.load_pem_public_key(ruta.read_bytes())


# ---------------------------------------------------------------- subcomandos

def cmd_claves(a) -> int:
    salida = Path(a.salida)
    salida.mkdir(parents=True, exist_ok=True)
    priv = rsa.generate_private_key(public_exponent=65537, key_size=4096)
    (salida / "RESPALDO_PRIVADO.pem").write_bytes(priv.private_bytes(
        serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))
    os.chmod(salida / "RESPALDO_PRIVADO.pem", 0o600)
    (salida / "respaldo_publico.pem").write_bytes(priv.public_key().public_bytes(
        serialization.Encoding.PEM, serialization.PublicFormat.SubjectPublicKeyInfo))
    print(f"Claves en {salida}: guarda RESPALDO_PRIVADO.pem FUERA de GitHub y de Firebase (memoria USB y gestor de"
          " contraseñas). Copia respaldo_publico.pem a herramientas/. Huella:", huella(priv.public_key()))
    return 0


def cmd_exportar(a) -> int:
    base = Base.produccion_lectura()
    datos = base.datos()
    reglas = base.reglas()
    origen_reglas = "base"
    if reglas is None:
        reglas = (REPO / "database.rules.json").read_text(encoding="utf-8")
        origen_reglas = "repositorio"
    ahora = dt.datetime.now(dt.timezone.utc)
    commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=REPO, capture_output=True, text=True).stdout.strip()
    paquete = gzip.compress(json.dumps({"v": 1, "fecha": ahora.isoformat(), "origen": base.url, "commit": commit,
                                        "datos": datos, "reglas": reglas, "origen_reglas": origen_reglas}, ensure_ascii=False).encode("utf-8"), 9)
    cifrado = cifrar(paquete, cargar_publica())
    nombre = "respaldo-" + ahora.strftime("%Y%m%d-%H%M%S")
    salida = Path(a.salida)
    salida.mkdir(parents=True, exist_ok=True)
    (salida / (nombre + ".lar")).write_bytes(cifrado)
    manifiesto = {"v": 1, "archivo": nombre + ".lar", "fecha": ahora.isoformat(), "commit": commit,
                  "sha256": hashlib.sha256(cifrado).hexdigest(), "bytes": len(cifrado),
                  "sha256_datos": huella_datos(datos), "reglas": origen_reglas, "resumen": resumen(datos),
                  # grabaciones que caducar_audios.py puede borrar antes de la copia siguiente (margen de 10 días)
                  "audios_por_vencer": contar_vencidas(datos, ahora.timestamp() * 1000, DIAS - 10)}
    (salida / (nombre + ".manifiesto.json")).write_text(json.dumps(manifiesto, indent=1, ensure_ascii=False) + "\n")
    print(f"Copia {nombre}.lar · {len(cifrado)} bytes · nodos: {', '.join(manifiesto['resumen'])}")
    return 0


def huella_datos(datos) -> str:
    return hashlib.sha256(json.dumps(datos, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def token_gcs() -> str:
    crudo = os.environ.get("RESPALDO_GCS_SA", "").strip()
    if not crudo:
        raise Fallo("Falta RESPALDO_GCS_SA (cuenta del bucket con Storage Object Creator).")
    f = Firebase(json.loads(crudo), PRODUCCION)
    f.ALCANCES = "https://www.googleapis.com/auth/devstorage.read_write"
    t = f.token()
    enmascarar(t)
    return t


def cmd_subir(a) -> int:
    bucket = os.environ.get("RESPALDO_BUCKET", "").strip()
    if not bucket:
        raise Fallo("Falta RESPALDO_BUCKET.")
    t = token_gcs()
    for ruta in a.archivos:
        p = Path(ruta)
        # ifGenerationMatch=0: solo crea; nunca sobrescribe una copia que ya exista
        url = (f"https://storage.googleapis.com/upload/storage/v1/b/{bucket}/o?uploadType=media"
               f"&name={urllib.parse.quote(p.name, safe='')}&ifGenerationMatch=0")
        req = urllib.request.Request(url, data=p.read_bytes(), method="POST",
                                     headers={"Authorization": "Bearer " + t, "Content-Type": "application/octet-stream"})
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                print("Subido:", p.name, r.status)
        except urllib.error.HTTPError as e:
            raise Fallo(f"El bucket rechazó {p.name} (HTTP {e.code}): {e.read().decode()[:200]}")
    return 0


def ultimo_manifiesto_del_bucket(excepto: str) -> dict | None:
    bucket = os.environ.get("RESPALDO_BUCKET", "").strip()
    if not bucket or not os.environ.get("RESPALDO_GCS_SA"):
        return None
    t = token_gcs()
    url = f"https://storage.googleapis.com/storage/v1/b/{bucket}/o?prefix=respaldo-&fields=items(name)"
    with urllib.request.urlopen(urllib.request.Request(url, headers={"Authorization": "Bearer " + t}), timeout=60) as r:
        nombres = sorted(i["name"] for i in (json.load(r).get("items") or [])
                         if i["name"].endswith(".manifiesto.json") and i["name"] != excepto)
    if not nombres:
        return None
    url = f"https://storage.googleapis.com/storage/v1/b/{bucket}/o/{urllib.parse.quote(nombres[-1], safe='')}?alt=media"
    with urllib.request.urlopen(urllib.request.Request(url, headers={"Authorization": "Bearer " + t}), timeout=60) as r:
        return json.load(r)


def caidas(nuevo: dict, anterior: dict) -> list[str]:
    avisos = []
    ra, rn = anterior.get("resumen", {}), nuevo.get("resumen", {})
    for nodo, cuenta in ra.items():
        antes = cuenta.get("nietos") or cuenta.get("hijos") or 0
        ahora = (rn.get(nodo) or {}).get("nietos") or (rn.get(nodo) or {}).get("hijos") or 0
        if nodo == "audios":   # las que vencen a los 90 días se borran solas: no son una pérdida
            antes = max(0, antes - int(anterior.get("audios_por_vencer") or 0))
        if nodo not in rn and antes:
            avisos.append(f"desapareció el nodo «{nodo}» ({antes} registros)")
        elif antes >= 5 and ahora < antes * (1 - CAIDA_MAXIMA):
            avisos.append(f"«{nodo}» bajó de {antes} a {ahora} registros")
    return avisos


def cmd_sin_escritura(a) -> int:
    """Comprueba que la cuenta de la copia NO puede escribir en la base (mínimo privilegio).
    Intenta escribir un valor inofensivo; si lo logra, lo borra y falla para que se note."""
    if not os.environ.get("FIREBASE_RESPALDO_SA", "").strip():
        print("Sin FIREBASE_RESPALDO_SA: no hay cuenta de solo lectura que comprobar.")
        return 0
    base = Base.produccion_lectura()
    ruta = "zz_prueba_escritura_respaldo.json"
    try:
        base.pedir("PUT", ruta, True)
    except Fallo as e:
        if "HTTP 401" in str(e) or "HTTP 403" in str(e):
            print("Bien: la cuenta de la copia no puede escribir en la base.")
            return 0
        raise
    base.pedir("DELETE", ruta)
    print("PELIGRO: la cuenta de la copia PUEDE escribir en la base. Quítale permisos (debe ser solo Realtime Database Viewer).")
    return 1


def cmd_vigilar(a) -> int:
    nuevo = json.loads(Path(a.nuevo).read_text())
    anterior = json.loads(Path(a.anterior).read_text()) if a.anterior else ultimo_manifiesto_del_bucket(Path(a.nuevo).name)
    if not anterior:
        print("Primera copia: no hay con qué comparar.")
        return 0
    avisos = caidas(nuevo, anterior)
    if avisos:
        print("ALERTA · posible borrado masivo desde la copia anterior:\n  - " + "\n  - ".join(avisos))
        return 2
    print("Sin caídas grandes de datos frente a la copia anterior.")
    return 0


def cmd_comprobar(a) -> int:
    p = Path(a.archivo)
    m = json.loads(Path(str(p)[:-4] + ".manifiesto.json").read_text())
    if hashlib.sha256(p.read_bytes()).hexdigest() != m["sha256"]:
        raise Fallo(f"{p.name} está dañado o alterado (sha256 distinto del manifiesto).")
    print(f"{p.name}: íntegro ({m['bytes']} bytes, {m['fecha']}).")
    return 0


def cmd_restaurar(a) -> int:
    destino = a.destino.rstrip("/")
    if destino == PRODUCCION and not a.produccion:
        raise Fallo("El destino es PRODUCCIÓN. Para un ensayo usa el emulador o un proyecto de pruebas. "
                    "Para una recuperación real añade --produccion y sigue docs/seguridad/recuperacion.md.")
    if a.produccion and os.environ.get("CONFIRMO_RESTAURAR_PRODUCCION") != "si-reemplazar-todo":
        raise Fallo("Falta CONFIRMO_RESTAURAR_PRODUCCION=si-reemplazar-todo (la restauración reemplaza TODA la base).")
    privada = serialization.load_pem_private_key(Path(a.privada).read_bytes(), password=None)
    paquete = json.loads(gzip.decompress(descifrar(Path(a.archivo).read_bytes(), privada)))
    local = "localhost" in destino or "127.0.0.1" in destino
    base = Base(destino, "owner" if local else Firebase.desde_entorno().token())
    base.pedir("PUT", ".json", paquete["datos"])
    base.pedir("PUT", ".settings/rules.json", paquete["reglas"].encode("utf-8"))
    h0, h1 = huella_datos(paquete["datos"]), huella_datos(base.datos())
    if h0 != h1:
        raise Fallo("Los datos restaurados no coinciden con la copia.")
    print(f"Restaurado en {destino}: datos idénticos a la copia del {paquete['fecha']} "
          f"(commit {paquete['commit'][:7]}), reglas cargadas. sha256 datos {h0[:16]}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("claves"); s.add_argument("--salida", required=True); s.set_defaults(f=cmd_claves)
    s = sub.add_parser("exportar"); s.add_argument("--salida", default="respaldos"); s.set_defaults(f=cmd_exportar)
    s = sub.add_parser("subir"); s.add_argument("archivos", nargs="+"); s.set_defaults(f=cmd_subir)
    s = sub.add_parser("vigilar"); s.add_argument("nuevo"); s.add_argument("anterior", nargs="?"); s.set_defaults(f=cmd_vigilar)
    s = sub.add_parser("sin_escritura"); s.set_defaults(f=cmd_sin_escritura)
    s = sub.add_parser("comprobar"); s.add_argument("archivo"); s.set_defaults(f=cmd_comprobar)
    s = sub.add_parser("restaurar"); s.add_argument("archivo"); s.add_argument("--privada", required=True)
    s.add_argument("--destino", required=True); s.add_argument("--produccion", action="store_true")
    s.set_defaults(f=cmd_restaurar)
    a = ap.parse_args()
    try:
        return a.f(a)
    except Fallo as e:
        print("ERROR:", e, file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
