// Novel wave-251 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave251 } from '../src/novelcmds-wave251.js';

test('wave251 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave251(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcastellum', 'dissentcastellum', 'lockcastellum', 'forfeitcastellum', 'reprievecastellum', 'royaltycastellum', 'reunioncastellum', 'resonancecastellum', 'sunsetcastellum']);
});
