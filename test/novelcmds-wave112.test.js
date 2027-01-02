// Novel wave-112 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave112 } from '../src/novelcmds-wave112.js';

test('wave112 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave112(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryportcullis', 'claimportcullis', 'ultimateportcullis', 'endowmentportcullis', 'releaseportcullis', 'graduationportcullis', 'dividendportcullis', 'yieldportcullis', 'panelportcullis']);
});
