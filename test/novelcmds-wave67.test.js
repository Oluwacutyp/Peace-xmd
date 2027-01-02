// Novel wave-67 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave67 } from '../src/novelcmds-wave67.js';

test('wave67 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave67(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcromlech', 'dissentcromlech', 'lockcromlech', 'forfeitcromlech', 'reprievecromlech', 'royaltycromlech', 'reunioncromlech', 'resonancecromlech', 'sunsetcromlech']);
});
