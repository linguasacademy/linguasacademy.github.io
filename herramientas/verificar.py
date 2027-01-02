#!/usr/bin/env python3
"""Verificación de integridad del repositorio Lingua's Academy."""

from __future__ import annotations

import html
import json
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# Páginas de la raíz que NO son tableros (lista explícita: cualquier otro .html
# de la raíz se trata como el cargador de un tablero).
NON_BOARD_HTML = {
    "index.html",
    "tableros.html",
    "entrar.html",
    "profesores.html",
    "practicar.html",
    "admin.html",
    "404.html",
    "muestra.html",
    "suscripcion.html",
    "extension.html",
    "estudiantes.html",
    "panel.html",
    "estilo.html",
    "privacidad.html",
}
BOARD_NAME_RE = re.compile(r"^(en-|pt-)?[abc][12]-[a-z0-9]+(-[a-z0-9]+)*$")
# Un cargador es pequeño y solo carga assets/abrir.js; un tablero original pesa
# decenas de KB. Si un .html de tablero no es un cargador, es un original en claro.
LOADER_MAX_BYTES = 8000
HTML_FILES_TO_CHECK = [
    "index.html",
    "tableros.html",
    "entrar.html",
    "profesores.html",
    "practicar.html",
    "admin.html",
    "404.html",
    "estudiantes.html",
    "panel.html",
    "privacidad.html",
    "suscripcion.html",
    "extension.html",
    "herramientas/cargador.html",
]
IGNORED_PREFIXES = ("http://", "https://", "mailto:", "tel:", "data:", "javascript:", "#")


class _RefParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        for name, value in attrs:
            if name in ("src", "href") and value is not None:
                self.refs.append((name, value.strip()))


def check_catalog_parity() -> list[str]:
    errors: list[str] = []
    catalog_path = ROOT / "assets" / "catalogo.js"
    if not catalog_path.is_file():
        return [f"No se encontró {catalog_path.relative_to(ROOT)}"]

    catalog_text = catalog_path.read_text(encoding="utf-8")
    catalog_files = re.findall(r'"archivo"\s*:\s*"([^"]+)"', catalog_text)

    seen: set[str] = set()
    duplicates: list[str] = []
    for f in catalog_files:
        if f in seen:
            duplicates.append(f)
        seen.add(f)
    if duplicates:
        errors.append(f"Entradas duplicadas en assets/catalogo.js: {sorted(set(duplicates))}")

    catalog_stems = {Path(f).stem for f in catalog_files}
    root_board_stems = {
        p.stem for p in ROOT.glob("*.html") if p.name not in NON_BOARD_HTML
    }
    bin_stems = {p.stem for p in (ROOT / "t").glob("*.bin")}

    if not (catalog_stems == root_board_stems == bin_stems):
        only_cat_vs_html = sorted(catalog_stems - root_board_stems)
        only_html_vs_cat = sorted(root_board_stems - catalog_stems)
        only_cat_vs_bin = sorted(catalog_stems - bin_stems)
        only_bin_vs_cat = sorted(bin_stems - catalog_stems)
        only_html_vs_bin = sorted(root_board_stems - bin_stems)
        only_bin_vs_html = sorted(bin_stems - root_board_stems)

        if only_cat_vs_html:
            errors.append(f"En catalogo.js pero falta <nombre>.html en raíz: {only_cat_vs_html}")
        if only_html_vs_cat:
            errors.append(f"Tablero .html en raíz pero falta en catalogo.js: {only_html_vs_cat}")
        if only_cat_vs_bin:
            errors.append(f"En catalogo.js pero falta t/<nombre>.bin: {only_cat_vs_bin}")
        if only_bin_vs_cat:
            errors.append(f"Archivo t/<nombre>.bin pero falta en catalogo.js: {only_bin_vs_cat}")
        if only_html_vs_bin:
            errors.append(f"Tablero .html en raíz pero falta t/<nombre>.bin: {only_html_vs_bin}")
        if only_bin_vs_html:
            errors.append(f"Archivo t/<nombre>.bin pero falta <nombre>.html en raíz: {only_bin_vs_html}")
    else:
        print(f"[OK] Paridad 1:1 verificada: {len(catalog_stems)} tableros (catalogo.js, *.html, t/*.bin)")

    return errors


