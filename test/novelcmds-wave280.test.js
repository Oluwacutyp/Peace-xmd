// Novel wave-280 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave280 } from '../src/novelcmds-wave280.js';

test('wave280 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave280(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerydonjonkeep', 'claimdonjonkeep', 'ultimatedonjonkeep', 'endowmentdonjonkeep', 'releasedonjonkeep', 'graduationdonjonkeep', 'dividenddonjonkeep', 'yielddonjonkeep', 'paneldonjonkeep']);
});
