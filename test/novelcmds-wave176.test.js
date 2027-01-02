// Novel wave-176 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave176 } from '../src/novelcmds-wave176.js';

test('wave176 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave176(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycavalier', 'claimcavalier', 'ultimatecavalier', 'endowmentcavalier', 'releasecavalier', 'graduationcavalier', 'dividendcavalier', 'yieldcavalier', 'panelcavalier']);
});
