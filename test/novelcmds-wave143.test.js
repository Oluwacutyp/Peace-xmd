// Novel wave-143 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave143 } from '../src/novelcmds-wave143.js';

test('wave143 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave143(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcoveredway', 'dissentcoveredway', 'lockcoveredway', 'forfeitcoveredway', 'reprievecoveredway', 'royaltycoveredway', 'reunioncoveredway', 'resonancecoveredway', 'sunsetcoveredway']);
});
