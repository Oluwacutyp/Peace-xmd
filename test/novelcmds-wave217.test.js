// Novel wave-217 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave217 } from '../src/novelcmds-wave217.js';

test('wave217 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave217(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackgabion', 'dissentgabion', 'lockgabion', 'forfeitgabion', 'reprievegabion', 'royaltygabion', 'reuniongabion', 'resonancegabion', 'sunsetgabion']);
});
