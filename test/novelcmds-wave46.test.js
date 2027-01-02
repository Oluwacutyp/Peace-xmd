// Novel wave-46 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave46 } from '../src/novelcmds-wave46.js';

test('wave46 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave46(name => names.push(name), {});
  assert.deepEqual(names, ['forgerystatute', 'claimstatute', 'ultimatestatute', 'endowmentstatute', 'releasestatute', 'graduationstatute', 'dividendstatute', 'yieldstatute', 'panelstatute']);
});
