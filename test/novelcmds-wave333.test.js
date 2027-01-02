// Novel wave-333 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave333 } from '../src/novelcmds-wave333.js';

test('wave333 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave333(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackfortwall', 'dissentfortwall', 'lockfortwall', 'forfeitfortwall', 'reprievefortwall', 'royaltyfortwall', 'reunionfortwall', 'resonancefortwall', 'sunsetfortwall']);
});
