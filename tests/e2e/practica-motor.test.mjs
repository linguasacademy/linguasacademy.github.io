/**
 * Práctica autónoma: comparación de respuestas (tildes, mayúsculas, signos), conteo del reto,
 * contrato de practica/datos (indice_practica.py) y recorrido en Chrome (practica_navegador.py).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';

const REPO = path.resolve(import.meta.dirname, '..', '..');

function cargarMotor() {
  const window = { localStorage: { getItem() { return null; }, setItem() {} }, navigator: { language: 'en-US' } };
  const document = { readyState: 'complete', getElementById: () => null, documentElement: {}, addEventListener() {} };
  window.document = document;
  vm.runInNewContext(fs.readFileSync(path.join(REPO, 'assets/practica.js'), 'utf8'), { window, document, URLSearchParams, setTimeout, Promise });
  return window.LinguasPractica;
}

test('comparar: mayúsculas, espacios y signos no cuentan', () => {
  const M = cargarMotor();
  assert.equal(M.comparar('  SE   LLAMA ', ['se llama']).ok, true);
  assert.equal(M.comparar('¿Tengo ocho años?', ['Tengo ocho años.']).ok, true);
  assert.equal(M.comparar('tiene', ['tengo']).ok, false);
  assert.equal(M.comparar('', ['tengo']).vacio, true);
});

test('comparar: solo falta la tilde → correcto con aviso de la palabra', () => {
  const M = cargarMotor();
  const r = M.comparar('Esta es mi mama', ['Esta es mi mamá.']);
  assert.equal(r.ok, true);
  assert.deepEqual([...r.tilde], ['mamá']);
  const r2 = M.comparar('trabajaria', ['trabajaría']);
  assert.deepEqual([r2.ok, [...r2.tilde]], [true, ['trabajaría']]);
  assert.equal(M.comparar('está', ['está']).tilde.length, 0);
});

test('comparar: la ñ no es una tilde', () => {
  const M = cargarMotor();
  assert.equal(M.comparar('ano', ['año']).ok, false);
});

test('comparar: acepta cualquiera de las respuestas de k', () => {
  const M = cargarMotor();
  assert.equal(M.comparar('fuese', ['fuera', 'fuese']).ok, true);
  assert.equal(M.comparar('fuese', ['fuera', 'fuese']).correcta, 'fuese');
});

/* en portugués: abre la práctica pt- en el motor para que la lengua meta sea pt */
const src = () => fs.readFileSync(path.join(REPO, 'assets/practica.js'), 'utf8');

test('portugués: la tilde nasal que falta se acepta con aviso, y el español no cambia', () => {
  const window = { localStorage: { getItem() { return null; }, setItem() {} }, navigator: { language: 'es-CO' } };
  const document = { readyState: 'complete', getElementById: () => null, documentElement: {}, addEventListener() {} };
  window.document = document;
  const js = src().replace(/function lenguaMeta\(\) \{[^\n]*?\}/, "function lenguaMeta() { return 'pt'; }");
  assert.notEqual(js, src());
  vm.runInNewContext(js, { window, document, URLSearchParams, setTimeout, Promise });
  const M = window.LinguasPractica;
  const r = M.comparar('Eles sao da Bahia', ['Eles são da Bahia.']);
  assert.deepEqual([r.ok, [...r.tilde]], [true, ['são']]);
  assert.equal(M.comparar('Eles são do Bahia', ['Eles são da Bahia.']).ok, false);
});

test('contar: frases y palabras del reto', () => {
  const M = cargarMotor();
  assert.equal(M.contar('Este es mi papá. Se llama Pedro! Tiene años', 'frases'), 3);
  assert.equal(M.contar('  ', 'frases'), 0);
  assert.equal(M.contar('Si tuviera tiempo, viajaría — mucho.', 'palabras'), 5);
});

