#!/usr/bin/env node
/* Escribe /en/index.html y /pt/index.html a partir de index.html y de los textos de assets/i18n.js.
   Así cada idioma de la portada tiene su dirección y los buscadores leen el texto ya traducido.

     node herramientas/portada_idiomas.mjs              escribe las dos páginas
     node herramientas/portada_idiomas.mjs --comprobar  sale con 1 si no están al día

   No edites en/ ni pt/ a mano: cambia index.html o i18n.js y vuelve a correrlo.
   (tests/e2e/portada-idiomas.test.mjs lo comprueba antes de publicar.) */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(import.meta.dirname, '..');
const SITIO = 'https://linguasacademy.github.io/';
const HTML_LANG = { en: 'en', pt: 'pt-BR' };
const OG = { es: 'es_LA', en: 'en_US', pt: 'pt_BR' };

/* El diccionario es el objeto «const D = {…};» del principio de i18n.js */
function diccionario() {
  const js = fs.readFileSync(path.join(RAIZ, 'assets', 'i18n.js'), 'utf8');
  const m = js.match(/const D = (\{[\s\S]*?\n  \});\n\n  \/\* -+ idioma de la página/);
  if (!m) throw new Error('No encuentro el diccionario en assets/i18n.js');
  return vm.runInNewContext('(' + m[1] + ')');
}

const texto = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const atributo = s => texto(s).replace(/"/g, '&quot;');

export function portada(l) {
  const D = diccionario();
  const t = k => { const v = D[l][k]; if (typeof v !== 'string') throw new Error(`Falta «${k}» en ${l}`); return v; };
  let h = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  const cambiar = (de, a) => { if (!h.includes(de)) throw new Error('index.html ya no tiene: ' + de); h = h.replace(de, () => a); };

  /* Textos: los mismos data-i18n* que aplica i18n.js */
  h = h.replace(/(<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g, (_, abre, _t, k, cierra) => abre + texto(t(k)) + cierra);
  h = h.replace(/(<(\w+)\b[^>]*\sdata-i18n-html="([^"]+)"[^>]*>)[\s\S]*?(<\/\2>)/g, (_, abre, _t, k, cierra) => abre + t(k) + cierra);
  h = h.replace(/<\w+\b[^>]*\sdata-i18n-[^>]*>/g, tag => {
    for (const [, n, k] of tag.matchAll(/\sdata-i18n-([\w-]+)="([^"]+)"/g)) {
      if (n === 'html') continue;
      const destino = n === 'aria' ? 'aria-label' : n.startsWith('txt-') ? 'data-' + n : n;
      tag = tag.replace(new RegExp(`(\\s${destino}=")[^"]*"`), (_, a) => a + atributo(t(k)) + '"');
    }
    return tag;
  });

  /* Lo propio de esta dirección */
  cambiar('<!doctype html>', '<!doctype html>\n<!-- La escribe herramientas/portada_idiomas.mjs desde index.html: no la edites a mano -->');
  cambiar('<html lang="es" data-portada="es">', `<html lang="${HTML_LANG[l]}" data-portada="${l}">`);
  cambiar(`<link rel="canonical" href="${SITIO}">`, `<link rel="canonical" href="${SITIO}${l}/">`);
  cambiar(`<meta property="og:url" content="${SITIO}">`, `<meta property="og:url" content="${SITIO}${l}/">`);
  cambiar(`<meta property="og:locale:alternate" content="${OG[l]}">`, `<meta property="og:locale:alternate" content="${OG.es}">`);

  /* La página está en una subcarpeta: las rutas locales salen de la raíz del sitio */
  const local = u => /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(u) ? u : u === './' ? `/${l}/` : '/' + u;
  const [cabeza, ...resto] = h.split(/(<script>[\s\S]*?<\/script>)/);
  h = [cabeza, ...resto].map(p => p.startsWith('<script>') ? p : p
    .replace(/(\s(?:src|href)=")([^"]+)"/g, (_, a, u) => a + local(u) + '"')
    .replace(/(\ssrcset=")([^"]+)"/g, (_, a, u) => a + u.split(',').map(x => local(x.trim())).join(', ') + '"')).join('');
  return h;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let mal = 0;
  for (const l of ['en', 'pt']) {
    const f = path.join(RAIZ, l, 'index.html'), nuevo = portada(l);
    if (process.argv.includes('--comprobar')) {
      if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== nuevo) { mal = 1; console.error(`${l}/index.html no está al día: node herramientas/portada_idiomas.mjs`); }
    } else { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, nuevo); }
  }
  process.exitCode = mal;
}
