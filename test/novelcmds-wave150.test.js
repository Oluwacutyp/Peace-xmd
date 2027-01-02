// Novel wave-150 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave150 } from '../src/novelcmds-wave150.js';

test('wave150 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave150(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerymerlon', 'claimmerlon', 'ultimatemerlon', 'endowmentmerlon', 'releasemerlon', 'graduationmerlon', 'dividendmerlon', 'yieldmerlon', 'panelmerlon']);
});