test('contar (AUD4-23): miles, decimales, abreviaturas y puntos suspensivos no parten la oración', () => {
  const M = cargarMotor();
  const F = (s) => M.contar(s, 'frases');
  assert.equal(F('Tengo 10.000 pesos.'), 1);                       // comprobación obligatoria del auditor
  assert.equal(F('Tengo 10.000 pesos. Quiero un café.'), 2);
  assert.equal(F('Cuesta 3,5 dólares. ¡Qué caro!'), 2);
  assert.equal(F('El Sr. Gómez llega a las 8 a. m. Luego come.'), 2);
  assert.equal(F('Llego a las 8 a. m. y como.'), 1);
  assert.equal(F('Compré pan, leche, etc. y volví.'), 1);
  assert.equal(F('Compré pan, leche, etc. Después volví.'), 2);
  assert.equal(F('Vivo en EE. UU. desde 2020.'), 1);
  assert.equal(F('Por ejemplo, p. ej. el pan. Bien.'), 2);
  assert.equal(F('Quiero… un café, por favor.'), 1);
  assert.equal(F('No sé... Tal vez mañana.'), 2);
  assert.equal(F('Leí a J. K. Rowling. Me gustó.'), 2);
  assert.equal(F('Dije que no. Luego me fui.'), 2);
  assert.equal(M.contar('Tengo 10.000 pesos.', 'palabras'), 3);
});

test('txt: texto T en la lengua de apoyo con caída a es', () => {
  const M = cargarMotor();
  assert.equal(M.txt('hola'), 'hola');
  assert.equal(M.txt({ es: 'a', en: 'b' }, 'pt'), 'a');
  assert.equal(M.txt({ en: 'b', pt: 'c' }, 'pt'), 'c');
});

test('practica/datos cumple el contrato e indice.js está al día', () => {
  const r = spawnSync('python3', [path.join(REPO, 'herramientas/indice_practica.py'), '--comprobar'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr + r.stdout);
});

test('indice_practica.validar detecta errores del contrato con mensajes claros', () => {
  const py = `
import json, sys
sys.path.insert(0, ${JSON.stringify(path.join(REPO, 'herramientas'))})
from indice_practica import validar
mal = {"tematica": "nada", "objetivo": {"fr": "x"}, "repaso": [],
       "ejercicios": [{"tipo": "elige", "consigna": "x", "items": [{"p": "sin hueco", "o": ["a", "b"], "k": 2, "e": "y"}]},
                      {"tipo": "completa", "consigna": "x", "items": [{"p": "a ___", "k": [], "e": "y"}]},
                      {"tipo": "otro"}],
       "reto": {"consigna": "x", "ruta": ["a"], "lista": ["b"], "min": 4, "max": 2, "unidad": "lineas"}}
err, av = validar("a1-x", mal, {"familia"}, "A1")
print(json.dumps(err, ensure_ascii=False))`;
  const r = spawnSync('python3', ['-c', py], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const err = JSON.parse(r.stdout).join('\n');
  for (const frag of ['tematica', 'objetivo', 'repaso', '«p» debe ser un string con ___', '«k» = 2 fuera de rango', '«k» debe ser una lista', "tipo 'otro'", 'reto.min', 'reto.unidad']) {
    assert.ok(err.includes(frag), `falta «${frag}» en:\n${err}`);
  }
});

test('estudiantes.html: carga el motor y no es un tablero', () => {
  const html = fs.readFileSync(path.join(REPO, 'estudiantes.html'), 'utf8');
  for (const src of ['assets/catalogo.js', 'practica/temas.js', 'practica/indice.js', 'assets/practica.js', 'assets/practica.css']) assert.ok(html.includes(src), src);
  assert.ok(!html.includes('assets/abrir.js'));
  assert.ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html + fs.readFileSync(path.join(REPO, 'assets/practica.js'), 'utf8')), 'sin emoticones');
});