def loader_esperado(texto: str) -> str:
    """El cargador que herramientas/cargador.html produce con el mismo título que `texto`."""
    m = re.search(r"<title>([^<]*)</title>", texto)
    titulo = html.unescape(m.group(1)) if m else ""
    plantilla = (ROOT / "herramientas" / "cargador.html").read_text(encoding="utf-8")
    return plantilla.replace("{{TITULO}}", html.escape(titulo, quote=True))


def check_loaders() -> list[str]:
    """Cada <nombre>.html de tablero en la raíz debe ser un cargador, nunca el original."""
    errors: list[str] = []
    boards = [p for p in ROOT.glob("*.html") if p.name not in NON_BOARD_HTML]
    for p in boards:
        text = p.read_text(encoding="utf-8", errors="replace")
        if not BOARD_NAME_RE.match(p.stem):
            errors.append(f"{p.name}: nombre de tablero no válido (o falta en NON_BOARD_HTML de verificar.py si no es un tablero)")
        if "assets/abrir.js" not in text or p.stat().st_size > LOADER_MAX_BYTES:
            errors.append(f"{p.name} no es un cargador: parece un tablero original en claro. No lo subas; usa herramientas/tablero.py agregar")
        elif text != loader_esperado(text):
            errors.append(f"{p.name}: el cargador no coincide con herramientas/cargador.html. Rehazlos con: python3 herramientas/tablero.py cargadores")
    if not errors:
        print(f"[OK] {len(boards)} cargadores de tablero (ningún original en claro en la raíz)")
    return errors


def check_pending() -> list[str]:
    """pendientes/ (sellos y borrados para el workflow «Tableros»)."""
    errors: list[str] = []
    catalog_text = (ROOT / "assets" / "catalogo.js").read_text(encoding="utf-8")
    catalog = {Path(f).stem for f in re.findall(r'"archivo"\s*:\s*"([^"]+)"', catalog_text)}

    pub = ROOT / "herramientas" / "sello_publico.pem"
    if not pub.is_file():
        errors.append("Falta herramientas/sello_publico.pem (clave pública de sellado)")
    elif "PRIVATE KEY" in pub.read_text(encoding="utf-8", errors="replace"):
        errors.append("herramientas/sello_publico.pem contiene una clave PRIVADA. Bórrala del repositorio y cambia el par de claves")

    pend = ROOT / "pendientes"
    n_sellos = 0
    borrar: list[str] = []
    if pend.is_dir():
        for p in sorted(pend.iterdir()):
            if p.name in (".gitkeep", "borrar.txt"):
                continue
            if p.suffix == ".sello":
                n_sellos += 1
                stem = p.name[: -len(".sello")]
                if not BOARD_NAME_RE.match(stem):
                    errors.append(f"pendientes/{p.name}: nombre de tablero no válido")
                elif not (ROOT / "t" / f"{stem}.bin").is_file():
                    errors.append(f"pendientes/{p.name}: falta t/{stem}.bin")
                try:
                    data = json.loads(p.read_text(encoding="utf-8"))
                    if data.get("nombre") != stem or data.get("alg") != "RSA-OAEP-256" or "clave" not in data:
                        errors.append(f"pendientes/{p.name}: formato de sello inesperado")
                except (json.JSONDecodeError, UnicodeDecodeError):
                    errors.append(f"pendientes/{p.name}: no es JSON válido")
            else:
                errors.append(f"pendientes/{p.name}: archivo no permitido (solo <nombre>.sello, borrar.txt y .gitkeep). "
                              "Nunca pongas aquí un original en claro")
        if (pend / "borrar.txt").is_file():
            borrar = [l.strip() for l in (pend / "borrar.txt").read_text(encoding="utf-8").splitlines()
                      if l.strip() and not l.startswith("#")]
            for b in borrar:
                if not BOARD_NAME_RE.match(b):
                    errors.append(f"pendientes/borrar.txt: nombre no válido {b!r}")
                elif b in catalog:
                    errors.append(f"pendientes/borrar.txt: {b} sigue en catalogo.js (no se puede borrar su clave)")

    if not errors:
        print(f"[OK] pendientes/ ({n_sellos} sellos, {len(borrar)} borrados)")
    return errors


