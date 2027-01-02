// Novel wave-241 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave241 } from '../src/novelcmds-wave241.js';

test('wave241 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave241(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackzareba', 'dissentzareba', 'lockzareba', 'forfeitzareba', 'reprievezareba', 'royaltyzareba', 'reunionzareba', 'resonancezareba', 'sunsetzareba']);
});
