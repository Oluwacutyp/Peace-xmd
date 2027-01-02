// Novel wave-303 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave303 } from '../src/novelcmds-wave303.js';

test('wave303 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave303(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackhighkeep', 'dissenthighkeep', 'lockhighkeep', 'forfeithighkeep', 'reprievehighkeep', 'royaltyhighkeep', 'reunionhighkeep', 'resonancehighkeep', 'sunsethighkeep']);
});
