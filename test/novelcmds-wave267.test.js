// Novel wave-267 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave267 } from '../src/novelcmds-wave267.js';

test('wave267 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave267(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcitadelkeep', 'dissentcitadelkeep', 'lockcitadelkeep', 'forfeitcitadelkeep', 'reprievecitadelkeep', 'royaltycitadelkeep', 'reunioncitadelkeep', 'resonancecitadelkeep', 'sunsetcitadelkeep']);
});
