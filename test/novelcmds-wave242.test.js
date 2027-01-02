// Novel wave-242 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave242 } from '../src/novelcmds-wave242.js';

test('wave242 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave242(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryzareba', 'claimzareba', 'ultimatezareba', 'endowmentzareba', 'releasezareba', 'graduationzareba', 'dividendzareba', 'yieldzareba', 'panelzareba']);
});
