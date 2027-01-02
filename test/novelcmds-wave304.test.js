// Novel wave-304 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave304 } from '../src/novelcmds-wave304.js';

test('wave304 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave304(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryhighkeep', 'claimhighkeep', 'ultimatehighkeep', 'endowmenthighkeep', 'releasehighkeep', 'graduationhighkeep', 'dividendhighkeep', 'yieldhighkeep', 'panelhighkeep']);
});
