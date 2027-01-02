// Novel wave-130 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave130 } from '../src/novelcmds-wave130.js';

test('wave130 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave130(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycurtain', 'claimcurtain', 'ultimatecurtain', 'endowmentcurtain', 'releasecurtain', 'graduationcurtain', 'dividendcurtain', 'yieldcurtain', 'panelcurtain']);
});
