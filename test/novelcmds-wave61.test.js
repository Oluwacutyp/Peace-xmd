// Novel wave-61 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave61 } from '../src/novelcmds-wave61.js';

test('wave61 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave61(name => names.push(name), {});
  assert.deepEqual(names, ['buybackpylon', 'dissentpylon', 'lockpylon', 'forfeitpylon', 'reprievepylon', 'royaltypylon', 'reunionpylon', 'resonancepylon', 'sunsetpylon']);
});
