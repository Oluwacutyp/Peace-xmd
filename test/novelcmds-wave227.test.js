// Novel wave-227 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave227 } from '../src/novelcmds-wave227.js';

test('wave227 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave227(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackgorge', 'dissentgorge', 'lockgorge', 'forfeitgorge', 'reprievegorge', 'royaltygorge', 'reuniongorge', 'resonancegorge', 'sunsetgorge']);
});
