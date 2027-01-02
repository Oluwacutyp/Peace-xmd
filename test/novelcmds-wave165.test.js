// Novel wave-165 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave165 } from '../src/novelcmds-wave165.js';

test('wave165 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave165(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackscarp', 'dissentscarp', 'lockscarp', 'forfeitscarp', 'reprievescarp', 'royaltyscarp', 'reunionscarp', 'resonancescarp', 'sunsetscarp']);
});
