// Novel wave-293 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave293 } from '../src/novelcmds-wave293.js';

test('wave293 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave293(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacktowerkeep', 'dissenttowerkeep', 'locktowerkeep', 'forfeittowerkeep', 'reprievetowerkeep', 'royaltytowerkeep', 'reuniontowerkeep', 'resonancetowerkeep', 'sunsettowerkeep']);
});
