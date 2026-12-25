/* Sexta auditoría (9.3): herramientas/versionar.py deja en la copia que se despliega una sola versión
   por recurso, sacada de su contenido, y no toca el repositorio. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const huella = (p) => crypto.createHash('sha1').update(fs.readFileSync(p)).digest('hex').slice(0, 10);

function copiaDelSitio() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'versionar-'));
  for (const f of ['index.html', 'estudiantes.html', 'tableros.html', 'panel.html', 'a1-en-el-cafe.html', 'vivo.js']) fs.copyFileSync(path.join(REPO, f), path.join(dir, f));
  for (const d of ['assets', 'practica']) fs.cpSync(path.join(REPO, d), path.join(dir, d), { recursive: true });
  return dir;
}
const py = (...a) => spawnSync('python3', [path.join(REPO, 'herramientas/versionar.py'), ...a], { encoding: 'utf8' });

test('versionar: cada recurso queda con la huella de su contenido, la misma en todas las páginas', () => {
  const dir = copiaDelSitio();
  const antes = fs.readFileSync(path.join(REPO, 'index.html'), 'utf8');
  assert.equal(py(dir).status, 0);
  assert.equal(py(dir, '--comprobar').status, 0, py(dir, '--comprobar').stderr);
  assert.equal(fs.readFileSync(path.join(REPO, 'index.html'), 'utf8'), antes, 'el repositorio no se toca');
  const h = huella(path.join(dir, 'practica/indice.js'));
  // la portada (25-dic) ya no carga el índice de prácticas: en ella se mira el catálogo
  assert.match(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), new RegExp(`assets/catalogo\\.js\\?v=${huella(path.join(dir, 'assets/catalogo.js'))}"`), 'index.html');
  for (const pag of ['estudiantes.html', 'tableros.html', 'panel.html']) {
    assert.match(fs.readFileSync(path.join(dir, pag), 'utf8'), new RegExp(`practica/indice\\.js\\?v=${h}"`), pag);
  }
  // practica.js pide los datos con una VERSION que cambia si cambia una práctica
  const v1 = fs.readFileSync(path.join(dir, 'assets/practica.js'), 'utf8').match(/var VERSION = '([^']+)'/)[1];
  fs.appendFileSync(path.join(dir, 'practica/datos/a1-en-el-cafe.js'), '\n');
  assert.equal(py(dir, '--comprobar').status, 1, 'con una práctica cambiada, la versión ya no está al día');
  py(dir);
  const v2 = fs.readFileSync(path.join(dir, 'assets/practica.js'), 'utf8').match(/var VERSION = '([^']+)'/)[1];
  assert.notEqual(v1, v2);
  // las versiones armadas con una variable no se tocan
  assert.match(fs.readFileSync(path.join(dir, 'assets/abrir.js'), 'utf8'), /tablero-ajustes-prueba\.js\?v=' \+ Date\.now\(\)/);
  fs.rmSync(dir, { recursive: true, force: true });
});
