/**
 * M3: tableros.html Preply-Inspired Catalog & Card Upgrade
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createBrowserEnv, createFirebaseMock } from './helpers/dom-env.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');

function extractInlineScript(relPath) {
  const html = fs.readFileSync(path.join(REPO, relPath), 'utf8');
  const matches = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  let script = matches.map(m => m[1]).join('\n');
  /* el catálogo lleva su código en assets/tableros.js (antes iba dentro de la página) */
  if (relPath === 'tableros.html') script += '\n' + fs.readFileSync(path.join(REPO, 'assets/tableros.js'), 'utf8');
  return { html, script };
}

function flush(ms = 30) {
  return new Promise(r => setTimeout(r, ms));
}

/* El catálogo usa grupos de radio (nivel) y MutationObserver (repinta al cambiar <html lang>):
   el DOM simulado no los trae, así que se imitan aquí lo justo. */
function marcado(el) { return el.checked !== undefined ? !!el.checked : el.hasAttribute('checked'); }
function patchRadiosYObservador(env) {
  if (!env.window.Image) env.window.Image = class { constructor() { return env.document.createElement('img'); } };
  if (!env.window.MutationObserver) env.window.MutationObserver = class { observe() {} disconnect() {} takeRecords() { return []; } };
  const form = env.document.querySelector('[data-filtros]');
  if (!form) return;
  const base = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(form), 'elements')
    || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Object.getPrototypeOf(form)), 'elements');
  Object.defineProperty(form, 'elements', {
    configurable: true,
    get() {
      const p = base.get.call(form);
      const radios = [...form.querySelectorAll('input')].filter(el => el.getAttribute('type') === 'radio' && el.name);
      for (const name of new Set(radios.map(r => r.name))) {
        const grupo = radios.filter(r => r.name === name);
        p[name] = {
          get value() { const r = grupo.find(marcado); return r ? r.value || r.getAttribute('value') || '' : ''; },
          set value(v) { grupo.forEach(r => { r.checked = (r.getAttribute('value') || '') === String(v); }); }
        };
      }
      return p;
    }
  });
  const reset0 = form.reset ? form.reset.bind(form) : null;
  form.reset = () => {
    if (reset0) reset0();
    [...form.querySelectorAll('input')].forEach(el => {
      const t = el.getAttribute('type');
      if (t === 'radio' || t === 'checkbox') el.checked = el.hasAttribute('checked');
    });
  };
}

function patchTablerosDom(env) {
  patchRadiosYObservador(env);
  const { document, window } = env;
  class MockFormData {
    constructor(form) {
      this._entries = [];
      for (const el of form.querySelectorAll('input, select, textarea')) {
        if (!el.name) continue;
        if (el.getAttribute('type') === 'checkbox' && !el.checked) continue;
        if (el.getAttribute('type') === 'radio' && !marcado(el)) continue;
        this._entries.push([el.name, el.value || el.getAttribute('value') || '']);
      }
    }
    [Symbol.iterator]() { return this._entries[Symbol.iterator](); }
  }
  window.FormData = MockFormData;
  const tpl = document.getElementById('tpl-vacio');
  if (tpl && !tpl.content) {
    tpl.content = {
      cloneNode() {
        const w = document.createElement('div');
        w.innerHTML = tpl.innerHTML;
        return w;
      }
    };
  }
  const proto = Object.getPrototypeOf(document.body);
  if (!proto.append) {
    proto.append = function (...nodes) {
      for (const n of nodes) {
        if (typeof n === 'string') this.appendChild(document.createTextNode(n));
        else if (n) this.appendChild(n);
      }
    };
  }
  if (!proto.insertAdjacentHTML) {
    proto.insertAdjacentHTML = function (pos, html) {
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      const kids = [...tmp.childNodes];
      if (pos === 'beforeend') {
        for (const k of kids) this.appendChild(k);
      }
    };
  }
  if (!window.Event) {
    window.Event = class Event {
      constructor(type) { this.type = type; }
    };
  }
}

