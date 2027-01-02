// Novel wave-185 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave185 } from '../src/novelcmds-wave185.js';

test('wave185 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave185(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackbatter', 'dissentbatter', 'lockbatter', 'forfeitbatter', 'reprievebatter', 'royaltybatter', 'reunionbatter', 'resonancebatter', 'sunsetbatter']);
});
