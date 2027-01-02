// Novel wave-230 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave230 } from '../src/novelcmds-wave230.js';

test('wave230 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave230(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerychevauxdefrise', 'claimchevauxdefrise', 'ultimatechevauxdefrise', 'endowmentchevauxdefrise', 'releasechevauxdefrise', 'graduationchevauxdefrise', 'dividendchevauxdefrise', 'yieldchevauxdefrise', 'panelchevauxdefrise']);
});
