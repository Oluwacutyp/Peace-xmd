// Novel wave-69 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave69 } from '../src/novelcmds-wave69.js';

test('wave69 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave69(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcairn', 'dissentcairn', 'lockcairn', 'forfeitcairn', 'reprievecairn', 'royaltycairn', 'reunioncairn', 'resonancecairn', 'sunsetcairn']);
});
