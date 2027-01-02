// Novel wave-201 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave201 } from '../src/novelcmds-wave201.js';

test('wave201 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave201(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackparados', 'dissentparados', 'lockparados', 'forfeitparados', 'reprieveparados', 'royaltyparados', 'reunionparados', 'resonanceparados', 'sunsetparados']);
});
