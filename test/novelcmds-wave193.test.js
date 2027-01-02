// Novel wave-193 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave193 } from '../src/novelcmds-wave193.js';

test('wave193 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave193(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackfosse', 'dissentfosse', 'lockfosse', 'forfeitfosse', 'reprievefosse', 'royaltyfosse', 'reunionfosse', 'resonancefosse', 'sunsetfosse']);
});
