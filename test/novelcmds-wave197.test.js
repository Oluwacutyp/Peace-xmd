// Novel wave-197 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave197 } from '../src/novelcmds-wave197.js';

test('wave197 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave197(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacksalient', 'dissentsalient', 'locksalient', 'forfeitsalient', 'reprievesalient', 'royaltysalient', 'reunionsalient', 'resonancesalient', 'sunsetsalient']);
});
