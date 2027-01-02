// Novel wave-65 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave65 } from '../src/novelcmds-wave65.js';

test('wave65 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave65(name => names.push(name), {});
  assert.deepEqual(names, ['buybackdolmen', 'dissentdolmen', 'lockdolmen', 'forfeitdolmen', 'reprievedolmen', 'royaltydolmen', 'reuniondolmen', 'resonancedolmen', 'sunsetdolmen']);
});
