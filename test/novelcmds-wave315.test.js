// Novel wave-315 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave315 } from '../src/novelcmds-wave315.js';

test('wave315 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave315(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackseawall', 'dissentseawall', 'lockseawall', 'forfeitseawall', 'reprieveseawall', 'royaltyseawall', 'reunionseawall', 'resonanceseawall', 'sunsetseawall']);
});
