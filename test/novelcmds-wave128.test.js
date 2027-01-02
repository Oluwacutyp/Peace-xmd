// Novel wave-128 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave128 } from '../src/novelcmds-wave128.js';

test('wave128 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave128(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycasemate', 'claimcasemate', 'ultimatecasemate', 'endowmentcasemate', 'releasecasemate', 'graduationcasemate', 'dividendcasemate', 'yieldcasemate', 'panelcasemate']);
});
