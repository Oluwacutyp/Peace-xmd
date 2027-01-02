// Novel wave-248 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave248 } from '../src/novelcmds-wave248.js';

test('wave248 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave248(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryhillfort', 'claimhillfort', 'ultimatehillfort', 'endowmenthillfort', 'releasehillfort', 'graduationhillfort', 'dividendhillfort', 'yieldhillfort', 'panelhillfort']);
});
