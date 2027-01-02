// Novel wave-334 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave334 } from '../src/novelcmds-wave334.js';

test('wave334 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave334(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryfortwall', 'claimfortwall', 'ultimatefortwall', 'endowmentfortwall', 'releasefortwall', 'graduationfortwall', 'dividendfortwall', 'yieldfortwall', 'panelfortwall']);
});
