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
    if (altMatch[1] === '') assert.ok(/logo[^/]*\.svg/.test(src), `Non-logo <img> has empty alt: ${tag}`);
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
  for (const [label, css] of [['index.html', indexHtml], ['assets/site.css', siteCss]]) {
    for (const m of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) {
      const urlVal = m[2];
      assert.ok(!urlVal.startsWith('http://'), `Insecure http:// CSS url() in ${label}: ${urlVal}`);
      if (!urlVal.startsWith('data:') && !urlVal.startsWith('https://')) {
        const baseDir = label === 'assets/site.css' ? path.join(REPO, 'assets') : REPO;
        assert.equal(fs.existsSync(path.join(baseDir, urlVal.split(/[?#]/)[0])), true, `Missing CSS url() target in ${label}: ${urlVal}`);
      }
    }
  }

  // CSS collision guard: assets/site.css must define .flag and must NOT define .idiomas
  assert.match(siteCss, /\.flag\s*\{/, 'assets/site.css should define .flag primitive');
  assert.equal(/\.idiomas\s*\{/.test(siteCss), false, 'assets/site.css must NOT define .idiomas layout rules');
});

test('M2: UI sections in index.html (portada 25-dic-2026: dos pantallas reales, un tablero por dentro, 4 pasos, niveles del catálogo, preguntas agrupadas)', () => {
  const { html } = extractInlineScript('index.html');
  const env = createBrowserEnv({ url: 'https://linguasacademy.github.io/index.html', html });
  const doc = env.document;

  // Script order invariant: assets/fb.js before assets/auth.js
  const fbIdx = html.indexOf('assets/fb.js');
  const authIdx = html.indexOf('assets/auth.js');
  assert.ok(fbIdx > -1 && authIdx > fbIdx, 'assets/fb.js must appear before assets/auth.js');

  // Hero: the teacher's and the student's real screens, no tilted collage, no letter-by-letter typing
  const mainChildren = Array.from(doc.querySelector('main').children);
  assert.ok(mainChildren[0].classList.contains('hero'), 'First main section should be .hero');
  assert.equal(doc.querySelectorAll('.hero .vista img').length, 2, 'Hero shows the two real screens');
  assert.equal(doc.querySelectorAll('.hero .pz, [data-collage], [data-escribir], [data-mapa]').length, 0, 'No collage, typing or pinned scroll map');
  // «Probar una clase gratis» opens the sample board directly
  assert.match(doc.querySelector('.hero a.btn--primary').getAttribute('href'), /^a1-en-el-cafe\.html\?probar=1$/);

  // Sections right after the hero: inside a board, how it works, levels, FAQ
  const ids = mainChildren.map(s => s.id).filter(Boolean);
  assert.deepEqual(ids, ['dentro', 'como', 'niveles', 'preguntas']);
  const momentos = doc.querySelectorAll('#como .momento');
  assert.equal(momentos.length, 4, 'Expected 4 steps in #como');
  momentos.forEach((m, i) => assert.equal(m.querySelector('.momento__num').textContent.trim(), '0' + (i + 1)));
  // Inside a board: every tab controls its own panel, and only the first one starts open
  const tabs = [...doc.querySelectorAll('#dentro [role="tab"]')];
  assert.equal(tabs.length, 6);
  tabs.forEach((b, i) => {
    const panel = doc.getElementById(b.getAttribute('aria-controls'));
    assert.ok(panel, 'Tab without panel: ' + b.id);
    assert.equal(panel.getAttribute('aria-labelledby'), b.id);
    assert.equal(b.getAttribute('aria-selected'), String(i === 0));
    assert.equal(panel.hasAttribute('hidden'), i !== 0);
  });
  // The levels and their numbers come from the catalog
  assert.ok(doc.querySelector('#niveles [data-niveles]'));

  // No photo is used twice on the home page
  const fotos = [...doc.querySelectorAll('main img')].map(i => i.getAttribute('src').split('?')[0]);
  assert.equal(new Set(fotos).size, fotos.length, 'Each photo appears once on the home page');

  assert.equal(doc.querySelectorAll('#preguntas details').length, 11);
  assert.equal(doc.querySelector('[data-cuenta-cierre]').getAttribute('href'), 'a1-en-el-cafe.html?probar=1');
});

test('M2: Interactive & Auth behavior in index.html (menu, video toggle, [data-ver] fallback, LA.estado())', async () => {
  const { html, script } = extractInlineScript('index.html');
  const fb = createFirebaseMock({
    currentUser: { uid: 'profe-1', email: 'profe@example.com', isAnonymous: false },
    dbData: { profes: { 'profe-1': { estado: 'aprobado', nombre: 'Profe' } } },
  });

  const env = createBrowserEnv({
    repoRoot: REPO,
    url: 'https://linguasacademy.github.io/index.html',
    html,
    firebaseMock: fb,
  });

  // Remove IntersectionObserver to test fallback marking [data-ver] as .visto
  delete env.window.IntersectionObserver;
  // window.addEventListener('DOMContentLoaded', …) del script de la portada: se delega en document
  const proto = Object.getPrototypeOf(env.document.createElement('div'));
  if (!proto.toggleAttribute) proto.toggleAttribute = function (n, f) { const si = f === undefined ? !this.hasAttribute(n) : !!f; if (si) this.setAttribute(n, ''); else this.removeAttribute(n); return si; };
  if (!env.window.addEventListener) env.window.addEventListener = (tipo, fn) => env.document.addEventListener(tipo, fn);

  // Patch HTMLMediaElement-like methods on <video>
  const vid = env.document.querySelector('[data-video]');
  if (vid) {
  vid.paused = true;
  vid.play = async () => {
    vid.paused = false;
    vid.dispatchEvent(new env.window.Event('play'));
  };
  vid.pause = () => {
    vid.paused = true;
    vid.dispatchEvent(new env.window.Event('pause'));
  };
  }

  env.runFile('assets/site.js');
  env.runFile('assets/fb.js');
  env.runFile('assets/auth.js');
  env.runScript(script, 'index.html:inline');
  env.triggerDOMContentLoaded();

  await flush(400);

  // 1. [data-ver] fallback marks elements .visto
  const vistos = env.document.querySelectorAll('[data-ver]');
  assert.ok(vistos.length > 0);
  for (const el of vistos) {
    assert.equal(el.classList.contains('visto'), true, 'Expected [data-ver] element to get .visto without IntersectionObserver');
  }

  // 2. Approved teacher: «Entrar» (menu and sheet) only shows without a session (CSS hides it under html[data-sesion]);
  //    the closing button leads to the catalog
  const shortLinks = env.document.querySelectorAll('[data-cuenta-link]');
  assert.equal(shortLinks.length, 2);
  for (const a of shortLinks) assert.ok(a.hasAttribute('data-solo-sin-sesion'));
  assert.ok(env.document.documentElement.hasAttribute('data-sesion'), 'session is marked on <html>');
  const cierre = env.document.querySelector('[data-cuenta-cierre]');
  assert.equal(cierre.getAttribute('href'), '/tableros.html');
  assert.match(cierre.textContent, /Ir a mis tableros/);

  // 3. [data-video-btn] toggles play/pause and aria-label
  const vBtn = env.document.querySelector('[data-video-btn]');
  if (vid && vBtn) {
  assert.equal(vBtn.getAttribute('aria-label'), 'Reproducir el video');
  vBtn.click();
  await flush(10);
  assert.equal(vid.paused, false);
  assert.equal(vBtn.textContent, 'Pausar');
  assert.equal(vBtn.getAttribute('aria-label'), 'Pausar el video');
  vBtn.click();
  await flush(10);
  assert.equal(vid.paused, true);
  assert.equal(vBtn.textContent, 'Reproducir');
  assert.equal(vBtn.getAttribute('aria-label'), 'Reproducir el video');
  }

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
