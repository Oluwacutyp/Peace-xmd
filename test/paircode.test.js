import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolvePairConfig, parsePairArgs, requestPairingCodeWithRetry,
  normalizeCustomCode, pairingInstructions } from '../src/pairing.js';
import { pairingPage } from '../src/webpair.js';

test('env config: PEACE_PAIR_NUMBER + MODE=code', () => {
  const c = resolvePairConfig({ PEACE_PAIR_NUMBER: '+234 801 234 5678', PEACE_PAIR_MODE: 'code' });
  assert.equal(c.number, '2348012345678'); assert.equal(c.mode, 'code');
});
test('legacy PEACE_PAIRING still works, defaults code', () => {
  const c = resolvePairConfig({ PEACE_PAIRING: '2348012345678' });
  assert.equal(c.number, '2348012345678'); assert.equal(c.mode, 'code');
});
test('mode qr explicit, no number defaults qr', () => {
  assert.equal(resolvePairConfig({ PEACE_PAIR_NUMBER: '2348012345678', PEACE_PAIR_MODE: 'qr' }).mode, 'qr');
  assert.equal(resolvePairConfig({}).mode, 'qr');
  assert.equal(resolvePairConfig({ PEACE_PAIR_MODE: 'bogus' }).mode, 'qr');
});
test('custom code validated 8 alnum', () => {
  assert.equal(normalizeCustomCode('peace-123'), 'PEACE123');
  assert.equal(normalizeCustomCode('short'), null);
  assert.equal(resolvePairConfig({ PEACE_PAIR_CUSTOM_CODE: 'abcd1234' }).customCode, 'ABCD1234');
});
test('CLI args --code/--qr/--custom-code', () => {
  assert.deepEqual(parsePairArgs(['2348012345678', '--code']),
    { number: '2348012345678', mode: 'code', customCode: null });
  assert.equal(parsePairArgs(['--qr', '2348012345678']).mode, 'qr');
  assert.equal(parsePairArgs(['2348012345678', '--custom-code', 'abcd1234']).customCode, 'ABCD1234');
});
test('retry with backoff then success, custom code passed', async () => {
  let calls = 0; const seen = [];
  const sock = { requestPairingCode: async (n, custom) => {
    calls++; seen.push([n, custom]);
    if (calls < 3) throw new Error('rate limited');
    return custom || 'ABCD1234';
  } };
  const code = await requestPairingCodeWithRetry(sock, '2348012345678',
    { customCode: 'PEACE123', attempts: 3, baseDelayMs: 1, sleep: async () => {} });
  assert.equal(code, 'PEACE123'); assert.equal(calls, 3);
  assert.deepEqual(seen[0], ['2348012345678', 'PEACE123']);
});
test('retry exhausts honest error', async () => {
  const sock = { requestPairingCode: async () => { throw new Error('nope'); } };
  await assert.rejects(requestPairingCodeWithRetry(sock, '2348012345678',
    { attempts: 2, baseDelayMs: 1, sleep: async () => {} }), /nope/);
});
test('web page toggle QR | Pair code, token preserved', () => {
  const html = pairingPage({ connected: false, commands: 1, version: '2.3.0',
    paired: false, uptimeMin: 1, mode: 'qr', token: 'tok123', qrText: 'QRBLOCK' });
  assert.match(html, /Pair code/); assert.match(html, /QR/);
  assert.match(html, /QRBLOCK/); assert.match(html, /tok123/);
  const code = pairingPage({ connected: false, commands: 1, version: '2.3.0',
    paired: false, uptimeMin: 1, mode: 'code', token: 'tok123' });
  assert.match(code, /Get pairing code/); assert.match(code, /name="mode" value="code"/);
});
test('rotation: random 180s default, custom 60s same-string refresh', () => {
  assert.equal(resolvePairConfig({ PEACE_PAIRING: '2348012345678' }).rotateMs, 180000);
  const c = resolvePairConfig({ PEACE_PAIRING: '2348012345678',
    PEACE_PAIR_CUSTOM_CODE: 'PEAC2026' });
  assert.equal(c.customCode, 'PEAC2026'); assert.equal(c.rotateMs, 60000);
  assert.equal(resolvePairConfig({ PEACE_PAIR_ROTATE_MS: '5000' }).rotateMs, 30000);
  assert.equal(resolvePairConfig({ PEACE_PAIR_ROTATE_MS: '9999999' }).rotateMs, 600000);
  assert.equal(resolvePairConfig({ PEACE_PAIR_ROTATE_MS: 'bogus' }).rotateMs, 180000);
});
test('instructions stamp expiry / stable custom', () => {
  const r = pairingInstructions('2348012345678', 'ABCD1234',
    { rotateMs: 180000, now: 0 });
  assert.match(r, /ABCD-1234/); assert.match(r, /1970-01-01/);
  assert.match(r, /within 180s/); assert.match(r, /PEACE_PAIR_CUSTOM_CODE/);
  const c = pairingInstructions('2348012345678', 'PEAC2026',
    { customCode: 'PEAC2026' });
  assert.match(c, /PEAC-2026/); assert.match(c, /stable/);
});
