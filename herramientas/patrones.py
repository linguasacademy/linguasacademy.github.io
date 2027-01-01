#!/usr/bin/env python3
"""Comprueba que las respuestas correctas no sigan patrones que el estudiante aprenda a adivinar.

Regla de Arley (20-dic-2026): en tableros y prácticas la correcta no puede delatarse
por su posición (siempre la misma, o alternando) ni por ser la opción más larga o completa.

Uso:
  python3 herramientas/patrones.py tablero.html [otro.html …]   # revisa tableros sin cifrar
También lo llaman tablero.py agregar (antes de cifrar) e indice_practica.py (para practica/datos).

Qué marca como error:
  · Larga: la correcta tiene 3 palabras o más y es ≥25 % y ≥6 caracteres más larga que el
    distractor más largo. (Las elecciones de una o dos palabras, como «piso / apartamento», no cuentan.)
  · Larga, en la práctica: además, si alguna opción es una frase (2 palabras o más), la correcta no puede ser
    ≥20 % y ≥4 caracteres más larga que todas las demás. Las palabras sueltas quedan fuera: «quedarme / irme» o
    «hizo / hacen / hicieron» se eligen por la forma, y alargar un distractor a la fuerza lo volvería artificial.
  · Posición (solo tableros; la práctica ya baraja sus opciones al pintarlas): dentro de un ejercicio
    con 4 grupos o más, la correcta queda 3 veces seguidas en el mismo sitio, o alterna sin falta
    (1.ª, 2.ª, 1.ª, 2.ª…). Vale también para sí/no, bien/mal y demás categorías.
  · Sí/no de la práctica: con 3 ítems «vf» o más, todos con la misma respuesta.
"""
from __future__ import annotations

import html
import itertools
import re
import sys
from pathlib import Path

BOTON = re.compile(r'<button\b[^>]*\bclass="op\b[^"]*"[^>]*>.*?</button>', re.S)
GRUPO = re.compile(r'data-g="([^"]+)"')


def _txt(s: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s))).strip()


def es_larga(ok: str, malas: list[str]) -> bool:
    if not malas or len(ok.split()) < 3:
        return False
    mx = max(len(m) for m in malas)
    return len(ok) >= 1.25 * mx and len(ok) - mx >= 6


def es_larga_practica(ok: str, malas: list[str]) -> bool:
    """Umbral más fino que el de los tableros: atrapa «mi abuela / mí» y «ya tiene dueño nuevo / nadie lo quiere»."""
    if not malas or max(len(x.split()) for x in [ok, *malas]) < 2:
        return False
    mx = max(len(m) for m in malas)
    return len(ok) >= 1.2 * mx and len(ok) - mx >= 4


def secuencia_mala(sq: list[int], k: int) -> str:
    if len(sq) < 4:
        return ""
    if max(len(list(g)) for _, g in itertools.groupby(sq)) >= 3:
        return "3 veces seguidas en el mismo sitio"
    if k == 2 and all(a != b for a, b in zip(sq, sq[1:])):
        return "alterna 1.ª/2.ª sin falta"
    return ""


def _grupos(frag: str):
    """Grupos de botones .op seguidos con el mismo data-g y una sola correcta, en orden."""
    out, cur = [], None
    for m in BOTON.finditer(frag):
        b = m.group(0)
        g = GRUPO.search(b)
        g = g.group(1) if g else None
        if cur and cur["g"] == g:
            cur["b"].append(b)
        else:
            cur = {"g": g, "b": [b]}
            out.append(cur)
    res = []
    for c in out:
        oks = [i for i, b in enumerate(c["b"]) if "data-ok" in b]
        if c["g"] and len(c["b"]) >= 2 and len(oks) == 1:
            res.append((c["g"], oks[0], [_txt(b) for b in c["b"]]))
    return res


def revisar_fragmento(frag: str, donde: str) -> list[str]:
    err = []
    grupos = _grupos(frag)
    # rótulos de categoría (V / F / no lo dice, bien / mal / más o menos…): el mismo juego de opciones en 3 grupos o más
    juegos: dict[tuple, int] = {}
    for g, k, ops in grupos:
        juegos[tuple(sorted(ops))] = juegos.get(tuple(sorted(ops)), 0) + 1
    for g, k, ops in grupos:
        if juegos[tuple(sorted(ops))] >= 3:
            continue
        if es_larga(ops[k], [o for i, o in enumerate(ops) if i != k]):
            err.append(f"{donde} {g}: la correcta es mucho más larga que las otras («{ops[k]}»)")
    ejercicios: dict[tuple[str, int], list[int]] = {}
    for g, k, ops in grupos:
        pref = re.match(r"[A-Za-z_-]*", g).group(0)
        ejercicios.setdefault((pref, len(ops)), []).append(k)
    for (pref, n), sq in ejercicios.items():
        motivo = secuencia_mala(sq, n)
        if motivo:
            err.append(f"{donde} ejercicio «{pref}…»: la correcta {motivo} {[i + 1 for i in sq]}")
    return err


def revisar_tablero(texto: str, nombre: str = "tablero") -> list[str]:
    texto = re.sub(r"<style.*?</style>|<script.*?</script>", "", texto, flags=re.S)
    err = []
    for m in re.finditer(r'data-(en|pt)="([^"]*&lt;button[^"]*)"', texto):
        err += revisar_fragmento(html.unescape(m.group(2)), f"{nombre} [{m.group(1).upper()}]")
    visible = re.sub(r'data-(en|pt)="[^"]*"', "", texto)
    for i, doble in enumerate(re.split(r'<section\b[^>]*class="doble', visible)[1:], 1):
        err += revisar_fragmento(doble, f"{nombre} doble {i}")
    return err


def _t(v) -> str:
    if isinstance(v, dict):
        v = v.get("es") or next(iter(v.values()), "")
    return str(v or "")


def revisar_practica(d: dict) -> list[str]:
    err, vf = [], []
    for ei, e in enumerate(d.get("ejercicios") or []):
        if not isinstance(e, dict):
            continue
        for ii, it in enumerate(e.get("items") or []):
            if not isinstance(it, dict):
                continue
            tipo = it.get("tipo") or e.get("tipo")
            if tipo == "vf" and it.get("k") in (0, 1):
                vf.append(it["k"])
            o, k = it.get("o"), it.get("k")
            if isinstance(o, list) and isinstance(k, int) and 0 <= k < len(o) and tipo != "foto":
                ops = [_t(x) for x in o]
                malas = [x for i, x in enumerate(ops) if i != k]
                if es_larga(ops[k], malas) or es_larga_practica(ops[k], malas):
                    err.append(f"ejercicios[{ei}].items[{ii}]: la correcta es mucho más larga que las otras («{ops[k]}»)")
    if len(vf) >= 3 and len(set(vf)) == 1:
        err.append(f"los {len(vf)} ítems vf tienen la misma respuesta («{'sí' if vf[0] == 0 else 'no'}»): equilibra sí y no")
    return err


def main(argv: list[str]) -> int:
    if not argv:
        print(__doc__)
        return 2
    total = 0
    for a in argv:
        p = Path(a)
        err = revisar_tablero(p.read_text(encoding="utf-8"), p.stem)
        for e in err:
            print("  -", e)
        total += len(err)
        print(f"{p.name}: {'sin patrones' if not err else str(len(err)) + ' aviso(s)'}")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
