// Novel wave-243 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave243 } from '../src/novelcmds-wave243.js';

test('wave243 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave243(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackboma', 'dissentboma', 'lockboma', 'forfeitboma', 'reprieveboma', 'royaltyboma', 'reunionboma', 'resonanceboma', 'sunsetboma']);
});
