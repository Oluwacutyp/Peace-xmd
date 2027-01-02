// Novel wave-81 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave81 } from '../src/novelcmds-wave81.js';

test('wave81 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave81(name => names.push(name), {});
  assert.deepEqual(names, ['buybackorthostat', 'dissentorthostat', 'lockorthostat', 'forfeitorthostat', 'reprieveorthostat', 'royaltyorthostat', 'reunionorthostat', 'resonanceorthostat', 'sunsetorthostat']);
});
