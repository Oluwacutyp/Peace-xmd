// Novel wave-56 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave56 } from '../src/novelcmds-wave56.js';

test('wave56 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave56(name => names.push(name), {});
  assert.deepEqual(names, ['forgerystele', 'claimstele', 'ultimatestele', 'endowmentstele', 'releasestele', 'graduationstele', 'dividendstele', 'yieldstele', 'panelstele']);
});
