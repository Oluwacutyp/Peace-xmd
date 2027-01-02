// Novel wave-220 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave220 } from '../src/novelcmds-wave220.js';

test('wave220 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave220(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryfascine', 'claimfascine', 'ultimatefascine', 'endowmentfascine', 'releasefascine', 'graduationfascine', 'dividendfascine', 'yieldfascine', 'panelfascine']);
});
