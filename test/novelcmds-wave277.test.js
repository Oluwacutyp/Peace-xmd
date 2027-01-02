// Novel wave-277 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave277 } from '../src/novelcmds-wave277.js';

test('wave277 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave277(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackstronghold', 'dissentstronghold', 'lockstronghold', 'forfeitstronghold', 'reprievestronghold', 'royaltystronghold', 'reunionstronghold', 'resonancestronghold', 'sunsetstronghold']);
});