def check_database_rules() -> list[str]:
    rules_path = ROOT / "database.rules.json"
    if not rules_path.is_file():
        return ["No se encontró database.rules.json"]
    try:
        json.loads(rules_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        return [f"JSON inválido en database.rules.json: {exc}"]
    print("[OK] database.rules.json es JSON válido")
    return []


def check_js_syntax() -> list[str]:
    node = shutil.which("node")
    if not node:
        print("[NOTA] node no encontrado en PATH; se omite comprobación de sintaxis JS")
        return []

    js_files = sorted(list(ROOT.glob("*.js")) + list((ROOT / "assets").rglob("*.js")) + list((ROOT / "practica").rglob("*.js")))
    errors: list[str] = []
    for js_file in js_files:
        proc = subprocess.run(
            [node, "--check", str(js_file)],
            capture_output=True,
            text=True,
        )
        if proc.returncode != 0:
            rel = js_file.relative_to(ROOT)
            detail = (proc.stderr or proc.stdout).strip()
            errors.append(f"Error de sintaxis JS en {rel}: {detail}")

    if not errors:
        print(f"[OK] Sintaxis JS válida en {len(js_files)} archivos")
    return errors


def check_html_refs() -> list[str]:
    errors: list[str] = []
    checked_refs = 0

    paginas = list(dict.fromkeys(HTML_FILES_TO_CHECK + sorted(p.name for p in ROOT.glob("*.html"))))
    for rel_html in paginas:
        html_path = ROOT / rel_html
        if not html_path.is_file():
            errors.append(f"No se encontró {rel_html}")
            continue

        parser = _RefParser()
        parser.feed(html_path.read_text(encoding="utf-8"))

        for attr, ref in parser.refs:
            if not ref or ref.startswith(IGNORED_PREFIXES):
                continue
            path_part = ref.split("#", 1)[0].split("?", 1)[0]
            if not path_part:
                continue

            if path_part == "/" or path_part == "./":
                target = ROOT
            elif path_part.startswith("/"):
                target = ROOT / path_part.lstrip("/")
            else:
                target = ROOT / path_part

            checked_refs += 1
            if not target.exists():
                errors.append(f"Referencia rota en {rel_html} ({attr}={ref!r}): no existe {target.relative_to(ROOT)}")

    if not errors:
        print(f"[OK] {checked_refs} referencias locales en {len(paginas)} HTMLs verificadas")
    return errors


def check_practica() -> list[str]:
    """practica/datos/*.js cumplen el contrato y practica/indice.js está al día (herramientas/indice_practica.py)."""
    if not (ROOT / "practica").is_dir():
        return []
    proc = subprocess.run([sys.executable, str(ROOT / "herramientas" / "indice_practica.py"), "--comprobar"],
                          capture_output=True, text=True)
    out = (proc.stdout or "").strip()
    if out:
        print(out)
    if proc.returncode != 0:
        return [l.strip(" -") for l in (proc.stderr or "").strip().splitlines() if l.strip() and not l.startswith("Errores")]
    return []


# ── Sexta auditoría (9.4): más comprobaciones automáticas ─────────────────────────────

HABILIDADES = {"interaccion-oral", "expresion-oral", "comprension-lectora", "comprension-oral", "expresion-escrita"}
NIVELES = {"A1", "A2", "B1", "B2", "C1", "C2"}
_NODE_DATOS = r"""
const fs = require('fs'), vm = require('vm');
const out = {};
function cargar(p, extra) { const w = {}; const d = { documentElement: { lang: '', classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, getAttribute() { return null; } },
  querySelectorAll: () => [], querySelector: () => null, getElementById: () => null, addEventListener() {}, readyState: 'complete', dispatchEvent() {} };
  const ctx = Object.assign({ window: w, document: d, localStorage: { getItem: () => null, setItem() {} }, navigator: { language: 'es' },
    location: { search: '', href: '' }, addEventListener() {}, setTimeout, URLSearchParams, CustomEvent: function () {} }, extra || {});
  w.localStorage = ctx.localStorage; w.navigator = ctx.navigator; w.location = ctx.location; w.document = d; w.addEventListener = function () {};
  vm.runInNewContext(fs.readFileSync(p, 'utf8'), ctx, { filename: p, timeout: 5000 }); return w; }
try { out.catalogo = cargar('assets/catalogo.js').CATALOGO; } catch (e) { out.catalogoError = String(e); }
try { out.indice = cargar('practica/indice.js').PRACTICA_INDICE; } catch (e) { out.indiceError = String(e); }
try { out.i18n = cargar('assets/i18n.js').I18N; } catch (e) { out.i18nError = String(e); }
process.stdout.write(JSON.stringify(out));
"""


def _datos_node() -> dict | None:
    node = shutil.which("node")
    if not node:
        return None
    proc = subprocess.run([node, "-e", _NODE_DATOS], capture_output=True, text=True, cwd=ROOT)
    if proc.returncode != 0:
        return {"error": (proc.stderr or proc.stdout).strip()}
    return json.loads(proc.stdout)


def check_inventario(datos: dict | None) -> list[str]:
    """Catálogo = prácticas (practica/datos) = practica/indice.js; sin ids ni títulos repetidos."""
    if datos is None:
        print("[NOTA] node no encontrado; se omite la comprobación del inventario")
        return []
    if datos.get("error") or datos.get("catalogoError") or datos.get("indiceError"):
        return [f"No se pudo leer el inventario: {datos.get('error') or datos.get('catalogoError') or datos.get('indiceError')}"]
    errores: list[str] = []
    cat = datos["catalogo"] or []
    tableros = [Path(t.get("archivo", "")).stem for t in cat]
    datos_dir = {p.stem for p in (ROOT / "practica" / "datos").glob("*.js")}
    indice = set(datos["indice"] or [])
    for nombre, falta in (("practica/datos/<nombre>.js", set(tableros) - datos_dir),
                          ("practica/indice.js", set(tableros) - indice)):
        if falta:
            errores.append(f"Tableros del catálogo sin su práctica en {nombre}: {sorted(falta)}")
    if datos_dir - set(tableros):
        errores.append(f"Prácticas sin tablero en el catálogo: {sorted(datos_dir - set(tableros))}")
    vistos: dict[tuple, str] = {}
    for t in cat:
        clave = (t.get("idioma"), (t.get("titulo") or "").strip().lower())
        if clave in vistos:
            errores.append(f"Título repetido en catalogo.js: «{t.get('titulo')}» ({vistos[clave]} y {t.get('archivo')})")
        vistos[clave] = t.get("archivo")
    if not errores:
        print(f"[OK] Inventario: {len(tableros)} tableros = {len(datos_dir)} prácticas = {len(indice)} en practica/indice.js, sin títulos repetidos")
    return errores


def check_fichas(datos: dict | None) -> list[str]:
    """Cada ficha del catálogo tiene lo que la plataforma muestra, y cada referencia autor/título, enlace y fecha."""
    if not datos or not datos.get("catalogo"):
        return []
    errores: list[str] = []
    for t in datos["catalogo"]:
        a = t.get("archivo", "?")
        for campo in ("titulo", "nivel", "habilidad", "objetivo", "foto", "fotoAlt", "nota", "notaEn", "notaPt"):
            if not str(t.get(campo) or "").strip():
                errores.append(f"{a}: falta «{campo}» en catalogo.js")
        if t.get("nivel") and t["nivel"] not in NIVELES:
            errores.append(f"{a}: nivel {t['nivel']!r} no válido")
        if t.get("habilidad") and t["habilidad"] not in HABILIDADES:
            errores.append(f"{a}: habilidad {t['habilidad']!r} no válida ({', '.join(sorted(HABILIDADES))})")
        for i, f in enumerate(t.get("fuentes") or []):
            texto, url, fecha = str(f.get("texto") or "").strip(), str(f.get("url") or "").strip(), str(f.get("fecha") or "").strip()
            if len(texto) < 12:
                errores.append(f"{a}: la referencia {i + 1} no dice autor/institución y título")
            if not url.startswith("https://"):
                errores.append(f"{a}: la referencia {i + 1} no tiene enlace https")
            if not re.match(r"^\d{4}(-\d{2}){0,2}", fecha):
                errores.append(f"{a}: la referencia {i + 1} no tiene fecha (de publicación o «(consulta)»)")
    if not errores:
        n = sum(len(t.get("fuentes") or []) for t in datos["catalogo"])
        print(f"[OK] Fichas del catálogo completas; {n} referencias con autor/título, enlace y fecha")
    return errores


def check_traducciones(datos: dict | None) -> list[str]:
    """assets/i18n.js: es, en y pt tienen las mismas claves, ninguna vacía en una sola lengua, y sus enlaces existen."""
    if not datos:
        return []
    if datos.get("i18nError"):
        return [f"No se pudo leer assets/i18n.js: {datos['i18nError']}"]
    D = datos.get("i18n") or {}
    errores: list[str] = []
    claves = {l: set(D.get(l) or {}) for l in ("es", "en", "pt")}
    for l in ("en", "pt"):
        faltan, sobran = sorted(claves["es"] - claves[l]), sorted(claves[l] - claves["es"])
        if faltan:
            errores.append(f"i18n.js: faltan en «{l}» {len(faltan)} textos: {faltan[:8]}")
        if sobran:
            errores.append(f"i18n.js: «{l}» tiene {len(sobran)} textos que no están en «es»: {sobran[:8]}")
    for k in sorted(claves["es"] & claves["en"] & claves["pt"]):
        vacias = [l for l in ("es", "en", "pt") if D[l][k] == ""]
        if vacias and len(vacias) < 3:
            errores.append(f"i18n.js: «{k}» está vacío solo en {vacias}")
    rotos = set()
    for l in ("es", "en", "pt"):
        for k, v in (D.get(l) or {}).items():
            for ref in re.findall(r'href=["\']([^"\']+)["\']', str(v)):
                if ref.startswith(IGNORED_PREFIXES):
                    continue
                destino = ref.split("#", 1)[0].split("?", 1)[0]
                if destino and not (ROOT / destino.lstrip("/")).exists():
                    rotos.add(f"{l}.{k} → {ref}")
    errores += [f"i18n.js: enlace roto {r}" for r in sorted(rotos)]
    if not errores:
        print(f"[OK] Traducciones completas: {len(claves['es'])} textos en es, en y pt; enlaces internos de los textos existen")
    return errores


def main() -> int:
    errors: list[str] = []
    errors.extend(check_catalog_parity())
    errors.extend(check_loaders())
    errors.extend(check_pending())
    errors.extend(check_database_rules())
    errors.extend(check_js_syntax())
    errors.extend(check_html_refs())
    errors.extend(check_practica())
    datos = _datos_node()
    errors.extend(check_inventario(datos))
    errors.extend(check_fichas(datos))
    errors.extend(check_traducciones(datos))

    if errors:
        print("\nErrores encontrados:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print("\nVerificación completada sin errores.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
