// Novel wave-244 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave244 } from '../src/novelcmds-wave244.js';

test('wave244 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave244(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryboma', 'claimboma', 'ultimateboma', 'endowmentboma', 'releaseboma', 'graduationboma', 'dividendboma', 'yieldboma', 'panelboma']);
});
