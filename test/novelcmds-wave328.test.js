// Novel wave-328 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave328 } from '../src/novelcmds-wave328.js';

test('wave328 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave328(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryouterwall', 'claimouterwall', 'ultimateouterwall', 'endowmentouterwall', 'releaseouterwall', 'graduationouterwall', 'dividendouterwall', 'yieldouterwall', 'panelouterwall']);
});
