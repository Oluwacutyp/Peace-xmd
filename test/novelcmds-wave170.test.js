// Novel wave-170 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave170 } from '../src/novelcmds-wave170.js';

test('wave170 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave170(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryberm', 'claimberm', 'ultimateberm', 'endowmentberm', 'releaseberm', 'graduationberm', 'dividendberm', 'yieldberm', 'panelberm']);
});
