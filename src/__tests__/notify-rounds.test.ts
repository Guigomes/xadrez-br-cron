import { test } from 'node:test';
import assert from 'node:assert/strict';
import { roundsWorthNotifying } from '../notify-rounds.js';

test('tournament imported late notifies only the last two rounds', () => {
  const candidates = new Map(Array.from({ length: 9 }, (_, i) => [`r${i + 1}`, i + 1] as [string, number]));
  assert.deepEqual(roundsWorthNotifying(candidates, 9), ['r8', 'r9']);
});

test('normal cycle keeps the current round and the late results of the previous one', () => {
  assert.deepEqual(roundsWorthNotifying(new Map([['r5', 5], ['r4', 4]]), 5), ['r4', 'r5']);
});

test('old round corrected by the arbiter is saved but not notified', () => {
  assert.deepEqual(roundsWorthNotifying(new Map([['r2', 2]]), 6), []);
});

test('first round of a new tournament is notified', () => {
  assert.deepEqual(roundsWorthNotifying(new Map([['r1', 1]]), 1), ['r1']);
});
