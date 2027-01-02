// Novel wave-232 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave232 } from '../src/novelcmds-wave232.js';

test('wave232 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave232(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryfraise', 'claimfraise', 'ultimatefraise', 'endowmentfraise', 'releasefraise', 'graduationfraise', 'dividendfraise', 'yieldfraise', 'panelfraise']);
});
