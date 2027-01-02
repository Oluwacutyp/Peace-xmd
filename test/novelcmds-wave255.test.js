// Novel wave-255 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave255 } from '../src/novelcmds-wave255.js';

test('wave255 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave255(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackringwork', 'dissentringwork', 'lockringwork', 'forfeitringwork', 'reprieveringwork', 'royaltyringwork', 'reunionringwork', 'resonanceringwork', 'sunsetringwork']);
});
