// Novel wave-79 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave79 } from '../src/novelcmds-wave79.js';

test('wave79 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave79(name => names.push(name), {});
  assert.deepEqual(names, ['buybackmegalith', 'dissentmegalith', 'lockmegalith', 'forfeitmegalith', 'reprievemegalith', 'royaltymegalith', 'reunionmegalith', 'resonancemegalith', 'sunsetmegalith']);
});
