// Novel wave-140 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave140 } from '../src/novelcmds-wave140.js';

test('wave140 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave140(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycaponier', 'claimcaponier', 'ultimatecaponier', 'endowmentcaponier', 'releasecaponier', 'graduationcaponier', 'dividendcaponier', 'yieldcaponier', 'panelcaponier']);
});
