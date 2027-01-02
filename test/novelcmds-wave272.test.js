// Novel wave-272 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave272 } from '../src/novelcmds-wave272.js';

test('wave272 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave272(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerygatehouse', 'claimgatehouse', 'ultimategatehouse', 'endowmentgatehouse', 'releasegatehouse', 'graduationgatehouse', 'dividendgatehouse', 'yieldgatehouse', 'panelgatehouse']);
});
