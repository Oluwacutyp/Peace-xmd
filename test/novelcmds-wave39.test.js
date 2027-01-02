// Novel wave-39 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave39 } from '../src/novelcmds-wave39.js';

test('wave39 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave39(name => names.push(name), {});
  assert.deepEqual(names, ['buybackedict', 'dissentedict', 'lockedict', 'forfeitedict', 'reprieveedict', 'royaltyedict', 'reunionedict', 'resonanceedict', 'sunsetedict']);
});
