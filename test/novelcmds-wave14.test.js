// Novel wave-14 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave14 } from '../src/novelcmds-wave14.js';

test('wave14 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave14(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryappeal', 'dissentappeal', 'counteroverride', 'bondforfeit', 'reprieve', 'royaltyappeal', 'syndicatesplit', 'synergytier', 'renewalsunset']);
});
