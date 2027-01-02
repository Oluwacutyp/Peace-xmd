// Novel wave-99 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave99 } from '../src/novelcmds-wave99.js';

test('wave99 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave99(name => names.push(name), {});
  assert.deepEqual(names, ['buybackmotte', 'dissentmotte', 'lockmotte', 'forfeitmotte', 'reprievemotte', 'royaltymotte', 'reunionmotte', 'resonancemotte', 'sunsetmotte']);
});
