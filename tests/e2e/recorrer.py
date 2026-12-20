"""Recorre cualquier práctica hasta el reto sin conocer sus datos (sirve para todos los tipos de «mezcla»).

Cada ítem se cierra por la vía que la propia práctica ofrece: dos respuestas erradas muestran la solución y el
botón «Siguiente». En «empareja» une las parejas por su data-i. Devuelve cuántas pantallas recorrió.
"""
from __future__ import annotations

PASO = """() => {
  const vis = el => el && el.checkVisibility({ visibilityProperty: true }) && !el.disabled;
  const q = s => [...document.querySelectorAll(s)].find(vis);
  const sig = q("[data-accion='siguiente']"); if (sig) { sig.click(); return 'siguiente'; }
  const izq = q(".pr-parejas__col:not(.pr-parejas__col--der) .pr-par:not([disabled])");
  if (izq) { izq.click(); const d = q(`.pr-par--der[data-i='${izq.dataset.i}']`); if (d) d.click(); return 'par'; }
  const op = q('.pr-op:not(.es-mal):not([aria-disabled=true])'); if (op) { op.click(); return 'op'; }
  const campo = q('.pr-campo, .pr-texto-item');
  if (campo) { campo.value = 'zzz'; campo.dispatchEvent(new Event('input', { bubbles: true }));
    const b = q("[data-accion='comprobar']") || q('.pr-acciones--item .pb--main') || q('.pb--main'); if (b) b.click(); return 'campo'; }
  const ficha = q('.pr-banco .pr-ficha'); if (ficha) { ficha.click(); return 'ficha'; }
  const comp = q("[data-accion='comprobar']"); if (comp) { comp.click(); return 'comprobar'; }
  return '';
}"""


def recorrer(page, limite=900):
    n = 0
    while page.locator(".pr-practica").get_attribute("data-fase") == "ej":
        r = page.evaluate(PASO)
        assert r, "pantalla de ejercicio sin nada que pulsar: " + page.locator(".pr-fase").inner_text()[:200]
        n += 1
        assert n < limite, "la práctica no termina"
        page.wait_for_timeout(15)
    return n
