/**
 * M2: index.html Preply-Inspired Visual & Imagery Upgrade E2E Tests
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createBrowserEnv, createFirebaseMock } from './helpers/dom-env.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');

function extractInlineScript(relPath) {
  const html = fs.readFileSync(path.join(REPO, relPath), 'utf8');
  const matches = [...html.matchAll(/<script(?![^>]*\b(?:src=|type="application))[^>]*>([\s\S]*?)<\/script>/gi)];
  const script = matches.map(m => m[1]).join(';\n'); // «;» evita que dos scripts se peguen (ASI)
  return { html, script };
}

function flush(ms = 40) {
  return new Promise(r => setTimeout(r, ms));
}

/* Portada actual: fotos de Unsplash enlazadas (no copiadas), sin tira de métricas ni números de tableros,
   «Mira una clase por dentro» con vistas previas y cierre hacia la suscripción. */
test('M2: Asset & reference integrity in index.html and assets/site.css (srcset, video, CSS url())', () => {
  const indexHtml = fs.readFileSync(path.join(REPO, 'index.html'), 'utf8');
  const siteCss = fs.readFileSync(path.join(REPO, 'assets', 'site.css'), 'utf8');

  // Deleted legacy filenames must NOT be recreated
  for (const legacy of ['en-linea-600.jpg', 'en-linea-1100.jpg', 'en-linea-v.jpg', 'explicar-600.jpg', 'explicar-1100.jpg']) {
    assert.equal(fs.existsSync(path.join(REPO, 'assets', 'img', legacy)), false, `Legacy file must remain deleted: ${legacy}`);
  }

  // Remote photos only from the Unsplash CDN, over https; local ones must exist
  const comprobar = (url, que) => {
    assert.ok(!url.startsWith('http://'), `Insecure http:// ${que}: ${url}`);
    if (url.startsWith('https://')) {
      assert.ok(url.startsWith('https://images.unsplash.com/'), `Remote ${que} must come from images.unsplash.com: ${url}`);
    } else if (!url.startsWith('data:')) {
      assert.equal(fs.existsSync(path.join(REPO, url.split(/[?#]/)[0])), true, `Missing local ${que}: ${url}`);
    }
  };
  /* <img> escritos en el HTML (no las plantillas que arma el script con «' + x.foto + '») */
  const imgTags = [...indexHtml.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]).filter(t => !t.includes("' +"));
  assert.ok(imgTags.length >= 2, `Expected the logo and the hero photo in index.html, got ${imgTags.length}`);
  for (const tag of imgTags) {
    const src = tag.match(/\bsrc="([^"]+)"/i)?.[1];
    assert.ok(src, `<img> missing src: ${tag}`);
    comprobar(src.replace(/&amp;/g, '&'), 'img src');

    const srcset = tag.match(/\bsrcset="([^"]+)"/i)?.[1];
    if (srcset) {
      for (const candidate of srcset.split(',').map(s => s.trim().split(/\s+/)[0]).filter(Boolean)) comprobar(candidate.replace(/&amp;/g, '&'), 'srcset');
    }

    const altMatch = tag.match(/\balt="([^"]*)"/i);
    assert.ok(altMatch !== null, `<img> missing alt attribute: ${tag}`);
    if (altMatch[1] === '') assert.ok(/logo[^/]*\.svg|banderas\//.test(src), `Non-logo <img> has empty alt: ${tag}`);
    assert.ok(/\bwidth="\d+"/i.test(tag), `<img> missing width: ${tag}`);
    assert.ok(/\bheight="\d+"/i.test(tag), `<img> missing height: ${tag}`);
  }


  // Check <video> src and poster
  // (la portada ya no lleva video desde el 20-dic-2026; si vuelve a tener uno, sus archivos deben existir)
  const videoMatch = indexHtml.match(/<video\b[^>]*>/i);
  if (videoMatch) {
    const vSrc = videoMatch[0].match(/\bsrc="([^"]+)"/i)?.[1];
    const vPoster = videoMatch[0].match(/\bposter="([^"]+)"/i)?.[1];
    assert.equal(fs.existsSync(path.join(REPO, vSrc.split(/[?#]/)[0])), true, `Missing video src: ${vSrc}`);
    assert.equal(fs.existsSync(path.join(REPO, vPoster.split(/[?#]/)[0])), true, `Missing video poster: ${vPoster}`);
  }

  // Check CSS url(...) in index.html and assets/site.css
  for (const [label, css] of [['index.html', indexHtml], ['assets/site.css', siteCss], ['assets/portada.css', fs.readFileSync(path.join(REPO, 'assets', 'portada.css'), 'utf8')]]) {
    for (const m of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) {
      const urlVal = m[2];
      assert.ok(!urlVal.startsWith('http://'), `Insecure http:// CSS url() in ${label}: ${urlVal}`);
      if (!urlVal.startsWith('data:') && !urlVal.startsWith('https://')) {
        const baseDir = label.startsWith('assets/') ? path.join(REPO, 'assets') : REPO;
        assert.equal(fs.existsSync(path.join(baseDir, urlVal.split(/[?#]/)[0])), true, `Missing CSS url() target in ${label}: ${urlVal}`);
      }
    }
  }

  // CSS collision guard: assets/site.css must define .flag and must NOT define .idiomas
  assert.match(siteCss, /\.flag\s*\{/, 'assets/site.css should define .flag primitive');
  assert.equal(/\.idiomas\s*\{/.test(siteCss), false, 'assets/site.css must NOT define .idiomas layout rules');
});

/* Arley, 1-ene-2027 (22:34Z): la portada le habla al profe y el estudiante tiene practicar.html, con el mismo diseño. */
const abrir = f => { const { html } = extractInlineScript(f); return { html, doc: createBrowserEnv({ url: 'https://linguasacademy.github.io/' + f, html }).document }; };
const comunes = ({ html, doc }, f) => {
  const fbIdx = html.indexOf('assets/fb.js');
  assert.ok(fbIdx > -1 && html.indexOf('assets/auth.js') > fbIdx, 'assets/fb.js must appear before assets/auth.js');
  assert.ok(doc.querySelector('main').children[0].classList.contains('hero'), f + ': the first section is the hero');
  // No screenshots (Arley): the pieces are drawn on the page
  for (const i of doc.querySelectorAll('main img')) assert.doesNotMatch(i.getAttribute('src'), /portada\/(pag|paso|sala|cel)-/, f + ': no screenshots');
  const fotos = [...doc.querySelectorAll('main img')].map(i => i.getAttribute('src').split('?')[0]);
  assert.equal(new Set(fotos).size, fotos.length, f + ': each photo appears once');
  for (const b of doc.querySelectorAll('[role="tab"]')) {
    const panel = doc.getElementById(b.getAttribute('aria-controls'));
    assert.ok(panel, 'Tab without panel: ' + b.id);
    assert.equal(panel.getAttribute('aria-labelledby'), b.id);
    assert.equal(panel.hasAttribute('hidden'), b.getAttribute('aria-selected') !== 'true');
  }
};

test('M2: practicar.html speaks to the student (levels, exercise, progress, boards, teachers, FAQ)', () => {
  const p = abrir('practicar.html'), { doc } = p;
  comunes(p, 'practicar.html');
  assert.equal(doc.querySelector('.hero a.btn').getAttribute('href'), 'estudiantes.html?repaso=1');
  const ids = Array.from(doc.querySelector('main').children).map(s => s.id).filter(Boolean);
  assert.deepEqual(ids, ['niveles', 'porque', 'progreso', 'tableros', 'profes', 'preguntas']);
  // Every practice on the path exists
  const filas = [...doc.querySelectorAll('#niveles a.fila')];
  assert.equal(filas.length, 24);
  for (const a of filas) assert.ok(fs.existsSync(path.join(REPO, 'practica', 'datos', a.getAttribute('href').split('?t=')[1] + '.js')), 'Missing practice: ' + a.getAttribute('href'));
  assert.equal(doc.querySelector('#profes a').getAttribute('href'), './');
  assert.ok(doc.querySelectorAll('#preguntas details').length >= 4);
});

/* Arley, 2-ene-2027: «El camino de la clase». Las únicas pestañas son las lenguas que se enseñan. */
test('M2: index.html speaks to the teacher (how it works, six levels at a glance, FAQ, students, closing)', () => {
  const p = abrir('index.html'), { doc } = p;
  comunes(p, 'index.html');
  const ids = Array.from(doc.querySelector('main').children).map(s => s.id).filter(Boolean);
  assert.deepEqual(ids, ['como', 'niveles', 'preguntas', 'estudiantes']);
  assert.deepEqual([...doc.querySelectorAll('main [role="tab"]')].map(b => b.id), ['l-es', 'l-pt', 'l-en']);
  assert.equal(doc.querySelectorAll('#como li').length, 4);
  assert.deepEqual([...doc.querySelectorAll('#lp-es li a')].map(a => a.getAttribute('href').replace('&amp;', '&')), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(n => `tableros.html?nivel=${n}&idioma=es`));
  assert.ok(doc.querySelectorAll('#lp-pt li a').length >= 1);
  for (const a of doc.querySelectorAll('#lp-pt li a')) assert.match(a.getAttribute('href'), /idioma=pt$/);
  assert.equal(doc.querySelectorAll('#lp-en a').length, 0, 'no English boards yet: nothing to open');
  for (const i of doc.querySelectorAll('#niveles img')) assert.ok(fs.existsSync(path.join(REPO, i.getAttribute('src'))), 'Missing photo: ' + i.getAttribute('src'));
  assert.equal(doc.querySelectorAll('#preguntas details').length, 8);
  assert.equal(doc.querySelector('.hero a.btn').getAttribute('href'), 'a1-en-el-cafe.html?probar=1', 'the main button opens the sample board without an account');
  for (const a of doc.querySelectorAll('[data-cuenta-cierre]')) assert.equal(a.getAttribute('href'), 'entrar.html#crear');
  assert.equal(doc.querySelectorAll('[data-cuenta-cierre]').length, 2);
});

test('M2: Interactive & Auth behavior in index.html (menu, LA.estado())', async () => {
  const { html } = extractInlineScript('index.html');
  const fb = createFirebaseMock({
    currentUser: { uid: 'profe-1', email: 'profe@example.com', isAnonymous: false },
    dbData: { profes: { 'profe-1': { estado: 'aprobado', nombre: 'Profe' } } },
  });

  const env = createBrowserEnv({
    repoRoot: REPO,
    url: 'https://linguasacademy.github.io/',
    html,
    firebaseMock: fb,
  });

  // window.addEventListener('DOMContentLoaded', …) del script de la portada: se delega en document
  const proto = Object.getPrototypeOf(env.document.createElement('div'));
  if (!proto.toggleAttribute) proto.toggleAttribute = function (n, f) { const si = f === undefined ? !this.hasAttribute(n) : !!f; if (si) this.setAttribute(n, ''); else this.removeAttribute(n); return si; };
  if (!env.window.addEventListener) env.window.addEventListener = (tipo, fn) => env.document.addEventListener(tipo, fn);

  env.runFile('assets/site.js');
  env.runFile('assets/fb.js');
  env.runFile('assets/auth.js');
  env.runFile('assets/portada.js');
  env.triggerDOMContentLoaded();

  await flush(400);

  // 2. Approved teacher: «Entrar» (menu and sheet) only shows without a session (CSS hides it under html[data-sesion]);
  //    the closing button leads to the catalog
  const shortLinks = env.document.querySelectorAll('[data-cuenta-link]');
  assert.equal(shortLinks.length, 2);
  for (const a of shortLinks) assert.ok(a.hasAttribute('data-solo-sin-sesion'));
  assert.ok(env.document.documentElement.hasAttribute('data-sesion'), 'session is marked on <html>');
  const cierre = env.document.querySelector('[data-cuenta-cierre]');
  assert.equal(cierre.getAttribute('href'), '/tableros.html');
  assert.match(cierre.textContent, /Ir a mis tableros/);

  // 4. .menu-btn opens the sheet (data-abierto, background inert) and Escape closes it
  //    (the sheet is no longer [hidden]: CSS hides it with visibility so it can animate out)
  const menuBtn = env.document.querySelector('.menu-btn');
  const menu = env.document.querySelector('#menu');
  const main = env.document.querySelector('main');
  assert.equal(menu.hasAttribute('data-abierto'), false);
  menuBtn.click();
  assert.equal(menu.hasAttribute('data-abierto'), true);
  assert.equal(menuBtn.getAttribute('aria-expanded'), 'true');
  assert.equal(main.inert, true);
  const esc = new env.window.Event('keydown', { bubbles: true });
  esc.key = 'Escape';
  env.document.dispatchEvent(esc);
  assert.equal(menu.hasAttribute('data-abierto'), false);
  assert.equal(menuBtn.getAttribute('aria-expanded'), 'false');
  assert.equal(main.inert, false);
});
