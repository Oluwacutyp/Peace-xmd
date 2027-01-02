// Novel wave-50 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave50 } from '../src/novelcmds-wave50.js';

test('wave50 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave50(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycodex', 'claimcodex', 'ultimatecodex', 'endowmentcodex', 'releasecodex', 'graduationcodex', 'dividendcodex', 'yieldcodex', 'panelcodex']);
});
