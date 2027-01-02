// Novel wave-8 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave8 } from '../src/novelcmds-wave8.js';

test('wave8 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave8(name => names.push(name), {});
  assert.deepEqual(names, ['sectregalia', 'raidbanphase', 'mayortax', 'mountrace', 'patentsuit', 'petsource', 'hunterrank', 'heirpact']);
});
