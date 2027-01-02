// Novel wave-188 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave188 } from '../src/novelcmds-wave188.js';

test('wave188 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave188(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryrevetment', 'claimrevetment', 'ultimaterevetment', 'endowmentrevetment', 'releaserevetment', 'graduationrevetment', 'dividendrevetment', 'yieldrevetment', 'panelrevetment']);
});
