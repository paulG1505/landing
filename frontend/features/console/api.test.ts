import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { sendCode, sendPassword, signOut } from './api.ts';

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const answer = (status: number, body: unknown = null, headers: Record<string, string> = {}) =>
  (async () => new Response(body === null ? null : JSON.stringify(body), { status, headers })) as typeof fetch;

test('password: sends the console header and credentials, and returns the challenge', async () => {
  let sent: { url: string; init: RequestInit } | null = null;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent = { url, init };
    return new Response(JSON.stringify({ desafio: 'c1' }), { status: 200 });
  }) as typeof fetch;
  assert.deepEqual(await sendPassword('katty', 'clave-de-prueba'), { ok: true, challenge: 'c1' });
  const { url, init } = sent!;
  assert.match(url, /\/consola\/login$/);
  assert.equal(init.credentials, 'include');
  assert.equal(new Headers(init.headers).get('X-Consola'), '1');
  assert.deepEqual(JSON.parse(init.body as string), { usuario: 'katty', clave: 'clave-de-prueba' });
});

test('password: a 200 without a challenge is an error', async () => {
  globalThis.fetch = answer(200, {});
  assert.deepEqual(await sendPassword('katty', 'x'), { ok: false, reason: 'error' });
});

test('code: 204 opens the session', async () => {
  let body = '';
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    body = init.body as string;
    return new Response(null, { status: 204 });
  }) as typeof fetch;
  assert.deepEqual(await sendCode('c1', '123456'), { ok: true });
  assert.deepEqual(JSON.parse(body), { desafio: 'c1', codigo: '123456' });
});

test('401, 503 and other statuses keep their own reason', async () => {
  globalThis.fetch = answer(401, {});
  assert.deepEqual(await sendCode('c1', '123456'), { ok: false, reason: 'rejected' });
  globalThis.fetch = answer(503, {});
  assert.deepEqual(await sendPassword('katty', 'x'), { ok: false, reason: 'busy' });
  globalThis.fetch = answer(500, {});
  assert.deepEqual(await sendPassword('katty', 'x'), { ok: false, reason: 'error' });
});

test('429 rounds Retry-After up to minutes, or null when missing or invalid', async () => {
  for (const [header, minutes] of [['300', 5], ['61', 2], ['0', 1]] as const) {
    globalThis.fetch = answer(429, {}, { 'Retry-After': header });
    assert.deepEqual(await sendPassword('katty', 'x'), { ok: false, reason: 'wait', minutes });
  }
  globalThis.fetch = answer(429, {});
  assert.deepEqual(await sendPassword('katty', 'x'), { ok: false, reason: 'wait', minutes: null });
  globalThis.fetch = answer(429, {}, { 'Retry-After': 'soon' });
  assert.deepEqual(await sendPassword('katty', 'x'), { ok: false, reason: 'wait', minutes: null });
});

test('a failed connection and a request that never answers are network errors', async (t) => {
  globalThis.fetch = (async () => {
    throw new TypeError('offline');
  }) as typeof fetch;
  assert.deepEqual(await sendPassword('katty', 'x'), { ok: false, reason: 'network' });

  t.mock.timers.enable({ apis: ['setTimeout'] });
  globalThis.fetch = ((_url: string, init: RequestInit) =>
    new Promise((_resolve, reject) => {
      init.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
    })) as typeof fetch;
  const pending = sendCode('c1', '123456');
  t.mock.timers.tick(20_000);
  assert.deepEqual(await pending, { ok: false, reason: 'network' });
});

test('sign out: an already closed session counts as signed out', async () => {
  globalThis.fetch = answer(204);
  assert.equal(await signOut(), true);
  globalThis.fetch = answer(401, {});
  assert.equal(await signOut(), true);
  globalThis.fetch = answer(500, {});
  assert.equal(await signOut(), false);
});
