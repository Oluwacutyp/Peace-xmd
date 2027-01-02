// Novel wave-309 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave309 } from '../src/novelcmds-wave309.js';

test('wave309 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave309(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackhillkeep', 'dissenthillkeep', 'lockhillkeep', 'forfeithillkeep', 'reprievehillkeep', 'royaltyhillkeep', 'reunionhillkeep', 'resonancehillkeep', 'sunsethillkeep']);
});
