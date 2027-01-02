// Novel wave-199 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave199 } from '../src/novelcmds-wave199.js';

test('wave199 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave199(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacktraverse', 'dissenttraverse', 'locktraverse', 'forfeittraverse', 'reprievetraverse', 'royaltytraverse', 'reuniontraverse', 'resonancetraverse', 'sunsettraverse']);
});
