// Novel wave-91 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave91 } from '../src/novelcmds-wave91.js';

test('wave91 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave91(name => names.push(name), {});
  assert.deepEqual(names, ['buybackbroch', 'dissentbroch', 'lockbroch', 'forfeitbroch', 'reprievebroch', 'royaltybroch', 'reunionbroch', 'resonancebroch', 'sunsetbroch']);
});
