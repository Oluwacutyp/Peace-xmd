// Novel wave-189 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave189 } from '../src/novelcmds-wave189.js';

test('wave189 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave189(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackenceinte', 'dissentenceinte', 'lockenceinte', 'forfeitenceinte', 'reprieveenceinte', 'royaltyenceinte', 'reunionenceinte', 'resonanceenceinte', 'sunsetenceinte']);
});
