// Novel wave-288 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave288 } from '../src/novelcmds-wave288.js';

test('wave288 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave288(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryouterbailey', 'claimouterbailey', 'ultimateouterbailey', 'endowmentouterbailey', 'releaseouterbailey', 'graduationouterbailey', 'dividendouterbailey', 'yieldouterbailey', 'panelouterbailey']);
});
