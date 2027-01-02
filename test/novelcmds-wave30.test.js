// Novel wave-30 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave30 } from '../src/novelcmds-wave30.js';

test('wave30 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave30(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryvault', 'claimvault', 'ultimatevault', 'endowmentvault', 'releasevault', 'graduationvault', 'dividendvault', 'yieldvault', 'panelvault']);
});
