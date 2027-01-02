// Novel wave-271 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave271 } from '../src/novelcmds-wave271.js';

test('wave271 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave271(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackgatehouse', 'dissentgatehouse', 'lockgatehouse', 'forfeitgatehouse', 'reprievegatehouse', 'royaltygatehouse', 'reuniongatehouse', 'resonancegatehouse', 'sunsetgatehouse']);
});
