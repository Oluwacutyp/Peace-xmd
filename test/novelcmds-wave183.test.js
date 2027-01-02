// Novel wave-183 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave183 } from '../src/novelcmds-wave183.js';

test('wave183 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave183(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacktalus', 'dissenttalus', 'locktalus', 'forfeittalus', 'reprievetalus', 'royaltytalus', 'reuniontalus', 'resonancetalus', 'sunsettalus']);
});
