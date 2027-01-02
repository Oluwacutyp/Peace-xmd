// Novel wave-310 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave310 } from '../src/novelcmds-wave310.js';

test('wave310 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave310(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryhillkeep', 'claimhillkeep', 'ultimatehillkeep', 'endowmenthillkeep', 'releasehillkeep', 'graduationhillkeep', 'dividendhillkeep', 'yieldhillkeep', 'panelhillkeep']);
});
