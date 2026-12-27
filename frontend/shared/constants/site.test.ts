import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PORTAL_URL } from './site.ts';
import { es } from '../lib/i18n/translations/es.ts';
import { en } from '../lib/i18n/translations/en.ts';

test('the portal has its own host', () => {
  assert.equal(PORTAL_URL, 'https://portal.aiworks.lat');
});

test('the portal links are named in both languages', () => {
  assert.deepEqual([es.header.signIn, es.footer.portal], ['Ingresar', 'Portal de clientes']);
  assert.deepEqual([en.header.signIn, en.footer.portal], ['Sign in', 'Client portal']);
});
