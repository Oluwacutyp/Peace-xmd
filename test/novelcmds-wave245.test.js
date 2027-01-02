// Novel wave-245 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave245 } from '../src/novelcmds-wave245.js';

test('wave245 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave245(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackkraal', 'dissentkraal', 'lockkraal', 'forfeitkraal', 'reprievekraal', 'royaltykraal', 'reunionkraal', 'resonancekraal', 'sunsetkraal']);
});
