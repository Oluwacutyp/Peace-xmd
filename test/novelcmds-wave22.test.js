// Novel wave-22 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave22 } from '../src/novelcmds-wave22.js';

test('wave22 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave22(name => names.push(name), {});
  assert.deepEqual(names, ['buybackbid', 'claimlaw', 'ultimatebid', 'endowmentbid', 'releasebid', 'graduationbid', 'dividendbid', 'yieldbid', 'panelbid']);
});
