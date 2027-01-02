// Novel wave-21 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave21 } from '../src/novelcmds-wave21.js';

test('wave21 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave21(name => names.push(name), {});
  assert.deepEqual(names, ['forgerybid', 'dissentauction', 'lockbid', 'forfeitbid', 'reprievelaw', 'royaltybid', 'reunionbid', 'resonancelaw', 'sunsetbid']);
});
