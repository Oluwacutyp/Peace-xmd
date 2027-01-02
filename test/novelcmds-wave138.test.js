// Novel wave-138 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave138 } from '../src/novelcmds-wave138.js';

test('wave138 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave138(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerytenaille', 'claimtenaille', 'ultimatetenaille', 'endowmenttenaille', 'releasetenaille', 'graduationtenaille', 'dividendtenaille', 'yieldtenaille', 'paneltenaille']);
});
