// Novel wave-233 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave233 } from '../src/novelcmds-wave233.js';

test('wave233 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave233(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackpalanka', 'dissentpalanka', 'lockpalanka', 'forfeitpalanka', 'reprievepalanka', 'royaltypalanka', 'reunionpalanka', 'resonancepalanka', 'sunsetpalanka']);
});
