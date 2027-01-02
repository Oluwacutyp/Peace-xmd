// Novel wave-313 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave313 } from '../src/novelcmds-wave313.js';

test('wave313 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave313(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackwatchkeep', 'dissentwatchkeep', 'lockwatchkeep', 'forfeitwatchkeep', 'reprievewatchkeep', 'royaltywatchkeep', 'reunionwatchkeep', 'resonancewatchkeep', 'sunsetwatchkeep']);
});
