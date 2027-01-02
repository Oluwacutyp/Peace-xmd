// Novel wave-43 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave43 } from '../src/novelcmds-wave43.js';

test('wave43 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave43(name => names.push(name), {});
  assert.deepEqual(names, ['buybackordinance', 'dissentordinance', 'lockordinance', 'forfeitordinance', 'reprieveordinance', 'royaltyordinance', 'reunionordinance', 'resonanceordinance', 'sunsetordinance']);
});
