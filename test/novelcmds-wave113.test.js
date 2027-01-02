// Novel wave-113 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave113 } from '../src/novelcmds-wave113.js';

test('wave113 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave113(name => names.push(name), {});
  assert.deepEqual(names, ['buybackbattlement', 'dissentbattlement', 'lockbattlement', 'forfeitbattlement', 'reprievebattlement', 'royaltybattlement', 'reunionbattlement', 'resonancebattlement', 'sunsetbattlement']);
});
