// Novel wave-235 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave235 } from '../src/novelcmds-wave235.js';

test('wave235 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave235(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacktabor', 'dissenttabor', 'locktabor', 'forfeittabor', 'reprievetabor', 'royaltytabor', 'reuniontabor', 'resonancetabor', 'sunsettabor']);
});
