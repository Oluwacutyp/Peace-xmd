// Novel wave-134 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave134 } from '../src/novelcmds-wave134.js';

test('wave134 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave134(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryhornwork', 'claimhornwork', 'ultimatehornwork', 'endowmenthornwork', 'releasehornwork', 'graduationhornwork', 'dividendhornwork', 'yieldhornwork', 'panelhornwork']);
});
