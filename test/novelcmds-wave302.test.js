// Novel wave-302 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave302 } from '../src/novelcmds-wave302.js';

test('wave302 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave302(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryinnerkeep', 'claiminnerkeep', 'ultimateinnerkeep', 'endowmentinnerkeep', 'releaseinnerkeep', 'graduationinnerkeep', 'dividendinnerkeep', 'yieldinnerkeep', 'panelinnerkeep']);
});
