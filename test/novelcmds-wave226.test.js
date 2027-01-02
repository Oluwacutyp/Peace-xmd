// Novel wave-226 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave226 } from '../src/novelcmds-wave226.js';

test('wave226 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave226(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryflank', 'claimflank', 'ultimateflank', 'endowmentflank', 'releaseflank', 'graduationflank', 'dividendflank', 'yieldflank', 'panelflank']);
});
