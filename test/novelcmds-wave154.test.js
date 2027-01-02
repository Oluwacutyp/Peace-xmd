// Novel wave-154 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave154 } from '../src/novelcmds-wave154.js';

test('wave154 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave154(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryredan', 'claimredan', 'ultimateredan', 'endowmentredan', 'releaseredan', 'graduationredan', 'dividendredan', 'yieldredan', 'panelredan']);
});
