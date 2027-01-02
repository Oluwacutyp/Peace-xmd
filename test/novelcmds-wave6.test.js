// Novel wave-6 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave6 } from '../src/novelcmds-wave6.js';

test('wave6 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave6(name => names.push(name), {});
  assert.deepEqual(names, ['heirduel', 'raidhard', 'mayorlaw', 'mutbreed', 'antiduel', 'petprimordial', 'vendettaboard', 'heirfaction']);
});
