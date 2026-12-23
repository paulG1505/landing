import { test } from 'node:test';
import assert from 'node:assert/strict';
import { challengeIsSpent, cleanCode, failureMessage } from './loginRules.ts';

test('the wait message gives the minutes only when they are known', () => {
  assert.equal(failureMessage({ ok: false, reason: 'wait', minutes: 5 }, 'password'), 'Demasiados intentos. Prueba en 5 minutos');
  assert.equal(failureMessage({ ok: false, reason: 'wait', minutes: 1 }, 'password'), 'Demasiados intentos. Prueba en 1 minuto');
  assert.equal(failureMessage({ ok: false, reason: 'wait', minutes: null }, 'password'), 'Demasiados intentos. Prueba más tarde');
});

test('a rejection never says which field was wrong', () => {
  assert.equal(failureMessage({ ok: false, reason: 'rejected' }, 'password'), 'Usuario o contraseña incorrectos');
  assert.equal(failureMessage({ ok: false, reason: 'rejected' }, 'code'), 'Usuario, contraseña o código incorrectos');
});

test('a pasted code keeps only its first six digits', () => {
  assert.equal(cleanCode('123 456'), '123456');
  assert.equal(cleanCode('12a34567890'), '123456');
});

test('a challenge is spent after three rejections or five minutes', () => {
  assert.equal(challengeIsSpent(2, 60_000), false);
  assert.equal(challengeIsSpent(3, 60_000), true);
  assert.equal(challengeIsSpent(1, 300_000), true);
});
