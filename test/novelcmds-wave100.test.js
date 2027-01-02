// Novel wave-100 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave100 } from '../src/novelcmds-wave100.js';

test('wave100 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave100(name => names.push(name), {});
  assert.deepEqual(names, ['forgerymotte', 'claimmotte', 'ultimatemotte', 'endowmentmotte', 'releasemotte', 'graduationmotte', 'dividendmotte', 'yieldmotte', 'panelmotte']);
});
