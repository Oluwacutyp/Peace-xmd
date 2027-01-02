// Novel wave-153 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave153 } from '../src/novelcmds-wave153.js';

test('wave153 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave153(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackredan', 'dissentredan', 'lockredan', 'forfeitredan', 'reprieveredan', 'royaltyredan', 'reunionredan', 'resonanceredan', 'sunsetredan']);
});
