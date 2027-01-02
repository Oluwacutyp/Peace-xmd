// Novel wave-326 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave326 } from '../src/novelcmds-wave326.js';

test('wave326 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave326(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryinnerwall', 'claiminnerwall', 'ultimateinnerwall', 'endowmentinnerwall', 'releaseinnerwall', 'graduationinnerwall', 'dividendinnerwall', 'yieldinnerwall', 'panelinnerwall']);
});
