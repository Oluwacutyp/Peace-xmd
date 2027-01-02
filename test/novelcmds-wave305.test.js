// Novel wave-305 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave305 } from '../src/novelcmds-wave305.js';

test('wave305 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave305(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackstonekeep', 'dissentstonekeep', 'lockstonekeep', 'forfeitstonekeep', 'reprievestonekeep', 'royaltystonekeep', 'reunionstonekeep', 'resonancestonekeep', 'sunsetstonekeep']);
});
