import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { LOCALE_KEY, localeScript } from './locale.ts';

function run({ languages, saved, path = '/', blocked = false }: { languages: string[]; saved?: string; path?: string; blocked?: boolean }) {
  const root = { lang: 'en', dataset: {} as Record<string, string> };
  const timers: (() => void)[] = [];
  runInNewContext(localeScript(), {
    document: { documentElement: root },
    navigator: { languages, language: languages[0] },
    location: { pathname: path },
    localStorage: {
      getItem: () => {
        if (blocked) throw new Error('blocked');
        return saved ?? null;
      },
    },
    setTimeout: (done: () => void) => timers.push(done),
  });
  return { root, timers };
}

const choice = (locale: string) => JSON.stringify({ state: { locale }, version: 0 });

test('the browser language decides on a first visit', () => {
  assert.equal(run({ languages: ['es-EC', 'en'] }).root.lang, 'es');
  assert.equal(run({ languages: ['en-US', 'es'] }).root.lang, 'en');
  assert.equal(run({ languages: ['pt-BR', 'es'] }).root.lang, 'es');
  assert.equal(run({ languages: ['fr-FR'] }).root.lang, 'en');
  assert.equal(run({ languages: [] }).root.lang, 'en');
});

test('a saved choice wins over the browser', () => {
  assert.equal(run({ languages: ['es-EC'], saved: choice('en') }).root.lang, 'en');
  assert.equal(run({ languages: ['en-US'], saved: choice('es') }).root.lang, 'es');
});

test('broken or blocked storage falls back to the browser', () => {
  assert.equal(run({ languages: ['es'], saved: '{oops' }).root.lang, 'es');
  assert.equal(run({ languages: ['es'], saved: choice('fr') }).root.lang, 'es');
  assert.equal(run({ languages: ['es'], blocked: true }).root.lang, 'es');
});

test('only Spanish waits for the swap, and never for long', () => {
  assert.equal('localePending' in run({ languages: ['en'] }).root.dataset, false);
  const { root, timers } = run({ languages: ['es'] });
  assert.equal('localePending' in root.dataset, true);
  timers.forEach((done) => done());
  assert.equal('localePending' in root.dataset, false);
});

test('the head script and the store share the storage key', () => {
  assert.ok(localeScript().includes(`'${LOCALE_KEY}'`));
});

test('the portal redirect page is left alone', () => {
  assert.deepEqual(run({ languages: ['es'], path: '/consola' }).root, { lang: 'en', dataset: {} });
});
