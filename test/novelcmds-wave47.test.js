// Novel wave-47 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave47 } from '../src/novelcmds-wave47.js';

test('wave47 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave47(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcanon', 'dissentcanon', 'lockcanon', 'forfeitcanon', 'reprievecanon', 'royaltycanon', 'reunioncanon', 'resonancecanon', 'sunsetcanon']);
});
