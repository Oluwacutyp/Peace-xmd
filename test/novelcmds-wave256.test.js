// Novel wave-256 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave256 } from '../src/novelcmds-wave256.js';

test('wave256 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave256(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryringwork', 'claimringwork', 'ultimateringwork', 'endowmentringwork', 'releaseringwork', 'graduationringwork', 'dividendringwork', 'yieldringwork', 'panelringwork']);
});
