// Novel wave-236 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave236 } from '../src/novelcmds-wave236.js';

test('wave236 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave236(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerytabor', 'claimtabor', 'ultimatetabor', 'endowmenttabor', 'releasetabor', 'graduationtabor', 'dividendtabor', 'yieldtabor', 'paneltabor']);
});
