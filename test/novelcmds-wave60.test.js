// Novel wave-60 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave60 } from '../src/novelcmds-wave60.js';

test('wave60 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave60(name => names.push(name), {});
  assert.deepEqual(names, ['forgerymonolith', 'claimmonolith', 'ultimatemonolith', 'endowmentmonolith', 'releasemonolith', 'graduationmonolith', 'dividendmonolith', 'yieldmonolith', 'panelmonolith']);
});
