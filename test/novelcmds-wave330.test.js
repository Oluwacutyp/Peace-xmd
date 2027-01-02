// Novel wave-330 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave330 } from '../src/novelcmds-wave330.js';

test('wave330 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave330(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerygatewall', 'claimgatewall', 'ultimategatewall', 'endowmentgatewall', 'releasegatewall', 'graduationgatewall', 'dividendgatewall', 'yieldgatewall', 'panelgatewall']);
});
