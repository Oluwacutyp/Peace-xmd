// Novel wave-105 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave105 } from '../src/novelcmds-wave105.js';

test('wave105 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave105(name => names.push(name), {});
  assert.deepEqual(names, ['buybackdonjon', 'dissentdonjon', 'lockdonjon', 'forfeitdonjon', 'reprievedonjon', 'royaltydonjon', 'reuniondonjon', 'resonancedonjon', 'sunsetdonjon']);
});
