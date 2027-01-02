// Novel wave-152 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave152 } from '../src/novelcmds-wave152.js';

test('wave152 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave152(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryfleche', 'claimfleche', 'ultimatefleche', 'endowmentfleche', 'releasefleche', 'graduationfleche', 'dividendfleche', 'yieldfleche', 'panelfleche']);
});
