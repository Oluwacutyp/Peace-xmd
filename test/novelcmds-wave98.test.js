// Novel wave-98 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave98 } from '../src/novelcmds-wave98.js';

test('wave98 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave98(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycrannog', 'claimcrannog', 'ultimatecrannog', 'endowmentcrannog', 'releasecrannog', 'graduationcrannog', 'dividendcrannog', 'yieldcrannog', 'panelcrannog']);
});
