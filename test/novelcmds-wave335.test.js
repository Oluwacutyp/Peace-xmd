// Novel wave-335 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave335 } from '../src/novelcmds-wave335.js';

test('wave335 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave335(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcastlewall', 'dissentcastlewall', 'lockcastlewall', 'forfeitcastlewall', 'reprievecastlewall', 'royaltycastlewall', 'reunioncastlewall', 'resonancecastlewall', 'sunsetcastlewall']);
});
