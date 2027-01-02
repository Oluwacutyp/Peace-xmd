// Novel wave-160 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave160 } from '../src/novelcmds-wave160.js';

test('wave160 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave160(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycounterslope', 'claimcounterslope', 'ultimatecounterslope', 'endowmentcounterslope', 'releasecounterslope', 'graduationcounterslope', 'dividendcounterslope', 'yieldcounterslope', 'panelcounterslope']);
});
