// Novel wave-71 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave71 } from '../src/novelcmds-wave71.js';

test('wave71 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave71(name => names.push(name), {});
  assert.deepEqual(names, ['buybacktrilithon', 'dissenttrilithon', 'locktrilithon', 'forfeittrilithon', 'reprievetrilithon', 'royaltytrilithon', 'reuniontrilithon', 'resonancetrilithon', 'sunsettrilithon']);
});
