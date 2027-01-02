// Novel wave-284 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave284 } from '../src/novelcmds-wave284.js';

test('wave284 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave284(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerybaileykeep', 'claimbaileykeep', 'ultimatebaileykeep', 'endowmentbaileykeep', 'releasebaileykeep', 'graduationbaileykeep', 'dividendbaileykeep', 'yieldbaileykeep', 'panelbaileykeep']);
});
