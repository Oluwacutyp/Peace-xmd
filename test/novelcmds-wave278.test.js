// Novel wave-278 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave278 } from '../src/novelcmds-wave278.js';

test('wave278 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave278(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerystronghold', 'claimstronghold', 'ultimatestronghold', 'endowmentstronghold', 'releasestronghold', 'graduationstronghold', 'dividendstronghold', 'yieldstronghold', 'panelstronghold']);
});
