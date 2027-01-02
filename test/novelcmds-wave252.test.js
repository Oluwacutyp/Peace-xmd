// Novel wave-252 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave252 } from '../src/novelcmds-wave252.js';

test('wave252 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave252(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycastellum', 'claimcastellum', 'ultimatecastellum', 'endowmentcastellum', 'releasecastellum', 'graduationcastellum', 'dividendcastellum', 'yieldcastellum', 'panelcastellum']);
});
