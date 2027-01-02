// Novel wave-127 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave127 } from '../src/novelcmds-wave127.js';

test('wave127 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave127(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcasemate', 'dissentcasemate', 'lockcasemate', 'forfeitcasemate', 'reprievecasemate', 'royaltycasemate', 'reunioncasemate', 'resonancecasemate', 'sunsetcasemate']);
});
