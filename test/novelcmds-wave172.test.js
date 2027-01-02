// Novel wave-172 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave172 } from '../src/novelcmds-wave172.js';

test('wave172 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave172(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerybastionette', 'claimbastionette', 'ultimatebastionette', 'endowmentbastionette', 'releasebastionette', 'graduationbastionette', 'dividendbastionette', 'yieldbastionette', 'panelbastionette']);
});
