// Novel wave-131 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave131 } from '../src/novelcmds-wave131.js';

test('wave131 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave131(name => names.push(name), {});
  assert.deepEqual(names, ['buybackbarbette', 'dissentbarbette', 'lockbarbette', 'forfeitbarbette', 'reprievebarbette', 'royaltybarbette', 'reunionbarbette', 'resonancebarbette', 'sunsetbarbette']);
});
