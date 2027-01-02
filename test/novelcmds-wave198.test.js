// Novel wave-198 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave198 } from '../src/novelcmds-wave198.js';

test('wave198 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave198(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerysalient', 'claimsalient', 'ultimatesalient', 'endowmentsalient', 'releasesalient', 'graduationsalient', 'dividendsalient', 'yieldsalient', 'panelsalient']);
});
