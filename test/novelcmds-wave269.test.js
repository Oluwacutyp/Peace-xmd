// Novel wave-269 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave269 } from '../src/novelcmds-wave269.js';

test('wave269 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave269(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackfortkeep', 'dissentfortkeep', 'lockfortkeep', 'forfeitfortkeep', 'reprievefortkeep', 'royaltyfortkeep', 'reunionfortkeep', 'resonancefortkeep', 'sunsetfortkeep']);
});
