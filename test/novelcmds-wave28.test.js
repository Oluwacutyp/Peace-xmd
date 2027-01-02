// Novel wave-28 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave28 } from '../src/novelcmds-wave28.js';

test('wave28 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave28(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryseal', 'claimseal', 'ultimateseal', 'endowmentseal', 'releaseseal', 'graduationseal', 'dividendseal', 'yieldseal', 'panelseal']);
});
