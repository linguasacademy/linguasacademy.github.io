/* La portada tiene una dirección por idioma (/, /en/ y /pt/): páginas al día, señales para buscadores y a qué dirección lleva cada caso. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { portada } from '../../herramientas/portada_idiomas.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const leer = f => fs.readFileSync(path.join(REPO, f), 'utf8');
const SITIO = 'https://linguasacademy.github.io/';
const PAGINAS = { es: ['index.html', SITIO], en: ['en/index.html', SITIO + 'en/'], pt: ['pt/index.html', SITIO + 'pt/'] };

test('Portada · en/ y pt/ están al día con index.html e i18n.js', () => {
  for (const l of ['en', 'pt']) assert.ok(leer(`${l}/index.html`) === portada(l), `${l}/index.html no está al día: corre «node herramientas/portada_idiomas.mjs»`);
});

test('Portada · cada idioma con su dirección oficial, sus alternativas, título y datos válidos', () => {
  const titulos = new Set();
  for (const [f, url] of Object.values(PAGINAS)) {
    const h = leer(f);
    assert.ok(h.includes(`<link rel="canonical" href="${url}">`), f);
    assert.ok(h.includes(`<meta property="og:url" content="${url}">`), f);
    for (const [hl, u] of [['es', SITIO], ['en', SITIO + 'en/'], ['pt-BR', SITIO + 'pt/'], ['x-default', SITIO]])
      assert.ok(h.includes(`<link rel="alternate" hreflang="${hl}" href="${u}">`), `${f}: falta hreflang ${hl}`);
    const t = h.match(/<title[^>]*>([^<]+)/)[1];
    assert.ok(t.length <= 60, `${f}: título de ${t.length} caracteres`);
    titulos.add(t);
    assert.ok(h.match(/<meta name="description" content="([^"]+)"/)[1].length <= 160, `${f}: descripción larga`);
    JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.ok(!/<meta name="robots"[^>]*noindex/.test(h), f);
  }
  assert.equal(titulos.size, 3);
});

test('Portada · en en/ y pt/ todos los archivos locales salen de la raíz y existen', () => {
  for (const l of ['en', 'pt']) {
    const h = leer(`${l}/index.html`).replace(/<script>[\s\S]*?<\/script>/g, '');
    const refs = [...h.matchAll(/\s(?:src|href)="([^"]+)"/g)].map(m => m[1]);
    for (const m of h.matchAll(/\ssrcset="([^"]+)"/g)) refs.push(...m[1].split(',').map(x => x.trim().split(' ')[0]));
    for (const r of refs) {
      if (/^(https:|mailto:|#)/.test(r)) continue;
      assert.ok(r.startsWith('/'), `${l}: ruta sin raíz ${r}`);
      const f = r.split(/[?#]/)[0];
      assert.ok(fs.existsSync(path.join(REPO, f.endsWith('/') ? f + 'index.html' : f)), `${l}: no existe ${r}`);
    }
  }
});

test('Mapa del sitio · existe, está en robots.txt y no lista páginas noindex', () => {
  assert.ok(leer('robots.txt').includes(`Sitemap: ${SITIO}sitemap.xml`));
  const urls = [...leer('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.ok(Object.values(PAGINAS).every(([, u]) => urls.includes(u)));
  for (const u of urls) {
    const f = u.slice(SITIO.length);
    const h = leer(f === '' || f.endsWith('/') ? f + 'index.html' : f);
    assert.ok(!/name="robots"[^>]*noindex/.test(h), `${u} está en noindex`);
    assert.ok(h.includes(`rel="canonical" href="${u}"`), `${u} no se declara como dirección oficial`);
  }
});

/* i18n.js con lo mínimo de navegador: qué idioma pone y adónde manda */
function abrir({ portada: p, search = '', hash = '', guardado = null, navegador = 'es-CO', sale = false }) {
  const idas = [], ls = guardado ? { 'la-lang': guardado } : {};
  const raiz = { dataset: { ...(p ? { portada: p } : {}), ...(sale ? { sale: '' } : {}) }, classList: { add() {}, remove() {} }, lang: '' };
  const w = {
    document: { documentElement: raiz, readyState: 'loading', addEventListener() {}, querySelectorAll: () => [], querySelector: () => null },
    navigator: { language: navegador, languages: [navegador] },
    localStorage: { getItem: k => ls[k] ?? null, setItem: (k, v) => { ls[k] = v; } },
    location: { search, hash, replace: u => idas.push(u), assign: u => idas.push(u) },
    MutationObserver: class { observe() {} disconnect() {} }, addEventListener() {}, setTimeout() {}, URLSearchParams, URL,
  };
  w.window = w;
  vm.runInNewContext(leer('assets/i18n.js'), w);
  return { I: w.LAi18n, idas, ls };
}

test('Portada · manda la dirección; el idioma del navegador no redirige', () => {
  for (const navegador of ['en-US', 'pt-BR', 'es-CO', 'de-DE']) for (const p of ['es', 'en', 'pt']) {
    const { I, idas } = abrir({ portada: p, navegador });
    assert.equal(I.lang, p); assert.deepEqual(idas, []);
  }
});

test('Portada · ?lang= y el idioma ya elegido llevan a su dirección', () => {
  assert.deepEqual(abrir({ portada: 'es', search: '?lang=en', hash: '#como' }).idas, ['/en/#como']);
  assert.deepEqual(abrir({ portada: 'es', guardado: 'pt' }).idas, ['/pt/']);
  assert.deepEqual(abrir({ portada: 'en', search: '?lang=es' }).idas, ['/']);
  assert.deepEqual(abrir({ portada: 'es', guardado: 'en', search: '?lang=es' }).idas, []);
  assert.deepEqual(abrir({ portada: 'en', guardado: 'es' }).idas, [], 'quien abre /en/ se queda en /en/');
  assert.deepEqual(abrir({ portada: 'es', guardado: 'en', sale: true }).idas, [], 'con sesión ya va a su perfil');
});

test('Portada · el selector guarda la elección y cambia de dirección', () => {
  const { I, idas, ls } = abrir({ portada: 'en' });
  I.poner('pt'); assert.deepEqual(idas, ['/pt/']); assert.equal(ls['la-lang'], 'pt');
  I.poner('en'); assert.equal(idas.length, 1, 'el mismo idioma no recarga');
});

test('Enlaces · el logo lleva a la portada del idioma y las demás páginas conservan ?lang=', () => {
  const en = abrir({ search: '?lang=en' }).I;
  for (const h of ['./', '/', 'index.html', '/pt/']) assert.equal(en.enlace(h), '/en/');
  assert.equal(en.enlace('./#dentro'), '/en/#dentro');
  assert.equal(en.enlace('/tableros.html?nivel=A1'), '/tableros.html?nivel=A1&lang=en');
  assert.equal(abrir({}).I.enlace('./'), './');
  assert.equal(abrir({ search: '?lang=es' }).I.enlace('/en/'), '/');
  assert.equal(abrir({ portada: 'es', navegador: 'en-US' }).I.enlace('/tableros.html'), '/tableros.html?lang=es', 'sigue en español al salir de la portada en español');
  assert.equal(abrir({ portada: 'es' }).I.enlace('/tableros.html'), '/tableros.html');
});
