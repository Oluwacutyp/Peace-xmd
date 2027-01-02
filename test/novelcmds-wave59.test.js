// Novel wave-59 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave59 } from '../src/novelcmds-wave59.js';

test('wave59 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave59(name => names.push(name), {});
  assert.deepEqual(names, ['buybackmonolith', 'dissentmonolith', 'lockmonolith', 'forfeitmonolith', 'reprievemonolith', 'royaltymonolith', 'reunionmonolith', 'resonancemonolith', 'sunsetmonolith']);
});
