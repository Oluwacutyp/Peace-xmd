// Novel wave-316 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave316 } from '../src/novelcmds-wave316.js';

test('wave316 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave316(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryseawall', 'claimseawall', 'ultimateseawall', 'endowmentseawall', 'releaseseawall', 'graduationseawall', 'dividendseawall', 'yieldseawall', 'panelseawall']);
});
