// Novel wave-116 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave116 } from '../src/novelcmds-wave116.js';

test('wave116 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave116(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycrenellation', 'claimcrenellation', 'ultimatecrenellation', 'endowmentcrenellation', 'releasecrenellation', 'graduationcrenellation', 'dividendcrenellation', 'yieldcrenellation', 'panelcrenellation']);
});
