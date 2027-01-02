// Novel wave-27 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave27 } from '../src/novelcmds-wave27.js';

test('wave27 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave27(name => names.push(name), {});
  assert.deepEqual(names, ['buybackseal', 'dissentseal', 'lockseal', 'forfeitseal', 'reprieveseal', 'royaltyseal', 'reunionseal', 'resonanceseal', 'sunsetseal']);
});
