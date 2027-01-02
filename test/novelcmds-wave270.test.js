// Novel wave-270 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave270 } from '../src/novelcmds-wave270.js';

test('wave270 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave270(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryfortkeep', 'claimfortkeep', 'ultimatefortkeep', 'endowmentfortkeep', 'releasefortkeep', 'graduationfortkeep', 'dividendfortkeep', 'yieldfortkeep', 'panelfortkeep']);
});
