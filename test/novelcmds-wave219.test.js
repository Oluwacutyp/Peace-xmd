// Novel wave-219 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave219 } from '../src/novelcmds-wave219.js';

test('wave219 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave219(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackfascine', 'dissentfascine', 'lockfascine', 'forfeitfascine', 'reprievefascine', 'royaltyfascine', 'reunionfascine', 'resonancefascine', 'sunsetfascine']);
});
