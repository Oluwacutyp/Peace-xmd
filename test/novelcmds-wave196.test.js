// Novel wave-196 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave196 } from '../src/novelcmds-wave196.js';

test('wave196 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave196(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryescarp', 'claimescarp', 'ultimateescarp', 'endowmentescarp', 'releaseescarp', 'graduationescarp', 'dividendescarp', 'yieldescarp', 'panelescarp']);
});
