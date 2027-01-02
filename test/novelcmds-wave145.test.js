// Novel wave-145 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave145 } from '../src/novelcmds-wave145.js';

test('wave145 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave145(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackparapet', 'dissentparapet', 'lockparapet', 'forfeitparapet', 'reprieveparapet', 'royaltyparapet', 'reunionparapet', 'resonanceparapet', 'sunsetparapet']);
});
