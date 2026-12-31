import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { sendIndividualTag, TagRateLimiter } from '../src/individualtag.js';

const meta = { addressingMode: 'lid', participants: [
  { id: '111@lid', phoneNumber: '234111@s.whatsapp.net' },
  { id: '222@lid', phoneNumber: '234222@s.whatsapp.net' },
  { id: '999@lid', phoneNumber: '234999@s.whatsapp.net' }, // self
]};
function fakeSock(over = {}) {
  const calls = { nodes: [], sentNode: null, asserted: null };
  const sock = {
    user: { id: '234999:2@s.whatsapp.net', lid: '999:2@lid' },
    authState: { creds: { account: { fake: true } } },
    getUSyncDevices: async jids => jids.flatMap(j => [
      { jid: j.replace('@lid', ':3@lid').replace('@s.whatsapp.net', ':3@s.whatsapp.net') }]),
    assertSessions: async d => { calls.asserted = d; return true; },
    createParticipantNodes: async (devs, message) => ({
      nodes: devs.map(d => ({ tag: 'to', attrs: { jid: d }, message })),
      shouldIncludeDeviceIdentity: true }),
    sendNode: async n => { calls.sentNode = n; },
    ...over,
  };
  return { sock, calls };
}

test('each member gets own mention node, self gets deviceSentMessage', async () => {
  const { sock, calls } = fakeSock();
  const r = await sendIndividualTag({ sock, chat: '1@g.us', meta,
    text: 'Meeting now', encodeIdentity: () => Buffer.from('id'),
    limiter: new TagRateLimiter(0) });
  assert.equal(r.ok, true); assert.equal(r.mode, 'lid');
  const parts = calls.sentNode.content.find(c => c.tag === 'participants').content;
  const texts = parts.map(p => p.message.extendedTextMessage?.text
    || p.message.deviceSentMessage?.message.extendedTextMessage.text);
  assert.ok(texts.some(t => t.includes('@111') && t.includes('Meeting now')));
  assert.ok(texts.some(t => t.includes('@222')));
  assert.ok(!texts.some(t => t.includes('@111') && t.includes('@222')),
    'no member sees another member tag');
  assert.ok(parts.some(p => p.message.deviceSentMessage), 'self copy present');
  assert.ok(calls.sentNode.content.some(c => c.tag === 'device-identity'),
    'device identity included via injected encoder, not a global');
  assert.equal(calls.sentNode.attrs.addressing_mode, 'lid');
  assert.ok(!calls.asserted.some(d => d.startsWith('234999:2')),
    'own current device excluded from assertSessions');
});

test('pn addressing mode respected, never defaults to lid', async () => {
  const { sock, calls } = fakeSock();
  const r = await sendIndividualTag({ sock, chat: '1@g.us',
    meta: { ...meta, addressingMode: 'pn' }, text: 'hi',
    encodeIdentity: () => Buffer.from('id'), limiter: new TagRateLimiter(0) });
  assert.equal(r.mode, 'pn');
  assert.equal(calls.sentNode.attrs.addressing_mode, 'pn');
});

test('missing Baileys API throws for caller fallback, no eval anywhere', async () => {
  const { sock } = fakeSock({ createParticipantNodes: undefined });
  await assert.rejects(() => sendIndividualTag({ sock, chat: '1@g.us', meta,
    text: 'hi', limiter: new TagRateLimiter(0) }), /unavailable/);
  const src = fs.readFileSync(new URL('../src/individualtag.js', import.meta.url), 'utf8');
  assert.ok(!/\beval\b|new Function/.test(src));
});

test('hanging device lookup times out instead of silencing bot', async () => {
  const { sock } = fakeSock({ getUSyncDevices: () => new Promise(() => {}) });
  await assert.rejects(() => sendIndividualTag({ sock, chat: '1@g.us', meta,
    text: 'hi', limiter: new TagRateLimiter(0), timeoutMs: 50 }), /timed out/);
});

test('rate limit blocks repeat individual tag in same group', async () => {
  const { sock } = fakeSock();
  const limiter = new TagRateLimiter(30000);
  const a = await sendIndividualTag({ sock, chat: '1@g.us', meta, text: 'x',
    encodeIdentity: () => Buffer.from('id'), limiter, now: 1000 });
  const b = await sendIndividualTag({ sock, chat: '1@g.us', meta, text: 'x',
    encodeIdentity: () => Buffer.from('id'), limiter, now: 2000 });
  assert.equal(a.ok, true);
  assert.deepEqual([b.ok, b.reason], [false, 'rate']);
});

test('v2 chunking: 25 members = 3 sends, same msgId, paced, diagnostics', async () => {
  const many = { addressingMode: 'lid', participants: [
    ...Array.from({ length: 25 }, (_, i) => ({ id: `${100 + i}@lid`, phoneNumber: `234${100 + i}@s.whatsapp.net` })),
    { id: '999@lid', phoneNumber: '234999@s.whatsapp.net' }] };
  const sent = [], sleeps = [];
  const { sock } = fakeSock({ sendNode: async n => { sent.push(n); } });
  const r = await sendIndividualTag({ sock, chat: '1@g.us', meta: many, text: 'hi',
    encodeIdentity: () => Buffer.from('id'), limiter: new TagRateLimiter(0),
    sleep: async ms => { sleeps.push(ms); } });
  assert.equal(r.ok, true);
  assert.equal(sent.length, 3, '12/12/1 chunks');
  assert.equal(new Set(sent.map(n => n.attrs.id)).size, 1, 'same msgId across chunks');
  assert.deepEqual(sleeps, [1500, 1500], '1.5s pacing between chunks only');
  assert.deepEqual([r.chunks, r.sentChunks, r.noDev, r.errs.length], [3, 3, 0, 0]);
  const selfCopies = sent.flatMap(n => n.content.find(c => c.tag === 'participants').content)
    .filter(p => p.message.deviceSentMessage);
  assert.equal(selfCopies.length, 1, 'self copy only in first chunk');
});

test('v2 targetOf: pn mode mentions phoneNumber jid, lid mentions lid', async () => {
  const { sock, calls } = fakeSock();
  await sendIndividualTag({ sock, chat: '1@g.us', meta: { ...meta, addressingMode: 'pn' },
    text: 'hi', encodeIdentity: () => Buffer.from('id'), limiter: new TagRateLimiter(0) });
  const parts = calls.sentNode.content.find(c => c.tag === 'participants').content;
  const mentions = parts.flatMap(p => p.message.extendedTextMessage?.contextInfo?.mentionedJid || []);
  assert.deepEqual(mentions.sort(), ['234111@s.whatsapp.net', '234222@s.whatsapp.net']);
});

test('v2 error collection: one node failure = partial success, no throw', async () => {
  const { sock } = fakeSock({
    createParticipantNodes: async (devs, message) => {
      if (message.extendedTextMessage?.text.includes('@111')) throw new Error('boom');
      return { nodes: devs.map(d => ({ tag: 'to', attrs: { jid: d }, message })),
        shouldIncludeDeviceIdentity: false };
    } });
  const r = await sendIndividualTag({ sock, chat: '1@g.us', meta, text: 'hi',
    encodeIdentity: () => Buffer.from('id'), limiter: new TagRateLimiter(0) });
  assert.equal(r.ok, true, 'partial success, caller must not double-send fallback');
  assert.equal(r.errs.length, 1); assert.match(r.errs[0], /111/);
  assert.equal(r.tagged, 1);
});
