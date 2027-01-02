// Novel wave-181 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave181 } from '../src/novelcmds-wave181.js';

test('wave181 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave181(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcovertway', 'dissentcovertway', 'lockcovertway', 'forfeitcovertway', 'reprievecovertway', 'royaltycovertway', 'reunioncovertway', 'resonancecovertway', 'sunsetcovertway']);
});
