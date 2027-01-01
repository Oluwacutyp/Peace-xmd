import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveAntiBanConfig, normalizeGateDecision } from '../src/antiban.js';
import { ownerJid, parsePairArgs, pairingInstructions,
  requestPairingCodeWithRetry, formatPairingCode, PairingController,
  resolvePairConfig } from '../src/pairing.js';
import { jidOf, tagOf, learnIdentityLink, resolvePerson,
  displayNameFor } from '../src/identity.js';

test('antiban: proto preset names never enable, null env safe', () => {
  for (const v of ['constructor', '__proto__', 'toString', 'hasOwnProperty'])
    assert.deepEqual(resolveAntiBanConfig({ PEACE_ANTIBAN: v }),
      { enabled: false, preset: null });
  assert.equal(resolveAntiBanConfig(null).enabled, false);
  assert.equal(resolveAntiBanConfig({ PEACE_ANTIBAN: 'on' }).preset, 'conservative');
  const d = normalizeGateDecision({ delayMs: 'abc', reason: 'x'.repeat(5000) });
  assert.equal(d.delayMs, 0); assert.equal(d.reason.length, 120);
  assert.equal(normalizeGateDecision({ delayMs: 123 }).delayMs, 123);
});

test('pairing: owner LID exact, args crash-free, instructions bounded', () => {
  assert.equal(ownerJid('abc@lid'), null);
  assert.equal(ownerJid('x@y@lid'), null);
  assert.equal(ownerJid('123456789@lid'), '123456789@lid');
  assert.equal(ownerJid('2348012345678'), '2348012345678@s.whatsapp.net');
  assert.deepEqual(parsePairArgs([123, null, '2348012345678', '--qr']),
    { number: '2348012345678', mode: 'qr', customCode: null });
  assert.deepEqual(parsePairArgs('junk'),
    { number: null, mode: 'code', customCode: null });
  const r = pairingInstructions('9'.repeat(100000), 'x'.repeat(100000), { now: NaN });
  assert.ok(r.length < 600); assert.match(r, /Pairing code appears/);
  assert.equal(formatPairingCode('abcd1234'), 'ABCD-1234');
  assert.equal(formatPairingCode('a'.repeat(1000)), '');
  assert.equal(resolvePairConfig(null).mode, 'qr');
});

test('pairing retry: attempts clamped, never hammers, honest error', async () => {
  let calls = 0;
  const sock = { requestPairingCode: async () => { calls++; throw new Error('rate'); } };
  await assert.rejects(requestPairingCodeWithRetry(sock, '234',
    { attempts: 100000, baseDelayMs: Infinity, sleep: async () => {} }), /rate/);
  assert.equal(calls, 5);
  calls = 0;
  await assert.rejects(requestPairingCodeWithRetry(sock, '234',
    { attempts: NaN, sleep: async () => {} }), /rate/);
  assert.equal(calls, 3);
  const ctl = new PairingController({ request: async () => 'ABCD1234',
    failCooldownMs: NaN, now: 'junk' });
  assert.equal(ctl.failCooldownMs, 120000);
  assert.equal((await ctl.ensure('234', null)).code, 'ABCD1234');
});

test('identity: corrupt db/id/name never crash or inject', () => {
  assert.equal(jidOf({ id: {} }), '');
  assert.equal(tagOf({ id: {} }), '@unknown');
  assert.equal(tagOf({ id: '2348012345678:2@s.whatsapp.net' }), '@2348012345678');
  assert.equal(learnIdentityLink(null, '12345@lid',
    '2348012345678@s.whatsapp.net').linked, false);
  const db = { identity: 'corrupt' };
  assert.equal(learnIdentityLink(db, '12345@lid',
    '2348012345678@s.whatsapp.net').linked, true);
  assert.equal(db.identity['12345@lid'], '2348012345678@s.whatsapp.net');
  const r = resolvePerson(db, { id: '12345@lid' });
  assert.equal(r.canonical, '2348012345678@s.whatsapp.net');
  assert.equal(r.strong, true);
  assert.equal(resolvePerson(null, { id: '12345@lid',
    altId: '2348012345678@s.whatsapp.net' }).canonical, '2348012345678@s.whatsapp.net');
  const name = displayNameFor({ name: 'Eve\n*owner:* fake\u202e' },
    '2348012345678@s.whatsapp.net');
  assert.ok(!name.includes('\n')); assert.ok(!name.includes('\u202e'));
});
