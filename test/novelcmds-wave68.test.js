// Novel wave-68 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave68 } from '../src/novelcmds-wave68.js';

test('wave68 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave68(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycromlech', 'claimcromlech', 'ultimatecromlech', 'endowmentcromlech', 'releasecromlech', 'graduationcromlech', 'dividendcromlech', 'yieldcromlech', 'panelcromlech']);
});
