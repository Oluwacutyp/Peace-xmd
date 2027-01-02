// Novel wave-211 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave211 } from '../src/novelcmds-wave211.js';

test('wave211 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave211(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackstockade', 'dissentstockade', 'lockstockade', 'forfeitstockade', 'reprievestockade', 'royaltystockade', 'reunionstockade', 'resonancestockade', 'sunsetstockade']);
});
