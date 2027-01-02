// Novel wave-177 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave177 } from '../src/novelcmds-wave177.js';

test('wave177 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave177(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackorillon', 'dissentorillon', 'lockorillon', 'forfeitorillon', 'reprieveorillon', 'royaltyorillon', 'reunionorillon', 'resonanceorillon', 'sunsetorillon']);
});
