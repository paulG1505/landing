import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRichText } from './richText.ts';

test('a plain paragraph is one text segment', () => {
  assert.deepEqual(parseRichText('Hola (a todos).'), [{ kind: 'text', text: 'Hola (a todos).' }]);
});

test('the email and the links are separated from the text', () => {
  assert.deepEqual(parseRichText('A {email} o [uno](https://a.co/x) y [dos](https://b.co).'), [
    { kind: 'text', text: 'A ' },
    { kind: 'email' },
    { kind: 'text', text: ' o ' },
    { kind: 'link', text: 'uno', href: 'https://a.co/x' },
    { kind: 'text', text: ' y ' },
    { kind: 'link', text: 'dos', href: 'https://b.co' },
    { kind: 'text', text: '.' },
  ]);
});
