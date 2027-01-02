// Novel wave-212 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave212 } from '../src/novelcmds-wave212.js';

test('wave212 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave212(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerystockade', 'claimstockade', 'ultimatestockade', 'endowmentstockade', 'releasestockade', 'graduationstockade', 'dividendstockade', 'yieldstockade', 'panelstockade']);
});
