// Novel wave-115 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave115 } from '../src/novelcmds-wave115.js';

test('wave115 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave115(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcrenellation', 'dissentcrenellation', 'lockcrenellation', 'forfeitcrenellation', 'reprievecrenellation', 'royaltycrenellation', 'reunioncrenellation', 'resonancecrenellation', 'sunsetcrenellation']);
});
