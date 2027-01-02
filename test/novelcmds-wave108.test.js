// Novel wave-108 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave108 } from '../src/novelcmds-wave108.js';

test('wave108 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave108(name => names.push(name), {});
  assert.deepEqual(names, ['forgerybarbican', 'claimbarbican', 'ultimatebarbican', 'endowmentbarbican', 'releasebarbican', 'graduationbarbican', 'dividendbarbican', 'yieldbarbican', 'panelbarbican']);
});
