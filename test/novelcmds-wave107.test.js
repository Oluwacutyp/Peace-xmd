// Novel wave-107 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave107 } from '../src/novelcmds-wave107.js';

test('wave107 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave107(name => names.push(name), {});
  assert.deepEqual(names, ['buybackbarbican', 'dissentbarbican', 'lockbarbican', 'forfeitbarbican', 'reprievebarbican', 'royaltybarbican', 'reunionbarbican', 'resonancebarbican', 'sunsetbarbican']);
});
