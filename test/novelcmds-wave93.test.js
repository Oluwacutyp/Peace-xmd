// Novel wave-93 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave93 } from '../src/novelcmds-wave93.js';

test('wave93 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave93(name => names.push(name), {});
  assert.deepEqual(names, ['buybackdun', 'dissentdun', 'lockdun', 'forfeitdun', 'reprievedun', 'royaltydun', 'reuniondun', 'resonancedun', 'sunsetdun']);
});
