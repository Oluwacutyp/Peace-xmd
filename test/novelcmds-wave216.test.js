// Novel wave-216 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave216 } from '../src/novelcmds-wave216.js';

test('wave216 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave216(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryabatis', 'claimabatis', 'ultimateabatis', 'endowmentabatis', 'releaseabatis', 'graduationabatis', 'dividendabatis', 'yieldabatis', 'panelabatis']);
});
