// Novel wave-195 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave195 } from '../src/novelcmds-wave195.js';

test('wave195 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave195(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackescarp', 'dissentescarp', 'lockescarp', 'forfeitescarp', 'reprieveescarp', 'royaltyescarp', 'reunionescarp', 'resonanceescarp', 'sunsetescarp']);
});
