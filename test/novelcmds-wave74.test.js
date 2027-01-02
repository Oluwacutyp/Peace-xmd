// Novel wave-74 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave74 } from '../src/novelcmds-wave74.js';

test('wave74 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave74(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryhenge', 'claimhenge', 'ultimatehenge', 'endowmenthenge', 'releasehenge', 'graduationhenge', 'dividendhenge', 'yieldhenge', 'panelhenge']);
});
