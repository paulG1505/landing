import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { fetchConversation, fetchInbox, fetchSummary, sendCode, sendPassword, signOut } from './api.ts';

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
  assert.deepEqual(await sendPassword('test-user', 'clave-de-prueba'), { ok: true, challenge: 'c1' });
  const { url, init } = sent!;
  assert.match(url, /\/consola\/login$/);
  assert.equal(init.credentials, 'include');
  assert.equal(new Headers(init.headers).get('X-Consola'), '1');
  assert.deepEqual(JSON.parse(init.body as string), { usuario: 'test-user', clave: 'clave-de-prueba' });
});

test('password: a 200 without a challenge is an error', async () => {
  globalThis.fetch = answer(200, {});
  assert.deepEqual(await sendPassword('test-user', 'x'), { ok: false, reason: 'error' });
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
  assert.deepEqual(await sendPassword('test-user', 'x'), { ok: false, reason: 'busy' });
  globalThis.fetch = answer(500, {});
  assert.deepEqual(await sendPassword('test-user', 'x'), { ok: false, reason: 'error' });
});

test('429 rounds Retry-After up to minutes, or null when missing or invalid', async () => {
  for (const [header, minutes] of [['300', 5], ['61', 2], ['0', 1]] as const) {
    globalThis.fetch = answer(429, {}, { 'Retry-After': header });
    assert.deepEqual(await sendPassword('test-user', 'x'), { ok: false, reason: 'wait', minutes });
  }
  globalThis.fetch = answer(429, {});
  assert.deepEqual(await sendPassword('test-user', 'x'), { ok: false, reason: 'wait', minutes: null });
  globalThis.fetch = answer(429, {}, { 'Retry-After': 'soon' });
  assert.deepEqual(await sendPassword('test-user', 'x'), { ok: false, reason: 'wait', minutes: null });
});

test('a failed connection and a request that never answers are network errors', async (t) => {
  globalThis.fetch = (async () => {
    throw new TypeError('offline');
  }) as typeof fetch;
  assert.deepEqual(await sendPassword('test-user', 'x'), { ok: false, reason: 'network' });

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

test('summary: asks for the month with credentials and reads the counters', async () => {
  let sent: { url: string; init: RequestInit } | null = null;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent = { url, init };
    return new Response(
      JSON.stringify({ mes: '2026-12', web: 31, whatsapp: 17, leads: 6, atendidas_humano: 4, costo_usd: 3.2 }),
    );
  }) as typeof fetch;
  assert.deepEqual(await fetchSummary('2026-12'), {
    ok: true,
    data: { web: 31, whatsapp: 17, leads: 6, handledByPerson: 4, costUsd: 3.2 },
  });
  assert.match(sent!.url, /\/consola\/resumen\?mes=2026-12$/);
  assert.equal(sent!.init.method, 'GET');
  assert.equal(sent!.init.credentials, 'include');
});

test('inbox: sends the channel and the cursor untouched, and keeps the next one', async () => {
  let url = '';
  globalThis.fetch = (async (target: string) => {
    url = target;
    return new Response(
      JSON.stringify({
        conversaciones: [
          { id: 7, canal: 'whatsapp', contacto: '•••• 042', empresa: null, cargo: null, actualizada: '2026-12-17T15:04:05Z', vista_previa: '<b>hola</b>' },
        ],
        siguiente: '2026-12-17 15:04:05_7',
      }),
    );
  }) as typeof fetch;
  assert.deepEqual(await fetchInbox('whatsapp', '2026-12-18 10:00:00_9'), {
    ok: true,
    data: {
      conversations: [
        { id: 7, channel: 'whatsapp', contact: '•••• 042', company: null, jobTitle: null, updatedAt: '2026-12-17T15:04:05Z', preview: '<b>hola</b>' },
      ],
      next: '2026-12-17 15:04:05_7',
    },
  });
  const query = new URL(url).searchParams;
  assert.equal(query.get('canal'), 'whatsapp');
  assert.equal(query.get('antes'), '2026-12-18 10:00:00_9');
  await fetchInbox(null, null);
  assert.match(url, /\/consola\/conversaciones$/);
});

test('conversation: reads who spoke and accepts a message without time', async () => {
  globalThis.fetch = answer(200, {
    id: 7, canal: 'web', contacto: 'Visitante web', empresa: 'Clínica Ejemplo', cargo: 'Administración',
    atendida_humano: true, creada: '2026-12-17T15:00:00Z',
    mensajes: [
      { quien: 'cliente', texto: 'Hola', hora: null },
      { quien: 'persona', texto: 'Buenas', hora: '2026-12-17T15:04:05Z' },
    ],
  });
  const result = await fetchConversation(7);
  assert.ok(result.ok);
  assert.equal(result.data.handledByPerson, true);
  assert.deepEqual(result.data.messages, [
    { speaker: 'cliente', text: 'Hola', time: null },
    { speaker: 'persona', text: 'Buenas', time: '2026-12-17T15:04:05Z' },
  ]);
});

test('reads: 401 is an expired session, 404 a missing conversation, the rest a failure', async () => {
  globalThis.fetch = answer(401, {});
  assert.deepEqual(await fetchInbox(null, null), { ok: false, reason: 'expired' });
  globalThis.fetch = answer(404, {});
  assert.deepEqual(await fetchConversation(7), { ok: false, reason: 'missing' });
  globalThis.fetch = answer(503, {});
  assert.deepEqual(await fetchSummary('2026-12'), { ok: false, reason: 'failed' });
  globalThis.fetch = answer(200, { inesperado: true });
  assert.deepEqual(await fetchInbox(null, null), { ok: false, reason: 'failed' });
  assert.deepEqual(await fetchConversation(7), { ok: false, reason: 'failed' });
  globalThis.fetch = (async () => {
    throw new TypeError('offline');
  }) as typeof fetch;
  assert.deepEqual(await fetchSummary('2026-12'), { ok: false, reason: 'failed' });
});

test('reads: a 200 with another shape is a failure, not an empty month', async () => {
  globalThis.fetch = answer(200, {});
  assert.deepEqual(await fetchSummary('2026-12'), { ok: false, reason: 'failed' });
  globalThis.fetch = answer(200, {
    id: 7, canal: 'web', contacto: 'Visitante web', empresa: null, cargo: null,
    atendida_humano: false, creada: '2026-12-17T15:00:00Z',
    mensajes: [{ quien: 'desconocido', texto: 'Hola', hora: null }],
  });
  assert.deepEqual(await fetchConversation(7), { ok: false, reason: 'failed' });
});

test('reads: conversations never stay in the browser cache', async () => {
  let cache: RequestCache | undefined;
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    cache = init.cache;
    return new Response('{}');
  }) as typeof fetch;
  await fetchConversation(7);
  assert.equal(cache, 'no-store');
});

test('a body that never arrives ends after the timeout', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    const body = new ReadableStream({
      start: (controller) =>
        init.signal?.addEventListener('abort', () => controller.error(new DOMException('aborted', 'AbortError'))),
    });
    return new Response(body);
  }) as typeof fetch;
  const pending = fetchSummary('2026-12');
  await new Promise((resolve) => setImmediate(resolve));
  t.mock.timers.tick(20_000);
  assert.deepEqual(await pending, { ok: false, reason: 'failed' });
});
