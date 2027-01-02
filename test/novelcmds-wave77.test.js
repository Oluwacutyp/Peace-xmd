// Novel wave-77 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave77 } from '../src/novelcmds-wave77.js';

test('wave77 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave77(name => names.push(name), {});
  assert.deepEqual(names, ['buybacktumulus', 'dissenttumulus', 'locktumulus', 'forfeittumulus', 'reprievetumulus', 'royaltytumulus', 'reuniontumulus', 'resonancetumulus', 'sunsettumulus']);
});
