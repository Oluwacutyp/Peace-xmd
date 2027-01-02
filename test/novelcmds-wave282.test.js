// Novel wave-282 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave282 } from '../src/novelcmds-wave282.js';

test('wave282 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave282(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerymottekeep', 'claimmottekeep', 'ultimatemottekeep', 'endowmentmottekeep', 'releasemottekeep', 'graduationmottekeep', 'dividendmottekeep', 'yieldmottekeep', 'panelmottekeep']);
});
