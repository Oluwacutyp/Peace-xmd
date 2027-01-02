// Novel wave-144 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave144 } from '../src/novelcmds-wave144.js';

test('wave144 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave144(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycoveredway', 'claimcoveredway', 'ultimatecoveredway', 'endowmentcoveredway', 'releasecoveredway', 'graduationcoveredway', 'dividendcoveredway', 'yieldcoveredway', 'panelcoveredway']);
});
