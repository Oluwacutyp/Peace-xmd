// Novel wave-119 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave119 } from '../src/novelcmds-wave119.js';

test('wave119 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave119(name => names.push(name), {});
  assert.deepEqual(names, ['buybackbastion', 'dissentbastion', 'lockbastion', 'forfeitbastion', 'reprievebastion', 'royaltybastion', 'reunionbastion', 'resonancebastion', 'sunsetbastion']);
});
