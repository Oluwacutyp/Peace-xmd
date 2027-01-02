// Novel wave-89 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave89 } from '../src/novelcmds-wave89.js';

test('wave89 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave89(name => names.push(name), {});
  assert.deepEqual(names, ['buybackquern', 'dissentquern', 'lockquern', 'forfeitquern', 'reprievequern', 'royaltyquern', 'reunionquern', 'resonancequern', 'sunsetquern']);
});
