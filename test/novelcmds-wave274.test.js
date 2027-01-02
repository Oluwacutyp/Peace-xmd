// Novel wave-274 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave274 } from '../src/novelcmds-wave274.js';

test('wave274 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave274(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerywatchtower', 'claimwatchtower', 'ultimatewatchtower', 'endowmentwatchtower', 'releasewatchtower', 'graduationwatchtower', 'dividendwatchtower', 'yieldwatchtower', 'panelwatchtower']);
});
