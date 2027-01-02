// Novel wave-281 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave281 } from '../src/novelcmds-wave281.js';

test('wave281 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave281(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackmottekeep', 'dissentmottekeep', 'lockmottekeep', 'forfeitmottekeep', 'reprievemottekeep', 'royaltymottekeep', 'reunionmottekeep', 'resonancemottekeep', 'sunsetmottekeep']);
});