async function bootTableros(url = 'https://linguasacademy.github.io/tableros.html') {
  const { html, script } = extractInlineScript('tableros.html');
  const fbMock = createFirebaseMock({
    currentUser: { uid: 'profe1', isAnonymous: false, provider: 'password' },
    dbData: {
      profes: { profe1: { nombre: 'Ana García', correo: 'ana@x.com', estado: 'aprobado' } }
    }
  });
  const env = createBrowserEnv({
    url,
    html,
    firebaseMock: fbMock,
    preloadFirebase: true
  });
  patchTablerosDom(env);
  env.runFile('assets/catalogo.js');
  env.runFile('assets/site.js');
  env.runFile('assets/fb.js');
  env.runFile('assets/auth.js');
  env.runScript(script, 'tableros-inline.js');
  /* en CI la sesión puede confirmarse después de 40 ms: se espera a que el catálogo de PROFE esté pintado (máx. 5 s).
     Ojo: el visitante también tiene un botón .t__accion--abrir («Probar este tablero», .t__accion--probar); esperar
     solo esa clase devolvía el catálogo público y la prueba de «Para preparar la clase» veía 0 bloques (AUD3-07). */
  const listoProfe = () => !!env.document.querySelector('[data-lista] .t__accion--abrir')
    && !env.document.querySelector('[data-lista] .t__accion--probar');
  for (let i = 0; i < 100 && !listoProfe(); i++) await flush(50);
  assert.ok(listoProfe(), 'el catálogo de profe no se pintó');
  return env;
}

/* Catálogo actual (rediseño con fotos y suscripción): cada tablero es un <article class="t"> con foto de Unsplash,
   sello de nivel, etiquetas y acciones. Con sesión de profe aprobada: «Abrir»; sin sesión: vista previa y «Desbloquear».
   Los niveles van siempre de A1 a C2; los que aún no tienen tableros se ven como «pronto». */
async function bootPublico(url = 'https://linguasacademy.github.io/tableros.html') {
  const { html, script } = extractInlineScript('tableros.html');
  const fbMock = createFirebaseMock({ currentUser: null, dbData: {} });
  const env = createBrowserEnv({ url, html, firebaseMock: fbMock, preloadFirebase: true });
  patchTablerosDom(env);
  env.runFile('assets/catalogo.js');
  env.runFile('assets/site.js');
  env.runFile('assets/fb.js');
  env.runFile('assets/auth.js');
  env.runScript(script, 'tableros-inline.js');
  await flush(40);
  return env;
}
const tarjetas = document => [...document.querySelectorAll('[data-lista] article.t')];
const archivoDe = card => card.getAttribute('aria-labelledby').replace(/^t-/, '') + '.html';

