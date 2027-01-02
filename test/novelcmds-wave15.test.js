// Novel wave-15 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave15 } from '../src/novelcmds-wave15.js';

test('wave15 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave15(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryprecedent', 'dissentprecedent', 'overridelock', 'forfeitappeal', 'reprievebond', 'royaltyprecedent', 'splitreunion', 'synergyresonance', 'sunsetappeal']);
});
