// Novel wave-187 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave187 } from '../src/novelcmds-wave187.js';

test('wave187 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave187(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackrevetment', 'dissentrevetment', 'lockrevetment', 'forfeitrevetment', 'reprieverevetment', 'royaltyrevetment', 'reunionrevetment', 'resonancerevetment', 'sunsetrevetment']);
});
