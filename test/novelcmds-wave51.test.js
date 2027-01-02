// Novel wave-51 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave51 } from '../src/novelcmds-wave51.js';

test('wave51 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave51(name => names.push(name), {});
  assert.deepEqual(names, ['buybacktome', 'dissenttome', 'locktome', 'forfeittome', 'reprievetome', 'royaltytome', 'reuniontome', 'resonancetome', 'sunsettome']);
});
