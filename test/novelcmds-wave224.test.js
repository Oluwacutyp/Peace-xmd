// Novel wave-224 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave224 } from '../src/novelcmds-wave224.js';

test('wave224 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave224(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycitadel', 'claimcitadel', 'ultimatecitadel', 'endowmentcitadel', 'releasecitadel', 'graduationcitadel', 'dividendcitadel', 'yieldcitadel', 'panelcitadel']);
});
