// Novel wave-34 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave34 } from '../src/novelcmds-wave34.js';

test('wave34 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave34(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycharter', 'claimcharter', 'ultimatecharter', 'endowmentcharter', 'releasecharter', 'graduationcharter', 'dividendcharter', 'yieldcharter', 'panelcharter']);
});
