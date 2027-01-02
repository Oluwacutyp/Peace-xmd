// Novel wave-292 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave292 } from '../src/novelcmds-wave292.js';

test('wave292 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave292(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerygatekeep', 'claimgatekeep', 'ultimategatekeep', 'endowmentgatekeep', 'releasegatekeep', 'graduationgatekeep', 'dividendgatekeep', 'yieldgatekeep', 'panelgatekeep']);
});
