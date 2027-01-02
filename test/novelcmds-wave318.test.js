// Novel wave-318 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave318 } from '../src/novelcmds-wave318.js';

test('wave318 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave318(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryringwall', 'claimringwall', 'ultimateringwall', 'endowmentringwall', 'releaseringwall', 'graduationringwall', 'dividendringwall', 'yieldringwall', 'panelringwall']);
});
