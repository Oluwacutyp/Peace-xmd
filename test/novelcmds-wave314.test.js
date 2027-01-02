// Novel wave-314 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave314 } from '../src/novelcmds-wave314.js';

test('wave314 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave314(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerywatchkeep', 'claimwatchkeep', 'ultimatewatchkeep', 'endowmentwatchkeep', 'releasewatchkeep', 'graduationwatchkeep', 'dividendwatchkeep', 'yieldwatchkeep', 'panelwatchkeep']);
});
