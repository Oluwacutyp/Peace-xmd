// Novel wave-317 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave317 } from '../src/novelcmds-wave317.js';

test('wave317 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave317(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackringwall', 'dissentringwall', 'lockringwall', 'forfeitringwall', 'reprieveringwall', 'royaltyringwall', 'reunionringwall', 'resonanceringwall', 'sunsetringwall']);
});
