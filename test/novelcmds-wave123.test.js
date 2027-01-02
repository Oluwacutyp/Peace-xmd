// Novel wave-123 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave123 } from '../src/novelcmds-wave123.js';

test('wave123 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave123(name => names.push(name), {});
  assert.deepEqual(names, ['buybackglacis', 'dissentglacis', 'lockglacis', 'forfeitglacis', 'reprieveglacis', 'royaltyglacis', 'reunionglacis', 'resonanceglacis', 'sunsetglacis']);
});
