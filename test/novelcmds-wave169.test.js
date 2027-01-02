// Novel wave-169 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave169 } from '../src/novelcmds-wave169.js';

test('wave169 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave169(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackberm', 'dissentberm', 'lockberm', 'forfeitberm', 'reprieveberm', 'royaltyberm', 'reunionberm', 'resonanceberm', 'sunsetberm']);
});