test('M3: Language tabs render the site flags, CEFR range (no board counts), chevron, and preserve tab/arrow navigation', async () => {
  const env = await bootTableros();
  const { document, window } = env;

  /* sin cantidades de tableros: solo «Próximamente» cuando un idioma aún no tiene ninguno */
  const expectedCounts = { es: '', en: 'Próximamente', pt: '' };
  /* portugués: ya hay tableros de A1; los demás niveles se anuncian como «pronto» */
  const expectedRango = { es: 'A1–C2', en: 'A1–C2', pt: 'A1–C2 (A2, B1, B2, C1 y C2, pronto)' };
  for (const lang of ['es', 'en', 'pt']) {
    const tab = document.getElementById('i-' + lang);
    assert.ok(tab, `missing #i-${lang}`);
    assert.equal(tab.getAttribute('role'), 'tab');
    assert.equal(tab.dataset.idioma, lang);
    assert.equal(tab.dataset.lang, lang);

    /* la misma bandera del selector de idioma: Colombia, Estados Unidos y Brasil */
    const bandera = tab.querySelector('img.flag');
    assert.ok(bandera, `#i-${lang} must contain <img class="flag">`);
    assert.equal(bandera.getAttribute('src'), `assets/img/banderas/${{ es: 'co', en: 'us', pt: 'br' }[lang]}.svg`);
    assert.equal(bandera.getAttribute('alt'), '', `#i-${lang}: el nombre ya va escrito al lado`);

    const rango = tab.querySelector('.idioma__rango');
    assert.equal(rango && rango.textContent, expectedRango[lang], `#i-${lang} should show the A1–C2 range`);

    const cuenta = tab.querySelector(`[data-cuenta-idioma="${lang}"]`);
    assert.equal(cuenta.textContent, expectedCounts[lang]);
    assert.doesNotMatch(tab.textContent, /\d+\s+tableros/, `#i-${lang} shows no board count`);

    const chev = tab.querySelector('.idioma__chev');
    assert.ok(chev && chev.textContent.trim() === '›', `#i-${lang} should render chevron`);
  }

  // ArrowRight from #i-es moves to #i-en and persists la-catalogo
  const esTab = document.getElementById('i-es');
  const enTab = document.getElementById('i-en');
  esTab.dispatchEvent({ type: 'keydown', key: 'ArrowRight', preventDefault() {} });
  assert.equal(enTab.getAttribute('aria-selected'), 'true');
  assert.equal(esTab.getAttribute('aria-selected'), 'false');
  assert.equal(window.sessionStorage.getItem('la-catalogo'), 'tableros.html?idioma=en');

  // ArrowLeft returns to #i-es
  enTab.dispatchEvent({ type: 'keydown', key: 'ArrowLeft', preventDefault() {} });
  assert.equal(esTab.getAttribute('aria-selected'), 'true');
  assert.equal(window.sessionStorage.getItem('la-catalogo'), 'tableros.html');
});

