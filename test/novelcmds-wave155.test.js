// Novel wave-155 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave155 } from '../src/novelcmds-wave155.js';

test('wave155 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave155(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacklunette', 'dissentlunette', 'locklunette', 'forfeitlunette', 'reprievelunette', 'royaltylunette', 'reunionlunette', 'resonancelunette', 'sunsetlunette']);
});
