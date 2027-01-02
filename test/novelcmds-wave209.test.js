// Novel wave-209 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave209 } from '../src/novelcmds-wave209.js';

test('wave209 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave209(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackbulwark', 'dissentbulwark', 'lockbulwark', 'forfeitbulwark', 'reprievebulwark', 'royaltybulwark', 'reunionbulwark', 'resonancebulwark', 'sunsetbulwark']);
});
