// Novel wave-320 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave320 } from '../src/novelcmds-wave320.js';

test('wave320 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave320(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryshieldwall', 'claimshieldwall', 'ultimateshieldwall', 'endowmentshieldwall', 'releaseshieldwall', 'graduationshieldwall', 'dividendshieldwall', 'yieldshieldwall', 'panelshieldwall']);
});
