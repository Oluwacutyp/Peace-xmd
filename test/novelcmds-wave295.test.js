// Novel wave-295 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave295 } from '../src/novelcmds-wave295.js';

test('wave295 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave295(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcastlekeep', 'dissentcastlekeep', 'lockcastlekeep', 'forfeitcastlekeep', 'reprievecastlekeep', 'royaltycastlekeep', 'reunioncastlekeep', 'resonancecastlekeep', 'sunsetcastlekeep']);
});
