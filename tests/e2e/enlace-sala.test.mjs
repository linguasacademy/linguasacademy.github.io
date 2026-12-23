/* El portapapeles es del profe: el enlace de la tarea no se copia solo.
   Antes, al crearse la tarea del estudiante (evento la:tarea), abrir.js la copiaba sin avisar y pisaba
   el enlace de la sala recién copiado con «Copiar enlace del estudiante» (Arley, 22 dic. 2026). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const abrir = readFileSync(new URL('../../assets/abrir.js', import.meta.url), 'utf8');

/* 23 dic. 2026: el recuadro «Estudiante de la clase», que mostraba ese enlace y traía su botón de copiar,
   salió de abrir.js (nadie podía abrirlo desde el 20 dic.). Lo que se cuida sigue igual: abrir.js no toca
   el portapapeles por su cuenta. */
test('abrir.js: no copia nada al portapapeles por su cuenta', () => {
  assert.doesNotMatch(abrir, /clipboard/);
});

test('abrir.js: «Continuar» (?con=) sigue avisando al tablero con quién es la clase', () => {
  assert.match(abrir, /if \(q\.get\('con'\)\) claseCon\(chip\)/);
  assert.match(abrir, /new CustomEvent\('la:estudiantes'/);
  assert.doesNotMatch(abrir, /id = 'laEst'|ventanaEstudiante/);
});
