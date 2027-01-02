// Novel wave-260 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave260 } from '../src/novelcmds-wave260.js';

test('wave260 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave260(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerytowerhouse', 'claimtowerhouse', 'ultimatetowerhouse', 'endowmenttowerhouse', 'releasetowerhouse', 'graduationtowerhouse', 'dividendtowerhouse', 'yieldtowerhouse', 'paneltowerhouse']);
});
