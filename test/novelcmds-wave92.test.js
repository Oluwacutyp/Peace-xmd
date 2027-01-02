// Novel wave-92 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave92 } from '../src/novelcmds-wave92.js';

test('wave92 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave92(name => names.push(name), {});
  assert.deepEqual(names, ['forgerybroch', 'claimbroch', 'ultimatebroch', 'endowmentbroch', 'releasebroch', 'graduationbroch', 'dividendbroch', 'yieldbroch', 'panelbroch']);
});
