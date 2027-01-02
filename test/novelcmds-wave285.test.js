// Novel wave-285 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave285 } from '../src/novelcmds-wave285.js';

test('wave285 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave285(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcurtainwall', 'dissentcurtainwall', 'lockcurtainwall', 'forfeitcurtainwall', 'reprievecurtainwall', 'royaltycurtainwall', 'reunioncurtainwall', 'resonancecurtainwall', 'sunsetcurtainwall']);
});
