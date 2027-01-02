// Novel wave-171 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave171 } from '../src/novelcmds-wave171.js';

test('wave171 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave171(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackbastionette', 'dissentbastionette', 'lockbastionette', 'forfeitbastionette', 'reprievebastionette', 'royaltybastionette', 'reunionbastionette', 'resonancebastionette', 'sunsetbastionette']);
});
