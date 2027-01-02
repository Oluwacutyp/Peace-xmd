// Novel wave-234 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave234 } from '../src/novelcmds-wave234.js';

test('wave234 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave234(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerypalanka', 'claimpalanka', 'ultimatepalanka', 'endowmentpalanka', 'releasepalanka', 'graduationpalanka', 'dividendpalanka', 'yieldpalanka', 'panelpalanka']);
});
