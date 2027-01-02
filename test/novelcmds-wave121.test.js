// Novel wave-121 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave121 } from '../src/novelcmds-wave121.js';

test('wave121 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave121(name => names.push(name), {});
  assert.deepEqual(names, ['buybackredoubt', 'dissentredoubt', 'lockredoubt', 'forfeitredoubt', 'reprieveredoubt', 'royaltyredoubt', 'reunionredoubt', 'resonanceredoubt', 'sunsetredoubt']);
});