test('recorrido en Chrome headless (es/en/pt, 1366×800 y 390×844)', { timeout: 600000 }, (t) => {
  const r = spawnSync('python3', [path.join(REPO, 'tests/e2e/practica_navegador.py')], { encoding: 'utf8', timeout: 590000 });
  if (r.status === 77) { t.skip((r.stdout || '').trim()); return; }
  assert.equal(r.status, 0, (r.stdout || '') + (r.stderr || ''));
});

test('AUD3-02: explicación según el tipo de error', () => {
  const M = cargarMotor();
  const d = (r, k) => M.diagnosticar(r, { k }, '');
  assert.match(d('Tengo empanadas hoy', '¿Tiene empanadas hoy?'), /verb form «Tengo»/);
  assert.match(d('Quieres un tinto', 'Quiero un tinto'), /verb form «Quieres»/);
  assert.match(d('Hablas español', 'Hablo español'), /verb form/);
  assert.match(d('Es un casa bonita', 'Es una casa bonita'), /gender of «un»/);
  assert.match(d('la camisa rojo', 'la camisa roja'), /gender of «rojo»/);
  assert.match(d('Tengo dos hermano', 'Tengo dos hermanos'), /number of «hermano»/);
  assert.match(d('Voy en Bogotá', 'Voy a Bogotá'), /preposition «en»/);
  assert.match(d('Bogotá voy a', 'Voy a Bogotá'), /right words, but not in the right order/, 'AUD5-18: el orden se clasifica');
  assert.equal(d('Quiero agua', 'Quiero un tinto'), '', 'otra frase no se clasifica');
  /* lo que diga el ítem manda (falsos amigos, registro, casos concretos) */
  const it = { k: '¿Tiene empanadas hoy?', err: [{ si: 'tengo', t: { es: 'x', en: 'Since you are asking the waiter, use ¿Tiene…?', pt: 'y' } }] };
  assert.match(M.diagnosticar('Tengo empanadas hoy', it, ''), /asking the waiter/);
  /* opción de elegir: k es un índice, se compara con la correcta */
  assert.match(M.diagnosticar('Quieres', { k: 0 }, 'Quiero'), /verb form/);
});

test('pistas (AUD4-21): ninguna pista contiene la respuesta entera', () => {
  const dir = path.join(REPO, 'practica', 'datos');
  const ctx = { window: {} }; vm.createContext(ctx);
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.js')) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
  const N = (s) => ' ' + String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿?¡!.,;:«»"…()]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const malas = [];
  for (const [n, d] of Object.entries(ctx.window.PRACTICA)) (d.ejercicios || []).forEach((e, ej) => (e.items || []).forEach((it, i) => {
    if (!it.h) return;
    const hs = typeof it.h === 'string' ? [it.h] : Object.values(it.h);
    const ks = Array.isArray(it.o) && typeof it.k === 'number' ? [typeof it.o[it.k] === 'string' ? it.o[it.k] : ''] : [].concat(it.k);
    for (const k of ks) { const nk = N(k); if (nk.trim().length < 2) continue;
      if (hs.some((h) => N(h).includes(nk))) malas.push(`${n} ejercicio ${ej + 1} ítem ${i}: ${k}`); }
  }));
  assert.deepEqual(malas, [], 'pistas que dan la respuesta:\n' + malas.join('\n'));
});

/* Arley 21-dic-2026 («aplica lo de los ejercicios»): en «ordena» con pista arriba (pista: "e") y palabras trampa (x),
   la pista que se ve (p, o la explicación si no hay p) no nombra la forma correcta que compite con una trampa
   (p. ej. «duelen» frente a «duele»). Se busca, en las tres lenguas, cada palabra de la respuesta que comparte
   comienzo (3 letras o más) con una trampa. */
