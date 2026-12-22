/* El portapapeles es del profe: el enlace de la tarea no se copia solo.
   Antes, al crearse la tarea del estudiante (evento la:tarea), abrir.js la copiaba sin avisar y pisaba
   el enlace de la sala recién copiado con «Copiar enlace del estudiante» (Arley, 22 dic. 2026). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const abrir = readFileSync(new URL('../../assets/abrir.js', import.meta.url), 'utf8');

test('abrir.js: el aviso la:tarea muestra el enlace, pero no lo copia', () => {
  const i = abrir.indexOf("addEventListener('la:tarea'");
  assert.ok(i > 0, 'sigue existiendo el oyente de la:tarea');
  const oyente = abrir.slice(i, abrir.indexOf('});', i));
  assert.match(oyente, /mostrarTarea\('listo'\)/);
  assert.doesNotMatch(oyente, /copiarTarea|clipboard/);
});

test('abrir.js: el enlace de la tarea solo se copia con su botón', () => {
  assert.equal((abrir.match(/clipboard\.writeText/g) || []).length, 1);
  assert.match(abrir, /zCopiar\.addEventListener\('click', \(\) => copiarTarea\(\)\)/);
});
