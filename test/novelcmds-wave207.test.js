// Novel wave-207 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave207 } from '../src/novelcmds-wave207.js';

test('wave207 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave207(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackrampart', 'dissentrampart', 'lockrampart', 'forfeitrampart', 'reprieverampart', 'royaltyrampart', 'reunionrampart', 'resonancerampart', 'sunsetrampart']);
});
