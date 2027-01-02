// Novel wave-290 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave290 } from '../src/novelcmds-wave290.js';

test('wave290 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave290(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryinnerbailey', 'claiminnerbailey', 'ultimateinnerbailey', 'endowmentinnerbailey', 'releaseinnerbailey', 'graduationinnerbailey', 'dividendinnerbailey', 'yieldinnerbailey', 'panelinnerbailey']);
});
