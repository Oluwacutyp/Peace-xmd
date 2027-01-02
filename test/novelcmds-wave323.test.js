// Novel wave-323 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave323 } from '../src/novelcmds-wave323.js';

test('wave323 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave323(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackhighwall', 'dissenthighwall', 'lockhighwall', 'forfeithighwall', 'reprievehighwall', 'royaltyhighwall', 'reunionhighwall', 'resonancehighwall', 'sunsethighwall']);
});
