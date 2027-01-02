// Novel wave-141 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave141 } from '../src/novelcmds-wave141.js';

test('wave141 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave141(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcounterscarp', 'dissentcounterscarp', 'lockcounterscarp', 'forfeitcounterscarp', 'reprievecounterscarp', 'royaltycounterscarp', 'reunioncounterscarp', 'resonancecounterscarp', 'sunsetcounterscarp']);
});
