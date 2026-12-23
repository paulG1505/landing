import { test } from 'node:test';
import assert from 'node:assert/strict';
import { currentMonth, formatDateTime, formatRecent, formatUsd, monthLabel, shiftMonth } from './format.ts';

test('the current month is the UTC one', () => {
  assert.equal(currentMonth(new Date('2027-01-01T02:00:00Z')), '2027-01');
});

test('months move across years', () => {
  assert.equal(shiftMonth('2026-12', 1), '2027-01');
  assert.equal(shiftMonth('2026-01', -1), '2025-12');
  assert.equal(shiftMonth('2026-12', -24), '2024-12');
  assert.equal(monthLabel('2026-12'), 'Diciembre 2026');
});

test('dates are shown in Ecuador time, five hours behind UTC', () => {
  const now = new Date('2026-12-23T15:00:00Z');
  assert.equal(formatDateTime('2026-12-17T15:12:00Z', now), '17 dic 10:12');
  assert.equal(formatDateTime('2026-12-18T03:05:00Z', now), '17 dic 22:05');
  assert.equal(formatDateTime('2025-12-17T15:12:00Z', now), '17 dic 2025 10:12');
});

test('the inbox shows the time today, then yesterday, then the date', () => {
  const now = new Date('2026-12-23T15:00:00Z');
  assert.equal(formatRecent('2026-12-23T05:30:00Z', now), '00:30');
  assert.equal(formatRecent('2026-12-23T04:30:00Z', now), 'ayer');
  assert.equal(formatRecent('2026-12-17T15:00:00Z', now), '17 dic');
  assert.equal(formatRecent('2025-12-17T15:00:00Z', now), '17 dic 2025');
});

test('the cost uses a decimal comma', () => {
  assert.equal(formatUsd(3.2), 'USD 3,20');
  assert.equal(formatUsd(0), 'USD 0,00');
});
