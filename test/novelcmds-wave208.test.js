// Novel wave-208 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave208 } from '../src/novelcmds-wave208.js';

test('wave208 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave208(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryrampart', 'claimrampart', 'ultimaterampart', 'endowmentrampart', 'releaserampart', 'graduationrampart', 'dividendrampart', 'yieldrampart', 'panelrampart']);
});
