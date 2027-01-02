// Novel wave-184 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave184 } from '../src/novelcmds-wave184.js';

test('wave184 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave184(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerytalus', 'claimtalus', 'ultimatetalus', 'endowmenttalus', 'releasetalus', 'graduationtalus', 'dividendtalus', 'yieldtalus', 'paneltalus']);
});