test('M3: Every catalog card and .nivel section carries matching data-nivel CEFR attributes', async () => {
  const env = await bootTableros();
  const { document, window } = env;

  const catalog = window.CATALOGO.filter(t => t.idioma === 'es');
  assert.ok(catalog.length > 0);

  const sections = [...document.querySelectorAll('[data-lista] section.nivel')];
  assert.deepEqual(sections.map(s => s.dataset.nivel), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

  for (const section of sections) {
    const nivel = section.dataset.nivel;
    const sectionCards = [...section.querySelectorAll('article.t')];
    const esperadas = catalog.filter(t => t.nivel === nivel).length;
    assert.equal(sectionCards.length, esperadas, `${nivel} shows its ${esperadas} boards`);
    if (!esperadas) { assert.ok(section.querySelector('.pronto'), `${nivel} must show the «pronto» state`); continue; }
    for (const card of sectionCards) assert.equal(card.dataset.nivel, nivel);
  }

  assert.equal(tarjetas(document).length, catalog.length);
});

test('M3: Board cards render level seal, photo, skill tag, publico icon and «Abrir» for an approved teacher', async () => {
  const env = await bootTableros();
  const { document, window } = env;

  const byFile = new Map(window.CATALOGO.map(item => [item.archivo, item]));
  const cards = tarjetas(document);
  assert.equal(cards.length, window.CATALOGO.filter(t => t.idioma === 'es').length);

  for (const card of cards) {
    const archivo = archivoDe(card);
    const meta = byFile.get(archivo);
    assert.ok(meta, `unknown card: ${archivo}`);

    // Level seal (visually hidden «Nivel » + the level)
    const sello = card.querySelector('.t__sello');
    assert.ok(sello && sello.textContent.trim().endsWith(meta.nivel));

    // Live badge iff t.vivo
    assert.equal(Boolean(card.querySelector('.tag--live')), Boolean(meta.vivo));

    // Photo iff t.foto (Unsplash, with srcset); otherwise the fallback cover
    const portada = card.querySelector('.t__portada');
    const img = portada.querySelector('img');
    if (meta.foto) {
      assert.ok(img, `expected photo on ${archivo}`);
      assert.ok(String(img.src).startsWith('https://images.unsplash.com/'), `photo must come from Unsplash: ${img.src}`);
      assert.equal(img.alt, meta.fotoAlt || '');
    } else {
      assert.ok(portada.classList.contains('t__portada--sin'));
    }

    // Title & description
    assert.equal(card.querySelector('h3').textContent, meta.titulo);
    // AUD4-26: internal map codes (S3, G14 ·) and «(estilo libro)» are hidden from the public description
    const limpio = String(meta.desc).replace(/\b[SG]\d{1,2}\b\s*(?:·\s*)?/g, '').replace(/\s*\(estilo libro\)/g, '').replace(/^\s+/, '');
    assert.equal(card.querySelector('.t__desc').textContent, limpio.charAt(0).toUpperCase() + limpio.slice(1));
    assert.doesNotMatch(card.querySelector('.t__desc').textContent, /\b[SG]\d{1,2}\b|estilo libro/);

    // Skill tag with icon (habilidad)
    if (meta.habilidad) {
      const hTag = card.querySelector('.tag--habilidad');
      assert.ok(hTag && hTag.querySelector('svg'), `missing habilidad tag on ${archivo}`);
    }

    // Publico tag with icon
    const icoTag = [...card.querySelectorAll('.tag--ico')].find(t => !t.classList.contains('tag--habilidad'));
    assert.ok(icoTag && icoTag.querySelector('svg.tag__ico'), `missing publico icon on ${archivo}`);
    assert.equal(icoTag.textContent.trim(), meta.publico === 'ninos' ? 'Niños' : 'Adultos');

    // Optional prueba tag
    assert.equal(Boolean(card.querySelector('.tag--prueba')), Boolean(meta.prueba));

    // Action: approved teacher opens the board
    const abrir = card.querySelector('a.t__accion--abrir');
    assert.ok(abrir && abrir.getAttribute('href') === archivo && abrir.textContent.includes('Abrir'), `missing «Abrir» on ${archivo}`);
    assert.equal(card.querySelectorAll('.t__accion--sec').length, 0, 'no «Desbloquear» for an approved teacher');
  }
});

test('M3: Public catalog (no session) offers «Probar este tablero» only on the sample class; the rest ask to sign in', async () => {
  const env = await bootPublico();
  const { document, window } = env;
  const cards = tarjetas(document);
  assert.equal(cards.length, window.CATALOGO.filter(t => t.idioma === 'es').length);
  let muestras = 0;
  for (const card of cards) {
    const archivo = archivoDe(card);
    assert.equal(card.querySelectorAll(`a[href="${archivo}"]`).length, 0, 'the full board is not linked without a session');
    const probar = card.querySelector('a.t__accion--probar');
    if (archivo === 'a1-en-el-cafe.html') {
      muestras++;
      assert.ok(probar && probar.getAttribute('href') === archivo + '?probar=1', 'missing free trial link on the sample class');
    } else {
      assert.equal(probar, null, `only the sample class can be tried without an account (${archivo})`);
      const entrar = card.querySelector('a.t__accion--entrar');
      assert.ok(entrar && /entrar\.html\?volver=/.test(entrar.getAttribute('href')) && entrar.getAttribute('href').includes(archivo), `missing sign-in link on ${archivo}`);
    }
    assert.equal(card.querySelectorAll('a[href="suscripcion.html"]').length, 0, 'no repeated subscription link per card');
  }
  assert.equal(muestras, 1, 'the sample class is in the catalog');
  assert.equal(document.querySelector('[data-solo-publico]').hidden, false, 'public mode shows the header call to action');
  assert.ok(document.querySelector('.app__cta a[href="entrar.html#crear"]'), 'one account call to action in the header');
  assert.equal(document.querySelector('[data-resumen]').textContent, '');
});

test('M3: Cards never repeat the «Tarea» button: tasks are created only in panel.html#tareas', async () => {
  const { html, script } = extractInlineScript('tableros.html');
  const fbMock = createFirebaseMock({ currentUser: null, dbData: {} });
  const env = createBrowserEnv({ url: 'https://linguasacademy.github.io/tableros.html', html, firebaseMock: fbMock, preloadFirebase: true });
  patchTablerosDom(env);
  env.window.PRACTICA_INDICE = ['a1-en-el-cafe', 'b1-la-entrevista'];
  env.runFile('assets/catalogo.js');
  env.runFile('assets/site.js');
  env.runFile('assets/fb.js');
  env.runFile('assets/auth.js');
  env.runScript(script, 'tableros-inline.js');
  await flush(40);
  assert.equal(env.document.querySelectorAll('[data-lista] .t__accion--tarea').length, 0);
});

test('M3: Without practica/indice.js no card shows «Tarea»', async () => {
  const env = await bootPublico();
  assert.equal(env.document.querySelectorAll('.t__accion--tarea').length, 0);
});

test('M3: Filtering (sinTildes, nivel, consignas, publico, vivo) & sessionStorage persistence work with upgraded cards', async () => {
  const env = await bootTableros();
  const { document, window } = env;

  const form = document.querySelector('[data-filtros]');

  // Search without accent matches «En el médico» via sinTildes
  form.elements.texto.value = 'en el medico';
  form.elements.nivel.value = 'A2';
  form.dispatchEvent(new window.Event('input'));

  const filtered = tarjetas(document);
  assert.equal(filtered.length, 1);
  assert.equal(archivoDe(filtered[0]), 'a2-en-el-medico.html');
  assert.equal(document.querySelector('[data-resumen]').textContent, '1 tablero');
  assert.ok(window.location.search.includes('texto=en+el+medico'));
  assert.ok(window.location.search.includes('nivel=A2'));
  assert.ok(window.sessionStorage.getItem('la-catalogo').includes('texto=en+el+medico'));

  // Clear filters restores every card
  document.querySelector('[data-limpiar]').click();
  assert.equal(tarjetas(document).length, window.CATALOGO.filter(t => t.idioma === 'es').length);
  assert.equal(window.sessionStorage.getItem('la-catalogo'), 'tableros.html');
});

test('M3: CSS tokens in assets/site.css and scoped rules in tableros.html are properly configured', () => {
  const siteCss = fs.readFileSync(path.join(REPO, 'assets/site.css'), 'utf8');
  const tablerosHtml = ['tableros.html', 'assets/tableros.js', 'assets/tableros.css', 'assets/tableros-final.css'].map(f => fs.readFileSync(path.join(REPO, f), 'utf8')).join('\n');

  for (const lvl of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
    assert.ok(siteCss.includes(`[data-nivel="${lvl}"]`), `missing [data-nivel="${lvl}"] in assets/site.css`);
    assert.ok(siteCss.includes(`--lvl-${lvl.toLowerCase()}:`), `missing --lvl-${lvl.toLowerCase()} in assets/site.css`);
  }
  assert.ok(siteCss.includes('.flag {'), 'missing .flag in assets/site.css');
  assert.ok(siteCss.includes('.flag--sm {'), 'missing .flag--sm in assets/site.css');
  assert.ok(!siteCss.includes('.idiomas'), '.idiomas layout rules must stay scoped to tableros.html');

  assert.ok(tablerosHtml.includes('placeholder="Ej. restaurante, pasado, familia, subjuntivo…"'));
  for (const cls of ['.t__portada', '.t__sello', '.t__acciones', '.t__accion--abrir', '.t__accion--entrar']) {
    assert.ok(tablerosHtml.includes(cls), `missing ${cls} in tableros.html`);
  }
});

test('Para preparar la clase: el profe ve objetivo, notas y fuentes plegados; el visitante no (Arley 20-dic-2026)', async () => {
  const env = await bootTableros();
  const { document, window } = env;
  const conDatos = window.CATALOGO.filter(t => t.idioma === 'es' && (t.objetivo || t.paraProfe || (t.fuentes || []).length));
  const preps = document.querySelectorAll('.t__prep');
  assert.equal(preps.length, conDatos.length, 'solo sale en los tableros con objetivo, notas o fuentes');
  for (const p of preps) assert.doesNotMatch(p.textContent, /Unsplash|Foto de portada/, 'sin créditos de foto (Arley)');
  const pub = await bootPublico();
  assert.equal(pub.document.querySelectorAll('.t__prep').length, 0, 'el visitante no lo ve');
});
