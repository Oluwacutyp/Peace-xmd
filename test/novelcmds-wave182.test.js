// Novel wave-182 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave182 } from '../src/novelcmds-wave182.js';

test('wave182 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave182(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycovertway', 'claimcovertway', 'ultimatecovertway', 'endowmentcovertway', 'releasecovertway', 'graduationcovertway', 'dividendcovertway', 'yieldcovertway', 'panelcovertway']);
});
