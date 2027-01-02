// Novel wave-84 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave84 } from '../src/novelcmds-wave84.js';

test('wave84 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave84(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycapstone', 'claimcapstone', 'ultimatecapstone', 'endowmentcapstone', 'releasecapstone', 'graduationcapstone', 'dividendcapstone', 'yieldcapstone', 'panelcapstone']);
});
