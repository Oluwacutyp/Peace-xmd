// Novel wave-54 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave54 } from '../src/novelcmds-wave54.js';

test('wave54 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave54(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryscroll', 'claimscroll', 'ultimatescroll', 'endowmentscroll', 'releasescroll', 'graduationscroll', 'dividendscroll', 'yieldscroll', 'panelscroll']);
});
