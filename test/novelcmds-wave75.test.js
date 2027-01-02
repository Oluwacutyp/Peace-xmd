// Novel wave-75 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave75 } from '../src/novelcmds-wave75.js';

test('wave75 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave75(name => names.push(name), {});
  assert.deepEqual(names, ['buybackbarrow', 'dissentbarrow', 'lockbarrow', 'forfeitbarrow', 'reprievebarrow', 'royaltybarrow', 'reunionbarrow', 'resonancebarrow', 'sunsetbarrow']);
});
