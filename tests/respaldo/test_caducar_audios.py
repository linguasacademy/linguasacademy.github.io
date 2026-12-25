"""Pruebas de herramientas/caducar_audios.py con una base en memoria: qué se borra a los 90 días y qué no."""
import copy
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "herramientas"))
import caducar_audios as ca  # noqa: E402
import respaldo  # noqa: E402

AHORA = 2_000_000_000_000
VIEJA, NUEVA = AHORA - 91 * ca.DIA_MS, AHORA - 89 * ca.DIA_MS


def voz(f):
    return {"d": "data:audio/webm;base64,AAAA", "fecha": f}


DATOS = {
    "tareas": {
        "corregida": {"dueno": "p", "comentario": {"escrito": "Bien"}, "entregas": {"a": {"reto": "Hola"}, "b": {}}},
        "sincorregir": {"dueno": "p", "entregas": {"a": {}}},
        "escuchate": {"dueno": "p", "comentario": {"escrito": "Bien"}, "escucha": {"quien": "a", "hecha": 1}},
        "rara": {"dueno": "p", "comentario": {"escrito": "Bien"}},
    },
    "audios": {
        "corregida": {"a": voz(VIEJA), "b": voz(NUEVA)}, "sincorregir": {"a": voz(VIEJA)},
        "escuchate": {"a": voz(VIEJA), "otra": voz(VIEJA)}, "suelta": {"a": voz(VIEJA)},
        "rara": {"a": {"d": "data:audio/x"}, "b": voz("ayer"), "c": voz(True)},
    },
    "audios2": {"escuchate": voz(VIEJA)},
}


class BaseFalsa:
    def __init__(self, datos):
        self.d, self.bajo_voz, self.borradas = copy.deepcopy(datos), False, []

    def pedir(self, metodo, ruta, cuerpo=None, **q):
        partes = ruta.removesuffix(".json").split("/")
        n = self.d
        for p in partes[:-1]:
            n = n.get(p) or {}
        if metodo == "DELETE":
            self.borradas.append("/".join(partes))
            del n[partes[-1]]
            return None
        v = n.get(partes[-1])
        if q.get("shallow") and isinstance(v, dict):
            return {k: True for k in v}
        if partes[0].startswith("audios") and partes[-1] != "fecha":
            self.bajo_voz = True
        return v


class Caducar(unittest.TestCase):
    def test_borra_solo_lo_vencido(self):
        b = BaseFalsa(DATOS)
        r = ca.caducar(b, AHORA)
        self.assertEqual(b.borradas, ["audios/corregida/a", "audios/escuchate/otra", "audios/suelta/a"])
        self.assertEqual(r, {"revisadas": 9, "borradas": 3, "conservadas_vencidas": 2})
        self.assertEqual(b.d["tareas"], DATOS["tareas"])
        self.assertEqual(b.d["audios2"], DATOS["audios2"])
        self.assertFalse(b.bajo_voz, "nunca debe descargar la voz")
        self.assertEqual(ca.caducar(b, AHORA)["borradas"], 0)

    def test_simular_no_borra(self):
        b = BaseFalsa(DATOS)
        self.assertEqual(ca.caducar(b, AHORA, simular=True)["borradas"], 3)
        self.assertEqual(b.d, DATOS)

    def test_cuenta_igual_que_borra(self):
        self.assertEqual(ca.contar_vencidas(DATOS, AHORA, ca.DIAS), 3)
        self.assertEqual(ca.contar_vencidas(None, AHORA, ca.DIAS), 0)


class Alerta(unittest.TestCase):
    def man(self, n, vencen=None):
        m = {"resumen": {"audios": {"hijos": n, "nietos": n}} if n else {}}
        return m if vencen is None else {**m, "audios_por_vencer": vencen}

    def test_el_borrado_previsto_no_alarma(self):
        self.assertEqual(respaldo.caidas(self.man(4), self.man(10, 6)), [])
        self.assertEqual(respaldo.caidas(self.man(0), self.man(6, 6)), [])

    def test_una_perdida_real_si_alarma(self):
        self.assertTrue(respaldo.caidas(self.man(4), self.man(20, 6)))
        self.assertTrue(respaldo.caidas(self.man(0), self.man(12, 6)))
        self.assertTrue(respaldo.caidas(self.man(4), self.man(20)))
