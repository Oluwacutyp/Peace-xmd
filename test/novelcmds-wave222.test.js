// Novel wave-222 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave222 } from '../src/novelcmds-wave222.js';

test('wave222 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave222(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryblockhouse', 'claimblockhouse', 'ultimateblockhouse', 'endowmentblockhouse', 'releaseblockhouse', 'graduationblockhouse', 'dividendblockhouse', 'yieldblockhouse', 'panelblockhouse']);
});
