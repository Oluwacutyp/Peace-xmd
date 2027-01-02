// Novel wave-210 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave210 } from '../src/novelcmds-wave210.js';

test('wave210 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave210(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerybulwark', 'claimbulwark', 'ultimatebulwark', 'endowmentbulwark', 'releasebulwark', 'graduationbulwark', 'dividendbulwark', 'yieldbulwark', 'panelbulwark']);
});
