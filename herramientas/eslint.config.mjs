/* Vigilante de estilo del JavaScript del sitio (auditoría de código, 23-dic-2026).
   Lo corre «Verificar» y «Publicar»:  npx --yes eslint@9.39.5 -c herramientas/eslint.config.mjs assets vivo.js practica
   Solo lleva reglas que el código ya cumple y que señalan un fallo, no un gusto: lo que nadie usa, lo que
   nunca se ejecuta y lo que está escrito dos veces. Sin dependencias: no usa paquetes fuera de ESLint. */

/* El motor de los tableros (se carga en clase) conserva por ahora sus restos sin uso: tocarlo exige la matriz
   completa de navegadores. Cuando se limpie, se quita de esta lista. */
const MOTOR = ['assets/tablero-ajustes.js', 'assets/tablero-ajustes-prueba.js', 'assets/lino-libro.js', 'vivo.js'];

const reglas = {
  'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }],
  /* un catch vacío tiene que decir por qué calla (un comentario basta); el que puede esconder un fallo, avisa por consola */
  'no-empty': 'error',
  'no-dupe-keys': 'error',
  'no-dupe-args': 'error',
  'no-dupe-else-if': 'error',
  'no-duplicate-case': 'error',
  'no-unreachable': 'error',
  'no-constant-condition': 'error',
  'no-func-assign': 'error',
  'no-self-assign': 'error',
  'no-debugger': 'error',
  'no-cond-assign': 'error',
  'no-unsafe-finally': 'error',
  'no-sparse-arrays': 'error',
  'use-isnan': 'error',
  'valid-typeof': 'error',
};

export default [
  { files: ['**/*.js'], languageOptions: { ecmaVersion: 2023, sourceType: 'script' }, rules: reglas },
  { files: MOTOR, rules: { 'no-empty': 'off', 'no-unused-vars': 'off', 'no-constant-condition': 'off', 'no-func-assign': 'off' } },
];
