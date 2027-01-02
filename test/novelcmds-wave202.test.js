// Novel wave-202 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave202 } from '../src/novelcmds-wave202.js';

test('wave202 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave202(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryparados', 'claimparados', 'ultimateparados', 'endowmentparados', 'releaseparados', 'graduationparados', 'dividendparados', 'yieldparados', 'panelparados']);
});
