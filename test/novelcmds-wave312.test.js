// Novel wave-312 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave312 } from '../src/novelcmds-wave312.js';

test('wave312 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave312(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycliffkeep', 'claimcliffkeep', 'ultimatecliffkeep', 'endowmentcliffkeep', 'releasecliffkeep', 'graduationcliffkeep', 'dividendcliffkeep', 'yieldcliffkeep', 'panelcliffkeep']);
});
