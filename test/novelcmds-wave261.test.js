// Novel wave-261 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave261 } from '../src/novelcmds-wave261.js';

test('wave261 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave261(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackpeletower', 'dissentpeletower', 'lockpeletower', 'forfeitpeletower', 'reprievepeletower', 'royaltypeletower', 'reunionpeletower', 'resonancepeletower', 'sunsetpeletower']);
});
