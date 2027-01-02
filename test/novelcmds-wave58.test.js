// Novel wave-58 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave58 } from '../src/novelcmds-wave58.js';

test('wave58 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave58(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryobelisk', 'claimobelisk', 'ultimateobelisk', 'endowmentobelisk', 'releaseobelisk', 'graduationobelisk', 'dividendobelisk', 'yieldobelisk', 'panelobelisk']);
});
