// Novel wave-147 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave147 } from '../src/novelcmds-wave147.js';

test('wave147 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave147(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackembrasure', 'dissentembrasure', 'lockembrasure', 'forfeitembrasure', 'reprieveembrasure', 'royaltyembrasure', 'reunionembrasure', 'resonanceembrasure', 'sunsetembrasure']);
});