test('pistas de ordenar: no nombran la forma que compite con una trampa', () => {
  const dir = path.join(REPO, 'practica', 'datos');
  const ctx = { window: {} }; vm.createContext(ctx);
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.js')) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
  const N = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ]+/g, ' ').trim();
  const pref = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; };
  const malas = []; let vistos = 0;
  for (const [n, d] of Object.entries(ctx.window.PRACTICA)) (d.ejercicios || []).forEach((e, ej) => (e.items || []).forEach((it, i) => {
    if (it.tipo !== 'ordena' || it.pista !== 'e' || !(it.x || []).length) return;
    vistos++;
    const pista = it.p || it.e; const hs = typeof pista === 'string' ? [pista] : Object.values(pista);
    const xs = it.x.map(N);
    const k = N([].concat(it.k)[0]).split(' ').filter((w) => w.length >= 4 && xs.some((x) => x !== w && pref(x, w) >= 3));
    for (const h of hs) { const hw = ' ' + N(h) + ' '; for (const w of k) if (hw.includes(' ' + w + ' ')) malas.push(`${n} ej ${ej + 1} ítem ${i}: «${w}» en «${h}»`); }
  }));
  assert.ok(vistos >= 50, 'se esperaban ~51 ítems con trampas, hubo ' + vistos);
  assert.deepEqual(malas, [], 'pistas que nombran la forma correcta:\n' + malas.join('\n'));
});

/* AUD5-16 (quinta auditoría): lo que el estudiante VE antes de responder no contiene la respuesta entera.
   Se reúne, por ítem y por lengua (ES/EN/PT), cada texto visible antes de responder:
     - la pista del botón «Pista» (h);
     - en «ordena» con pista arriba (pista: "e"), la pista propia (p) o, si no hay, la explicación (e);
     - en los antiguos «escucha», la explicación (e) que se muestra arriba.
   Se compara con cada respuesta aceptada de k (todas las alternativas; en «elige», la opción correcta), sin
   mayúsculas, tildes ni signos. Vale para ítems con y sin palabras trampa. */
test('AUD5-16: ningún texto visible antes de responder contiene una respuesta aceptada', () => {
  const dir = path.join(REPO, 'practica', 'datos');
  const ctx = { window: {} }; vm.createContext(ctx);
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.js')) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
  const N = (s) => ' ' + String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñç0-9]+/g, ' ').trim() + ' ';
  const lenguas = (v) => v == null ? [] : typeof v === 'string' ? [['es', v]] : Object.entries(v);
  const malas = []; const cuenta = { h: 0, p: 0, e: 0, conTrampa: 0, sinTrampa: 0 };
  for (const [n, d] of Object.entries(ctx.window.PRACTICA)) (d.ejercicios || []).forEach((e, ej) => (e.items || [e]).forEach((it, i) => {
    const tipo = it.tipo || e.tipo;
    const vistos = [];
    if (it.h) { cuenta.h++; vistos.push(...lenguas(it.h).map(([l, s]) => ['h', l, s])); }
    if (tipo === 'ordena' && it.pista === 'e') {
      if (it.p) cuenta.p++; else cuenta.e++;
      (it.x || []).length ? cuenta.conTrampa++ : cuenta.sinTrampa++;
      vistos.push(...lenguas(it.p || it.e).map(([l, s]) => [it.p ? 'p' : 'e', l, s]));
    }
    if (tipo === 'escucha' && it.e) vistos.push(...lenguas(it.e).map(([l, s]) => ['e', l, s]));
    if (!vistos.length) return;
    const ks = Array.isArray(it.o) && typeof it.k === 'number' ? [typeof it.o[it.k] === 'string' ? it.o[it.k] : ''] : [].concat(it.k).filter((k) => typeof k === 'string');
    for (const k of ks) { const nk = N(k); if (nk.trim().length < 2) continue;
      for (const [campo, l, s] of vistos) if (N(s).includes(nk)) malas.push(`${n} ej ${ej + 1} ítem ${i + 1} [${campo}/${l}]: «${k}» en «${s}»`); }
  }));
  assert.ok(cuenta.conTrampa >= 50 && cuenta.sinTrampa >= 70, 'cobertura inesperada: ' + JSON.stringify(cuenta));
  assert.ok(cuenta.h > 0 && cuenta.p >= 44, 'cobertura de h/p: ' + JSON.stringify(cuenta));
  assert.deepEqual(malas, [], 'textos visibles que dan la respuesta:\n' + malas.join('\n'));
});

