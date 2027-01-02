// Novel wave-221 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave221 } from '../src/novelcmds-wave221.js';

test('wave221 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave221(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackblockhouse', 'dissentblockhouse', 'lockblockhouse', 'forfeitblockhouse', 'reprieveblockhouse', 'royaltyblockhouse', 'reunionblockhouse', 'resonanceblockhouse', 'sunsetblockhouse']);
});
