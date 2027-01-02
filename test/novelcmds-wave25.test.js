// Novel wave-25 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave25 } from '../src/novelcmds-wave25.js';

test('wave25 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave25(name => names.push(name), {});
  assert.deepEqual(names, ['buybackmark', 'dissentmark', 'lockcite', 'forfeitcite', 'reprievecite', 'royaltycite', 'reunioncite', 'resonancemark', 'sunsetcite']);
});
