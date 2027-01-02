// Novel wave-263 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave263 } from '../src/novelcmds-wave263.js';

test('wave263 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave263(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackfortalice', 'dissentfortalice', 'lockfortalice', 'forfeitfortalice', 'reprievefortalice', 'royaltyfortalice', 'reunionfortalice', 'resonancefortalice', 'sunsetfortalice']);
});
