// Novel wave-132 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave132 } from '../src/novelcmds-wave132.js';

test('wave132 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave132(name => names.push(name), {});
  assert.deepEqual(names, ['forgerybarbette', 'claimbarbette', 'ultimatebarbette', 'endowmentbarbette', 'releasebarbette', 'graduationbarbette', 'dividendbarbette', 'yieldbarbette', 'panelbarbette']);
});
