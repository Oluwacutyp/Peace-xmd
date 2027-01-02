// Novel wave-97 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave97 } from '../src/novelcmds-wave97.js';

test('wave97 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave97(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcrannog', 'dissentcrannog', 'lockcrannog', 'forfeitcrannog', 'reprievecrannog', 'royaltycrannog', 'reunioncrannog', 'resonancecrannog', 'sunsetcrannog']);
});
