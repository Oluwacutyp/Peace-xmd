// Novel wave-142 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave142 } from '../src/novelcmds-wave142.js';

test('wave142 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave142(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycounterscarp', 'claimcounterscarp', 'ultimatecounterscarp', 'endowmentcounterscarp', 'releasecounterscarp', 'graduationcounterscarp', 'dividendcounterscarp', 'yieldcounterscarp', 'panelcounterscarp']);
});
