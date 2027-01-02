// Novel wave-151 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave151 } from '../src/novelcmds-wave151.js';

test('wave151 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave151(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackfleche', 'dissentfleche', 'lockfleche', 'forfeitfleche', 'reprievefleche', 'royaltyfleche', 'reunionfleche', 'resonancefleche', 'sunsetfleche']);
});
