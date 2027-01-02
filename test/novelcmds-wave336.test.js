// Novel wave-336 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave336 } from '../src/novelcmds-wave336.js';

test('wave336 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave336(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycastlewall', 'claimcastlewall', 'ultimatecastlewall', 'endowmentcastlewall', 'releasecastlewall', 'graduationcastlewall', 'dividendcastlewall', 'yieldcastlewall', 'panelcastlewall']);
});
