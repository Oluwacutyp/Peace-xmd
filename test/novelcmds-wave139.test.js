// Novel wave-139 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave139 } from '../src/novelcmds-wave139.js';

test('wave139 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave139(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcaponier', 'dissentcaponier', 'lockcaponier', 'forfeitcaponier', 'reprievecaponier', 'royaltycaponier', 'reunioncaponier', 'resonancecaponier', 'sunsetcaponier']);
});
