// Novel wave-238 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave238 } from '../src/novelcmds-wave238.js';

test('wave238 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave238(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerywagenburg', 'claimwagenburg', 'ultimatewagenburg', 'endowmentwagenburg', 'releasewagenburg', 'graduationwagenburg', 'dividendwagenburg', 'yieldwagenburg', 'panelwagenburg']);
});
