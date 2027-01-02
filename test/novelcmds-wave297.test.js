// Novel wave-297 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave297 } from '../src/novelcmds-wave297.js';

test('wave297 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave297(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackforthouse', 'dissentforthouse', 'lockforthouse', 'forfeitforthouse', 'reprieveforthouse', 'royaltyforthouse', 'reunionforthouse', 'resonanceforthouse', 'sunsetforthouse']);
});
