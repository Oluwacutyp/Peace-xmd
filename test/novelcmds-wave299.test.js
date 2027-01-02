// Novel wave-299 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave299 } from '../src/novelcmds-wave299.js';

test('wave299 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave299(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackouterkeep', 'dissentouterkeep', 'lockouterkeep', 'forfeitouterkeep', 'reprieveouterkeep', 'royaltyouterkeep', 'reunionouterkeep', 'resonanceouterkeep', 'sunsetouterkeep']);
});
