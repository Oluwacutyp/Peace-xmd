// Novel wave-36 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave36 } from '../src/novelcmds-wave36.js';

test('wave36 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave36(name => names.push(name), {});
  assert.deepEqual(names, ['forgerywrit', 'claimwrit', 'ultimatewrit', 'endowmentwrit', 'releasewrit', 'graduationwrit', 'dividendwrit', 'yieldwrit', 'panelwrit']);
});
