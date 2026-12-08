"""Consignas en español o inglés (8 dic. 2026, pedido de Arley).

Paso 1 · lista de consignas del tablero (instr, para, pasos y TXT), para traducirlas:
    python3 poner-consignas.py lista originales/b1-tema.html > consignas-b1-tema.json
  Sale un JSON {"<consigna>": {"es": "", "en": ""}}: rellena la lengua que NO es la del original
  (y las dos si el original está en portugués). Las vacías o iguales al original se ignoran.

Paso 2 · meter las traducciones en el tablero (antes de cifrarlo con herramientas/tablero.py):
    python3 poner-consignas.py poner originales/b1-tema.html consignas-b1-tema.json --base es
  Añade <script id="laConsignas">window.LA_CONSIGNAS={base,t}</script> antes de vivo.js.
  assets/tablero-ajustes.js (v=8 o más) pinta el selector ES / EN (y PT si base=pt) en la barra.
"""
import json, os, re, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))

def consignas(html):
    out = subprocess.run(['node', os.path.join(AQUI, 'extraer-consignas.js'), html], capture_output=True, text=True, check=True).stdout
    return json.loads(out)['consignas']

def main(a):
    if len(a) >= 2 and a[0] == 'lista':
        print(json.dumps({s: {'es': '', 'en': ''} for s in consignas(a[1])}, ensure_ascii=False, indent=1))
        return 0
    if len(a) >= 5 and a[0] == 'poner' and a[3] == '--base' and a[4] in ('es', 'en', 'pt'):
        html, tr, base = a[1], json.load(open(a[2], encoding='utf8')), a[4]
        t = {}
        for s in consignas(html):
            v = {L: x for L, x in (tr.get(s) or {}).items() if L in ('es', 'en', 'pt') and x and x != s}
            if v: t[s] = v
            else: print('sin traducir:', s, file=sys.stderr)
        doc = open(html, encoding='utf8').read()
        doc = re.sub(r'<script id="laConsignas">.*?</script>\n?', '', doc, flags=re.S)
        js = json.dumps({'base': base, 't': t}, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
        i = doc.find('<script src="vivo.js"')
        if i < 0: i = doc.rfind('<script')
        doc = doc[:i] + f'<script id="laConsignas">window.LA_CONSIGNAS={js};</script>\n' + doc[i:]
        open(html, 'w', encoding='utf8').write(doc)
        print(f'{len(t)} consignas con traducción en {html}')
        return 0
    print(__doc__); return 2

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
