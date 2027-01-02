// Novel wave-35 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave35 } from '../src/novelcmds-wave35.js';

test('wave35 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave35(name => names.push(name), {});
  assert.deepEqual(names, ['buybackwrit', 'dissentwrit', 'lockwrit', 'forfeitwrit', 'reprievewrit', 'royaltywrit', 'reunionwrit', 'resonancewrit', 'sunsetwrit']);
});
