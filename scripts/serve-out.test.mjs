import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { resolveFile } from './serve-out.mjs';

let parent;
let root;
before(async () => {
  parent = await mkdtemp(join(tmpdir(), 'serve-out-'));
  root = join(parent, 'out');
  await mkdir(root);
  await writeFile(join(parent, 'outside.txt'), 'outside');
  await mkdir(join(root, 'preguntas'));
  for (const name of ['index.html', 'preguntas.html', 'preguntas/data.txt']) await writeFile(join(root, name), name);
});
after(() => rm(parent, { recursive: true }));

test('clean paths answer with their html file even when a folder has the same name', async () => {
  assert.equal(await resolveFile(root, '/'), join(root, 'index.html'));
  assert.equal(await resolveFile(root, '/preguntas'), join(root, 'preguntas.html'));
  assert.equal(await resolveFile(root, '/preguntas?a=1'), join(root, 'preguntas.html'));
});

test('unknown and escaping paths find nothing', async () => {
  assert.equal(await resolveFile(root, '/nada'), null);
  assert.equal(await resolveFile(root, '/..%2foutside.txt'), null);
  assert.equal(await resolveFile(root, '/%E0%A4%A'), null);
});
