// Novel wave-129 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave129 } from '../src/novelcmds-wave129.js';

test('wave129 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave129(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcurtain', 'dissentcurtain', 'lockcurtain', 'forfeitcurtain', 'reprievecurtain', 'royaltycurtain', 'reunioncurtain', 'resonancecurtain', 'sunsetcurtain']);
});
