// Novel wave-192 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave192 } from '../src/novelcmds-wave192.js';

test('wave192 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave192(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerymoat', 'claimmoat', 'ultimatemoat', 'endowmentmoat', 'releasemoat', 'graduationmoat', 'dividendmoat', 'yieldmoat', 'panelmoat']);
});
