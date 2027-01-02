// Novel wave-286 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave286 } from '../src/novelcmds-wave286.js';

test('wave286 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave286(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycurtainwall', 'claimcurtainwall', 'ultimatecurtainwall', 'endowmentcurtainwall', 'releasecurtainwall', 'graduationcurtainwall', 'dividendcurtainwall', 'yieldcurtainwall', 'panelcurtainwall']);
});
