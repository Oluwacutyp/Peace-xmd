// Novel wave-13 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave13 } from '../src/novelcmds-wave13.js';

test('wave13 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave13(name => names.push(name), {});
  assert.deepEqual(names, ['provenancetrial', 'dissentoverrule', 'counterveto', 'removalbond', 'playoffrelegation', 'royaltysuit', 'syndicatemerger', 'capstonesynergy', 'renewalratify']);
});
