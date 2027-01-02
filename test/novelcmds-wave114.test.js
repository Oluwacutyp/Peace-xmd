// Novel wave-114 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave114 } from '../src/novelcmds-wave114.js';

test('wave114 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave114(name => names.push(name), {});
  assert.deepEqual(names, ['forgerybattlement', 'claimbattlement', 'ultimatebattlement', 'endowmentbattlement', 'releasebattlement', 'graduationbattlement', 'dividendbattlement', 'yieldbattlement', 'panelbattlement']);
});
