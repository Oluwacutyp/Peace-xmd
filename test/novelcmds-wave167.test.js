// Novel wave-167 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave167 } from '../src/novelcmds-wave167.js';

test('wave167 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave167(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackditch', 'dissentditch', 'lockditch', 'forfeitditch', 'reprieveditch', 'royaltyditch', 'reunionditch', 'resonanceditch', 'sunsetditch']);
});
