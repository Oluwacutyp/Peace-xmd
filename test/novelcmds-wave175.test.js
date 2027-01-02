// Novel wave-175 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave175 } from '../src/novelcmds-wave175.js';

test('wave175 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave175(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcavalier', 'dissentcavalier', 'lockcavalier', 'forfeitcavalier', 'reprievecavalier', 'royaltycavalier', 'reunioncavalier', 'resonancecavalier', 'sunsetcavalier']);
});
