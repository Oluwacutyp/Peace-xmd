// Novel wave-62 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave62 } from '../src/novelcmds-wave62.js';

test('wave62 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave62(name => names.push(name), {});
  assert.deepEqual(names, ['forgerypylon', 'claimpylon', 'ultimatepylon', 'endowmentpylon', 'releasepylon', 'graduationpylon', 'dividendpylon', 'yieldpylon', 'panelpylon']);
});
