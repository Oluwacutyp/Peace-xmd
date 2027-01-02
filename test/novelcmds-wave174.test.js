// Novel wave-174 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave174 } from '../src/novelcmds-wave174.js';

test('wave174 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave174(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerydemilune', 'claimdemilune', 'ultimatedemilune', 'endowmentdemilune', 'releasedemilune', 'graduationdemilune', 'dividenddemilune', 'yielddemilune', 'paneldemilune']);
});
