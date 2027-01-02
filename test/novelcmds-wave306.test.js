// Novel wave-306 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave306 } from '../src/novelcmds-wave306.js';

test('wave306 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave306(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerystonekeep', 'claimstonekeep', 'ultimatestonekeep', 'endowmentstonekeep', 'releasestonekeep', 'graduationstonekeep', 'dividendstonekeep', 'yieldstonekeep', 'panelstonekeep']);
});
