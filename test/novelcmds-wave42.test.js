// Novel wave-42 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave42 } from '../src/novelcmds-wave42.js';

test('wave42 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave42(name => names.push(name), {});
  assert.deepEqual(names, ['forgerymandate', 'claimmandate', 'ultimatemandate', 'endowmentmandate', 'releasemandate', 'graduationmandate', 'dividendmandate', 'yieldmandate', 'panelmandate']);
});
