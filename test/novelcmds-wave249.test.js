// Novel wave-249 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave249 } from '../src/novelcmds-wave249.js';

test('wave249 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave249(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackoppidum', 'dissentoppidum', 'lockoppidum', 'forfeitoppidum', 'reprieveoppidum', 'royaltyoppidum', 'reunionoppidum', 'resonanceoppidum', 'sunsetoppidum']);
});
