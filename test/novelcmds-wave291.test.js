// Novel wave-291 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave291 } from '../src/novelcmds-wave291.js';

test('wave291 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave291(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackgatekeep', 'dissentgatekeep', 'lockgatekeep', 'forfeitgatekeep', 'reprievegatekeep', 'royaltygatekeep', 'reuniongatekeep', 'resonancegatekeep', 'sunsetgatekeep']);
});
