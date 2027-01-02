// Novel wave-266 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave266 } from '../src/novelcmds-wave266.js';

test('wave266 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave266(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerybastionkeep', 'claimbastionkeep', 'ultimatebastionkeep', 'endowmentbastionkeep', 'releasebastionkeep', 'graduationbastionkeep', 'dividendbastionkeep', 'yieldbastionkeep', 'panelbastionkeep']);
});
