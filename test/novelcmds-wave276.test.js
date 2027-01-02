// Novel wave-276 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave276 } from '../src/novelcmds-wave276.js';

test('wave276 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave276(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerykeepfast', 'claimkeepfast', 'ultimatekeepfast', 'endowmentkeepfast', 'releasekeepfast', 'graduationkeepfast', 'dividendkeepfast', 'yieldkeepfast', 'panelkeepfast']);
});
