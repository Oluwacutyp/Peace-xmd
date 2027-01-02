// Novel wave-200 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave200 } from '../src/novelcmds-wave200.js';

test('wave200 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave200(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerytraverse', 'claimtraverse', 'ultimatetraverse', 'endowmenttraverse', 'releasetraverse', 'graduationtraverse', 'dividendtraverse', 'yieldtraverse', 'paneltraverse']);
});
