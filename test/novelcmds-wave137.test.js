// Novel wave-137 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave137 } from '../src/novelcmds-wave137.js';

test('wave137 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave137(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacktenaille', 'dissenttenaille', 'locktenaille', 'forfeittenaille', 'reprievetenaille', 'royaltytenaille', 'reuniontenaille', 'resonancetenaille', 'sunsettenaille']);
});
