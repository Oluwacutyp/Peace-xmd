// Novel wave-283 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave283 } from '../src/novelcmds-wave283.js';

test('wave283 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave283(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackbaileykeep', 'dissentbaileykeep', 'lockbaileykeep', 'forfeitbaileykeep', 'reprievebaileykeep', 'royaltybaileykeep', 'reunionbaileykeep', 'resonancebaileykeep', 'sunsetbaileykeep']);
});
