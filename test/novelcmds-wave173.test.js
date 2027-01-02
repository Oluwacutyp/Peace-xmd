// Novel wave-173 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave173 } from '../src/novelcmds-wave173.js';

test('wave173 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave173(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackdemilune', 'dissentdemilune', 'lockdemilune', 'forfeitdemilune', 'reprievedemilune', 'royaltydemilune', 'reuniondemilune', 'resonancedemilune', 'sunsetdemilune']);
});
