// Novel wave-300 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave300 } from '../src/novelcmds-wave300.js';

test('wave300 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave300(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryouterkeep', 'claimouterkeep', 'ultimateouterkeep', 'endowmentouterkeep', 'releaseouterkeep', 'graduationouterkeep', 'dividendouterkeep', 'yieldouterkeep', 'panelouterkeep']);
});
