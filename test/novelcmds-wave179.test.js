// Novel wave-179 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave179 } from '../src/novelcmds-wave179.js';

test('wave179 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave179(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackplaceofarms', 'dissentplaceofarms', 'lockplaceofarms', 'forfeitplaceofarms', 'reprieveplaceofarms', 'royaltyplaceofarms', 'reunionplaceofarms', 'resonanceplaceofarms', 'sunsetplaceofarms']);
});
