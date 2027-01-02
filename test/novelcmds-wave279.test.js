// Novel wave-279 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave279 } from '../src/novelcmds-wave279.js';

test('wave279 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave279(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackdonjonkeep', 'dissentdonjonkeep', 'lockdonjonkeep', 'forfeitdonjonkeep', 'reprievedonjonkeep', 'royaltydonjonkeep', 'reuniondonjonkeep', 'resonancedonjonkeep', 'sunsetdonjonkeep']);
});
