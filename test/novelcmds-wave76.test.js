// Novel wave-76 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave76 } from '../src/novelcmds-wave76.js';

test('wave76 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave76(name => names.push(name), {});
  assert.deepEqual(names, ['forgerybarrow', 'claimbarrow', 'ultimatebarrow', 'endowmentbarrow', 'releasebarrow', 'graduationbarrow', 'dividendbarrow', 'yieldbarrow', 'panelbarrow']);
});
