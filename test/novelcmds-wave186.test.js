// Novel wave-186 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave186 } from '../src/novelcmds-wave186.js';

test('wave186 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave186(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerybatter', 'claimbatter', 'ultimatebatter', 'endowmentbatter', 'releasebatter', 'graduationbatter', 'dividendbatter', 'yieldbatter', 'panelbatter']);
});
