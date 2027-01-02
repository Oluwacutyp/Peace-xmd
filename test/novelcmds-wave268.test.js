// Novel wave-268 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave268 } from '../src/novelcmds-wave268.js';

test('wave268 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave268(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycitadelkeep', 'claimcitadelkeep', 'ultimatecitadelkeep', 'endowmentcitadelkeep', 'releasecitadelkeep', 'graduationcitadelkeep', 'dividendcitadelkeep', 'yieldcitadelkeep', 'panelcitadelkeep']);
});
