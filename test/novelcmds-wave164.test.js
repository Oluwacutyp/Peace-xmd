// Novel wave-164 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave164 } from '../src/novelcmds-wave164.js';

test('wave164 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave164(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryterreplein', 'claimterreplein', 'ultimateterreplein', 'endowmentterreplein', 'releaseterreplein', 'graduationterreplein', 'dividendterreplein', 'yieldterreplein', 'panelterreplein']);
});
