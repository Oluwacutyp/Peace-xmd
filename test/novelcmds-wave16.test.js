// Novel wave-16 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave16 } from '../src/novelcmds-wave16.js';

test('wave16 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave16(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryroyalty', 'dissentroyalty', 'lockbreak', 'forfeitprecedent', 'reprievepool', 'lineageschool', 'reuniondividend', 'resonancetier', 'sunsetprecedent']);
});
