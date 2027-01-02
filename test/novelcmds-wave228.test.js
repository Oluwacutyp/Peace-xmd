// Novel wave-228 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave228 } from '../src/novelcmds-wave228.js';

test('wave228 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave228(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerygorge', 'claimgorge', 'ultimategorge', 'endowmentgorge', 'releasegorge', 'graduationgorge', 'dividendgorge', 'yieldgorge', 'panelgorge']);
});
