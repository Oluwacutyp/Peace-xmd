// Novel wave-101 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave101 } from '../src/novelcmds-wave101.js';

test('wave101 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave101(name => names.push(name), {});
  assert.deepEqual(names, ['buybackbailey', 'dissentbailey', 'lockbailey', 'forfeitbailey', 'reprievebailey', 'royaltybailey', 'reunionbailey', 'resonancebailey', 'sunsetbailey']);
});
