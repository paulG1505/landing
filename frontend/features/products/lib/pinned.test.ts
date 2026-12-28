import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { localeScript } from '../../../shared/lib/i18n/locale.ts';
import { PINNED_QUERY, pinnedScript } from './pinned.ts';

function run(source: string, { matches = true, ready = false } = {}) {
  const classes = new Set<string>();
  const timers: (() => void)[] = [];
  const asked: string[] = [];
  const dataset: Record<string, string> = {};
  runInNewContext(source, {
    document: {
      documentElement: {
        lang: 'en',
        dataset,
        classList: { add: (name: string) => classes.add(name), remove: (name: string) => classes.delete(name) },
      },
    },
    matchMedia: (query: string) => {
      asked.push(query);
      return { matches };
    },
    navigator: { languages: ['es'] },
    location: { pathname: '/' },
    localStorage: { getItem: () => null },
    setTimeout: (done: () => void) => timers.push(done),
  });
  const first = [...classes];
  if (ready) dataset.steps = '';
  timers.forEach((done) => done());
  return { first, last: [...classes], asked };
}

test('pins only when the window allows it', () => {
  assert.deepEqual(run(pinnedScript()).first, ['pinned']);
  assert.deepEqual(run(pinnedScript(), { matches: false }).first, []);
  assert.deepEqual(run(pinnedScript()).asked, [PINNED_QUERY]);
});

test('goes back to the stacked version when the page never comes alive', () => {
  assert.deepEqual(run(pinnedScript()).last, []);
  assert.deepEqual(run(pinnedScript(), { ready: true }).last, ['pinned']);
});

test('both head scripts run when joined in either order', () => {
  assert.deepEqual(run(localeScript() + pinnedScript()).first, ['pinned']);
  assert.deepEqual(run(pinnedScript() + localeScript()).first, ['pinned']);
});
