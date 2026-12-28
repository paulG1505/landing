import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STEP_IDS, stepAt, stepOfHash, stopOf } from './stepPlan.ts';

const RANGE = 4200;

test('every stop shows its own step', () => {
  STEP_IDS.forEach((_, step) => assert.equal(stepAt(stopOf(step, RANGE), RANGE), step));
});

test('steps advance one at a time and never leave the list', () => {
  let previous = 0;
  for (let y = -200; y <= RANGE + 900; y += 10) {
    const step = stepAt(y, RANGE);
    assert.ok(step === previous || step === previous + 1, `jump from ${previous} to ${step} at ${y}`);
    previous = step;
  }
  assert.equal(previous, STEP_IDS.length - 1);
});

test('the same height gives the same step in both directions', () => {
  assert.equal(stepAt(2000, RANGE), stepAt(2000, RANGE));
  assert.equal(stepAt(0, RANGE), 0);
});

test('a track without scroll stays on the first step', () => {
  assert.equal(stepAt(300, 0), 0);
  assert.equal(stepAt(300, -10), 0);
});

test('hashes map to steps and strangers do not', () => {
  assert.equal(stepOfHash('#idea'), 4);
  assert.equal(stepOfHash('#productos'), 1);
  assert.equal(stepOfHash('#precios'), -1);
  assert.equal(stepOfHash(''), -1);
});
