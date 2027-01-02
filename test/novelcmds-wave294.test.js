// Novel wave-294 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave294 } from '../src/novelcmds-wave294.js';

test('wave294 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave294(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerytowerkeep', 'claimtowerkeep', 'ultimatetowerkeep', 'endowmenttowerkeep', 'releasetowerkeep', 'graduationtowerkeep', 'dividendtowerkeep', 'yieldtowerkeep', 'paneltowerkeep']);
});