test('AUD5-16: la comparación ignora signos y mayúsculas (control de la propia prueba)', () => {
  const N = (s) => ' ' + String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñç0-9]+/g, ' ').trim() + ' ';
  assert.ok(N('Sorpresa: «¡No me digas!».').includes(N('¡No me digas!')));
  assert.ok(N('SURPRISE — no me DIGAS').includes(N('No me digas')));
  assert.ok(!N('Reacciona con sorpresa ante una noticia inesperada.').includes(N('No me digas')));
});

/* 22-dic (prueba con estudiante ficticio): en un ítem de elegir, la opción equivocada ya viene bien escrita; el aviso
   no puede decir que tiene un error de letras aunque se parezca a la correcta («Cuándo» / «Cuánto»). */
test('elegir: una opción parecida a la correcta no es un error de ortografía', () => {
  const M = cargarMotor();
  const it = { tipo: 'dialogo', o: ['Cuánto', 'Cuándo', 'Cuál'], k: 0 };
  const aviso = M.diagnosticar('Cuándo', it, 'Cuánto');
  assert.doesNotMatch(aviso, /spelling/);
  assert.match(aviso, /«Cuándo» is not the word/);
  /* escrita a mano, la misma diferencia sí es de letras */
  assert.match(M.diagnosticar('Cuándo', { k: ['Cuánto'] }, ''), /spelling of «Cuándo»/);
});

/* AUD5-18 (quinta auditoría): la retroalimentación distingue los tipos de error sin dar la respuesta, y una respuesta
   válida no se castiga por signos, mayúsculas ni tildes (las tildes se aceptan con aviso). */
test('AUD5-18: tipos de error y diferencias irrelevantes', () => {
  const M = cargarMotor();
  const d = (r, k) => M.diagnosticar(r, { k }, '');
  assert.match(d('El gato está debajo de la mesa', 'El gato está debajo de la mesa'), /^$/);
  assert.match(d('Tengo empanadas hoy', '¿Tiene empanadas hoy?'), /verb form/, 'conjugación');
  assert.match(d('Es un casa bonita', 'Es una casa bonita'), /gender/, 'género');
  assert.match(d('Tengo dos hermano', 'Tengo dos hermanos'), /number/, 'número');
  assert.match(d('Voy en Bogotá', 'Voy a Bogotá'), /preposition/, 'preposición');
  assert.match(d('La reunión ya había terminao', 'La reunión ya había terminado'), /spelling of «terminao»/, 'ortografía');
  assert.match(d('Me duele la cabesa', 'Me duele la cabeza'), /spelling of «cabesa»/, 'ortografía corta');
  assert.match(d('Me duele la pierna', 'Me duele la cabeza'), /«pierna» is not the word/, 'vocabulario');
  assert.match(d('la mesa está encima de El gato', 'El gato está encima de la mesa'), /not in the right order/, 'orden');
  assert.match(d('Me duele cabeza', 'Me duele la cabeza'), /word is missing/, 'omisión');
  assert.match(d('Me duele mucho la la cabeza', 'Me duele mucho la cabeza'), /one word too many: «la»/, 'palabra de más');
  assert.match(d('Si lo hubiera sabido', 'Si lo hubiera sabido, habría venido'), /incomplete/, 'incompleta');
  /* ninguno de estos mensajes contiene la respuesta correcta entera */
  for (const [r, k] of [['Me duele cabeza', 'Me duele la cabeza'], ['Si lo hubiera sabido', 'Si lo hubiera sabido, habría venido'], ['la mesa está encima de El gato', 'El gato está encima de la mesa']]) assert.ok(!d(r, k).toLowerCase().includes(k.toLowerCase()));
  /* diferencias irrelevantes: signos y mayúsculas no cuentan; la tilde se acepta con aviso */
  assert.equal(M.comparar('no me digas', ['¡No me digas!']).ok, true);
  assert.equal(M.comparar('¿¿Dónde está el gato??', ['¿Dónde está el gato?']).ok, true);
  const t = M.comparar('Donde esta el gato', ['¿Dónde está el gato?']);
  assert.equal(t.ok, true); assert.equal(JSON.stringify(t.tilde), JSON.stringify(['dónde', 'está']));
});

