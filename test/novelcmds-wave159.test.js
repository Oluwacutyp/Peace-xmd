// Novel wave-159 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave159 } from '../src/novelcmds-wave159.js';

test('wave159 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave159(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcounterslope', 'dissentcounterslope', 'lockcounterslope', 'forfeitcounterslope', 'reprievecounterslope', 'royaltycounterslope', 'reunioncounterslope', 'resonancecounterslope', 'sunsetcounterslope']);
});
