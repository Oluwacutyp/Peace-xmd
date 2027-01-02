// Novel wave-87 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave87 } from '../src/novelcmds-wave87.js';

test('wave87 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave87(name => names.push(name), {});
  assert.deepEqual(names, ['buybacklintel', 'dissentlintel', 'locklintel', 'forfeitlintel', 'reprievelintel', 'royaltylintel', 'reunionlintel', 'resonancelintel', 'sunsetlintel']);
});
