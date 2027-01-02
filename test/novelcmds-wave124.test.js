// Novel wave-124 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave124 } from '../src/novelcmds-wave124.js';

test('wave124 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave124(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryglacis', 'claimglacis', 'ultimateglacis', 'endowmentglacis', 'releaseglacis', 'graduationglacis', 'dividendglacis', 'yieldglacis', 'panelglacis']);
  for (const k of ['NOVEL_COMMANDS'])
    assert.ok(out[k] !== undefined, k);
});
