// Novel wave-146 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave146 } from '../src/novelcmds-wave146.js';

test('wave146 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave146(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryparapet', 'claimparapet', 'ultimateparapet', 'endowmentparapet', 'releaseparapet', 'graduationparapet', 'dividendparapet', 'yieldparapet', 'panelparapet']);
});
