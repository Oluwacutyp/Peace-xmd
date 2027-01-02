// Novel wave-57 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave57 } from '../src/novelcmds-wave57.js';

test('wave57 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave57(name => names.push(name), {});
  assert.deepEqual(names, ['buybackobelisk', 'dissentobelisk', 'lockobelisk', 'forfeitobelisk', 'reprieveobelisk', 'royaltyobelisk', 'reunionobelisk', 'resonanceobelisk', 'sunsetobelisk']);
});
