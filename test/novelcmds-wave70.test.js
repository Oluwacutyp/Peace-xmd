// Novel wave-70 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave70 } from '../src/novelcmds-wave70.js';

test('wave70 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave70(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycairn', 'claimcairn', 'ultimatecairn', 'endowmentcairn', 'releasecairn', 'graduationcairn', 'dividendcairn', 'yieldcairn', 'panelcairn']);
});
