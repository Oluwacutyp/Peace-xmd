// Novel wave-37 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave37 } from '../src/novelcmds-wave37.js';

test('wave37 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave37(name => names.push(name), {});
  assert.deepEqual(names, ['buybackdecree', 'dissentdecree', 'lockdecree', 'forfeitdecree', 'reprievedecree', 'royaltydecree', 'reuniondecree', 'resonancedecree', 'sunsetdecree']);
});
