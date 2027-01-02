// Novel wave-158 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave158 } from '../src/novelcmds-wave158.js';

test('wave158 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave158(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerybonnet', 'claimbonnet', 'ultimatebonnet', 'endowmentbonnet', 'releasebonnet', 'graduationbonnet', 'dividendbonnet', 'yieldbonnet', 'panelbonnet']);
});
