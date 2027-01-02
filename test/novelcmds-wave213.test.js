// Novel wave-213 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave213 } from '../src/novelcmds-wave213.js';

test('wave213 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave213(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackpalisade', 'dissentpalisade', 'lockpalisade', 'forfeitpalisade', 'reprievepalisade', 'royaltypalisade', 'reunionpalisade', 'resonancepalisade', 'sunsetpalisade']);
});
