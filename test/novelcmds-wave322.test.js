// Novel wave-322 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave322 } from '../src/novelcmds-wave322.js';

test('wave322 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave322(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerystonewall', 'claimstonewall', 'ultimatestonewall', 'endowmentstonewall', 'releasestonewall', 'graduationstonewall', 'dividendstonewall', 'yieldstonewall', 'panelstonewall']);
});
