"""Pruebas de herramientas/respaldo.py sin red: cifrado, integridad, alerta de borrado y freno a producción.
Ejecutar:  python3 -m unittest discover -s tests/respaldo -v
"""
import argparse
import gzip
import json
import os
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "herramientas"))
import respaldo  # noqa: E402
from cryptography.hazmat.primitives.asymmetric import rsa  # noqa: E402

PRIV = rsa.generate_private_key(public_exponent=65537, key_size=2048)
OTRA = rsa.generate_private_key(public_exponent=65537, key_size=2048)


class Cifrado(unittest.TestCase):
    def test_ida_y_vuelta(self):
        paquete = gzip.compress(json.dumps({"datos": {"alumnos": {"p": {"e": {"nombre": "Ana"}}}}}).encode())
        lar = respaldo.cifrar(paquete, PRIV.public_key())
        self.assertTrue(lar.startswith(b"LAR1"))
        self.assertNotIn(b"Ana", lar)
        self.assertEqual(respaldo.descifrar(lar, PRIV), paquete)

    def test_otra_clave_no_abre(self):
        lar = respaldo.cifrar(b"x", PRIV.public_key())
        with self.assertRaises(respaldo.Fallo):
            respaldo.descifrar(lar, OTRA)

    def test_alterada_no_abre(self):
        lar = bytearray(respaldo.cifrar(b"contenido", PRIV.public_key()))
        lar[-1] ^= 1
        with self.assertRaises(Exception):
            respaldo.descifrar(bytes(lar), PRIV)


class Vigilancia(unittest.TestCase):
    def man(self, **nodos):
        return {"resumen": {k: {"hijos": 1, "nietos": v} for k, v in nodos.items()}}

    def test_sin_cambios_no_avisa(self):
        self.assertEqual(respaldo.caidas(self.man(tareas=40), self.man(tareas=38)), [])

    def test_caida_grande_avisa(self):
        self.assertTrue(respaldo.caidas(self.man(tareas=10), self.man(tareas=40)))

    def test_nodo_desaparecido_avisa(self):
        self.assertTrue(respaldo.caidas(self.man(profes=3), self.man(profes=3, audios=12)))

    def test_resumen_sin_datos_personales(self):
        r = respaldo.resumen({"alumnos": {"p1": {"e1": {"nombre": "Ana"}, "e2": {}}}})
        self.assertEqual(r, {"alumnos": {"hijos": 1, "nietos": 2}})
        self.assertNotIn("Ana", json.dumps(r))


class FrenoProduccion(unittest.TestCase):
    def args(self, **kw):
        base = dict(archivo="x.lar", privada="x.pem", destino=respaldo.PRODUCCION, produccion=False)
        base.update(kw)
        return argparse.Namespace(**base)

    def test_produccion_sin_bandera_se_niega(self):
        with self.assertRaises(respaldo.Fallo):
            respaldo.cmd_restaurar(self.args())

    def test_produccion_sin_confirmacion_se_niega(self):
        os.environ.pop("CONFIRMO_RESTAURAR_PRODUCCION", None)
        with self.assertRaises(respaldo.Fallo):
            respaldo.cmd_restaurar(self.args(produccion=True))


if __name__ == "__main__":
    unittest.main()


import salas  # noqa: E402


class SalasVencidas(unittest.TestCase):
    def test_elige_solo_las_vencidas(self):
        ahora = 10_000_000
        s = {"viva": {"dueno": "p", "latido": ahora - 60_000},
             "vieja": {"dueno": "p", "latido": ahora - 11 * 60_000},
             "legado": {"dueno": "p"},
             "cerrada": {"dueno": "p", "cerrada": True},
             "sin_dueno": {"latido": 1}}
        self.assertEqual(salas.vencidas(s, ahora), ["legado", "vieja"])
