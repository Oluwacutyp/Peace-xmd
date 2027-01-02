// Novel wave-5 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave5 } from '../src/novelcmds-wave5.js';

test('wave5 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave5(name => names.push(name), {});
  assert.deepEqual(names, ['nativewar', 'raidrole', 'decree', 'scarmutation', 'poisoncraft', 'petmythic', 'betrayal', 'rivalheir']);
  for (const k of ['nativeWarHp'])
    assert.ok(out[k] !== undefined, k);
});
