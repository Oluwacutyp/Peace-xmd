// Novel wave-239 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave239 } from '../src/novelcmds-wave239.js';

test('wave239 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave239(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacklaager', 'dissentlaager', 'locklaager', 'forfeitlaager', 'reprievelaager', 'royaltylaager', 'reunionlaager', 'resonancelaager', 'sunsetlaager']);
});
