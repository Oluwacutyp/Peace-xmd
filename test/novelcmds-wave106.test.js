// Novel wave-106 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave106 } from '../src/novelcmds-wave106.js';

test('wave106 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave106(name => names.push(name), {});
  assert.deepEqual(names, ['forgerydonjon', 'claimdonjon', 'ultimatedonjon', 'endowmentdonjon', 'releasedonjon', 'graduationdonjon', 'dividenddonjon', 'yielddonjon', 'paneldonjon']);
});