/* AUD5-19 (quinta auditoría): la interfaz de la práctica y los datos tienen las tres lenguas completas. Los textos
   iguales en ES y EN/PT solo pueden ser contenido en la lengua meta (opciones, ejemplos, fórmulas), no instrucciones. */
test('AUD5-19: interfaz y datos completos en ES/EN/PT', () => {
  const src = fs.readFileSync(path.join(REPO, 'assets/practica.js'), 'utf8');
  const i = src.indexOf('var TX = {'); let d = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (!d) { j = k; break; } } }
  const TX = vm.runInNewContext('(' + src.slice(src.indexOf('{', i), j + 1) + ')');
  for (const l of ['en', 'pt']) {
    assert.deepEqual(Object.keys(TX[l]).sort(), Object.keys(TX.es).sort(), 'claves de la interfaz en ' + l);
    for (const [k, v] of Object.entries(TX[l])) assert.ok(String(v).trim(), `texto vacío ${l}.${k}`);
  }
  const ctx = { window: {} }; vm.createContext(ctx);
  const dir = path.join(REPO, 'practica', 'datos');
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.js')) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
  const faltan = []; let n = 0;
  const walk = (o, ruta) => { if (!o || typeof o !== 'object') return;
    if (typeof o.es === 'string' && ('en' in o || 'pt' in o)) { n++; for (const l of ['en', 'pt']) if (typeof o[l] !== 'string' || !o[l].trim()) faltan.push(ruta + ' ' + l); return; }
    for (const [k, v] of Object.entries(o)) walk(v, ruta + '.' + k); };
  for (const [k, dd] of Object.entries(ctx.window.PRACTICA)) walk(dd, k);
  assert.ok(n > 1500, 'textos en tres lenguas: ' + n);
  assert.deepEqual(faltan, []);
});

test('sexta auditoría (6.1): ninguna «mezcla» deja más de 3 pantallas del mismo tipo seguidas', () => {
  const M = cargarMotor();
  const dir = path.join(REPO, 'practica/datos');
  const racha = (ts) => { let mx = ts.length ? 1 : 0, c = 1; for (let i = 1; i < ts.length; i++) { if (ts[i] === ts[i - 1]) { c++; mx = Math.max(mx, c); } else c = 1; } return mx; };
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js'))) {
    const w = {};
    vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { window: w });
    const nombre = f.replace(/\.js$/, '');
    const P = w.PRACTICA[nombre];
    P.ejercicios.forEach((e, ej) => {
      if (e.tipo !== 'mezcla') return;
      const tipos = e.items.map((it) => it.tipo || 'elige');
      // el orden escrito en el archivo (el que se ve con fijo:true) ya cumple
      assert.ok(racha(tipos) <= 3, `${nombre} ejercicio ${ej + 1}: orden escrito con ${racha(tipos)} del mismo tipo seguidos`);
      // y el orden barajado de cada intento también
      for (let sem = 0; sem < 25; sem++) {
        const o = M.ordenMezcla(e, e.items.length, nombre + '|' + ej + '|' + sem);
        assert.equal(JSON.stringify([...o].sort((a, b) => a - b)), JSON.stringify(e.items.map((_, i) => i)));
        const r = racha(o.map((i) => tipos[i]));
        assert.ok(r <= 3, `${nombre} ejercicio ${ej + 1}, intento ${sem}: ${r} del mismo tipo seguidos`);
      }
    });
  }
});
