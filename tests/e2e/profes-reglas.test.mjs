/**
 * Ficha del profe (fase 4) · reglas de Realtime Database (emulador helpers/rtdb-rules.mjs).
 * - Al entrar con Google por primera vez, el profe crea profes/<uid> con su nombre y los idiomas que enseña.
 * - La ficha nace «pendiente»: solo la administración aprueba (8 dic. 2026, pedido de Arley).
 * - idiomas: { es, en, pt } con valor true; ninguna otra clave.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { RtdbRulesEvaluator } from './helpers/rtdb-rules.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');
const rules = RtdbRulesEvaluator.fromRepo(REPO);

const NUEVO = { uid: 'g1', isAnonymous: false, provider: 'google.com', token: { email: 'Ana@x.co', email_verified: true } };
const ficha = (extra = {}) => ({ nombre: 'Ana Ruiz', correo: 'ana@x.co', idioma: 'varios', idiomas: { es: true, en: true }, mensaje: '', estado: 'pendiente', creado: 1763460000000, ...extra });

test('Ficha del profe · se crea con los idiomas que enseña', () => {
  assert.equal(rules.canWrite('profes/g1', ficha(), NUEVO, {}).allowed, true, 'dos idiomas');
  assert.equal(rules.canWrite('profes/g1', ficha({ idioma: 'pt', idiomas: { pt: true } }), NUEVO, {}).allowed, true, 'uno');
});

test('Ficha del profe · idiomas solo acepta es, en y pt con valor true', () => {
  assert.equal(rules.canWrite('profes/g1', ficha({ idiomas: { fr: true } }), NUEVO, {}).allowed, false, 'idioma desconocido');
  assert.equal(rules.canWrite('profes/g1', ficha({ idiomas: { es: 'si' } }), NUEVO, {}).allowed, false, 'valor que no es true');
  assert.equal(rules.canWrite('profes/g1', ficha({ idiomas: 'es' }), NUEVO, {}).allowed, false, 'texto en vez de casillas');
});

test('Ficha del profe · no se reescribe una ficha que ya existe', () => {
  const db = { profes: { g1: ficha() } };
  assert.equal(rules.canWrite('profes/g1', ficha({ nombre: 'Otra' }), NUEVO, db).allowed, false);
});

test('Acceso del profe · la ficha nace pendiente y solo la administración aprueba', () => {
  const ADMIN = { uid: 'admin1', isAnonymous: false, provider: 'password' };
  const ANON = { uid: 'g1', isAnonymous: true, provider: 'anonymous' };
  const adm = { admins: { admin1: true } };
  assert.equal(rules.canWrite('profes/g1', ficha({ estado: 'aprobado' }), NUEVO, {}).allowed, false, 'no nace aprobada');
  assert.equal(rules.canWrite('profes/g1', ficha({ estado: 'rechazado' }), NUEVO, {}).allowed, false, 'ni rechazada');
  assert.equal(rules.canWrite('profes/g1', ficha(), ANON, {}).allowed, false, 'anónimo no pide acceso');
  const db = { ...adm, profes: { g1: ficha() } };
  assert.equal(rules.canWrite('profes/g1/estado', 'aprobado', NUEVO, db).allowed, false, 'no se aprueba a sí mismo');
  assert.equal(rules.canWrite('profes/g1/estado', 'aprobado', { uid: 'g2', isAnonymous: false, provider: 'google.com' }, db).allowed, false, 'otro tampoco');
  assert.equal(rules.canWrite('profes/g1/estado', 'aprobado', ADMIN, db).allowed, true, 'la administración aprueba');
  assert.equal(rules.canWrite('profes/g1/estado', 'rechazado', ADMIN, db).allowed, true, 'o rechaza');
  const rech = { ...adm, profes: { g1: ficha({ estado: 'rechazado' }) } };
  assert.equal(rules.canWrite('profes/g1/estado', 'pendiente', NUEVO, rech).allowed, false, 'un rechazado no vuelve a pendiente');
  assert.equal(rules.canWrite('profes/g1', null, NUEVO, rech).allowed, false, 'ni borra su ficha para pedir otra vez');
});

test('Acceso del profe · el correo de la solicitud es el de la cuenta con la que entró', () => {
  assert.equal(rules.canWrite('profes/g1', ficha({ correo: 'otra@x.co' }), NUEVO, {}).allowed, false, 'correo de otra persona');
  assert.equal(rules.canWrite('profes/g1', ficha(), NUEVO, {}).allowed, true, 'el suyo, en minúsculas');
  assert.equal(rules.canWrite('profes/g1', ficha(), { ...NUEVO, token: { email: 'ana@x.co', email_verified: false } }, {}).allowed, false, 'correo sin comprobar');
});
