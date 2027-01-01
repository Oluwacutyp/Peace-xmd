import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { vaultRecord, vaultEnvelope, revealViewOnce, isViewOnceMessage } from '../src/viewonce.js';
import { sendTimeoutForReply } from '../src/corepack.js';

const img = { url: 'https://mmg.whatsapp.net/x', directPath: '/x',
  mediaKey: Buffer.from([9, 8, 7]), mimetype: 'image/jpeg' };

test('vv vault records flag-form view-once (imageMessage.viewOnce)', () => {
  const db = {};
  const msg = { key: { id: 'F1', remoteJid: '123@lid', participant: '999@lid',
      participantAlt: '234@s.whatsapp.net' },
    message: { imageMessage: { ...img, viewOnce: true } } };
  assert.equal(isViewOnceMessage(msg.message), true);
  assert.equal(vaultRecord(db, msg), true);
  const env = vaultEnvelope(JSON.parse(JSON.stringify(db)), '123@lid', 'F1');
  assert.deepEqual([...env.message.imageMessage.mediaKey], [9, 8, 7]);
});

test('vv vault records ephemeral + deviceSent wrapped view-once', () => {
  for (const [id, message] of [
    ['E1', { ephemeralMessage: { message:
      { viewOnceMessageV2: { message: { imageMessage: img } } } } }],
    ['D1', { deviceSentMessage: { message:
      { viewOnceMessageV2: { message: { videoMessage: img } } } } }],
    ['D2', { deviceSentMessage: { message:
      { imageMessage: { ...img, viewOnce: true } } } }],
  ]) {
    const db = {};
    assert.equal(vaultRecord(db, { key: { id, remoteJid: 'c@g.us' }, message }), true, id);
    assert.ok(vaultEnvelope(db, 'c@g.us', id), id);
  }
});

test('vv reveal tries every candidate, bounded, logs diagnostics', async () => {
  const db = {};
  vaultRecord(db, { key: { id: 'V9', remoteJid: 'c@g.us' },
    message: { imageMessage: { ...img, viewOnce: true } } });
  const logs = [], sent = [];
  let calls = 0;
  const r = await revealViewOnce({
    quoted: { key: { id: 'V9', remoteJid: 'c@g.us', participant: '999@lid' },
      message: { imageMessage: { ...img, viewOnce: true } } },
    store: { get: () => ({ participant: '999@lid',
      message: { imageMessage: { ...img, viewOnce: true } } }) },
    waMsg: { imageMessage: { ...img, viewOnce: true } },
    vault: db, chat: 'c@g.us', log: m => logs.push(m),
    download: async () => { calls++;
      if (calls < 3) throw new Error('expired ' + calls);
      return Buffer.from('jpeg'); },
    send: async p => sent.push(p) });
  assert.equal(r.ok, true);
  assert.ok(calls >= 3, 'vault+waMsg/store+quoted candidates all tried');
  assert.equal(sent[0].mimetype, 'image/jpeg');
  assert.ok(logs.some(l => /vv pick/.test(l) && /source=vault/.test(l)), logs.join('|'));
  assert.ok(logs.some(l => /vv download fail/.test(l)));
  assert.ok(logs.some(l => /vv download ok/.test(l)));
});

test('vv download hang is bounded, honest error, never silence', async () => {
  const sent = [];
  const r = await revealViewOnce({
    quoted: { key: { id: 'H1', remoteJid: 'c@g.us' },
      message: { imageMessage: { ...img, viewOnce: true } } },
    chat: 'c@g.us', timeoutMs: 50,
    download: () => new Promise(() => {}),
    send: async p => sent.push(p) });
  assert.equal(r.ok, false);
  assert.match(sent[0].text, /Could not reveal/);
});

test('vv action reply gets media send-queue budget, append vault pre-scan', () => {
  assert.equal(sendTimeoutForReply({ action: { type: 'viewonce' } }), 120000);
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  // append backlog: vault scan over ALL messages before low-mem slice
  const scan = src.indexOf('vaultRecord(peace.db, m)');
  const slice = src.indexOf('messages.slice(-30)');
  assert.ok(scan > -1 && slice > -1 && scan < slice, 'append pre-scan before slice');
  assert.match(src, /vv receipt/);
  assert.match(src, /vv action/);
});

import { handleStatusAuto } from '../src/statusauto.js';
test('status view receipt alt-first, failure not marked seen, retry works', async () => {
  const db = { settings: { autostatus: true } };
  const msg = { key: { id: 'S1', remoteJid: 'status@broadcast',
      participant: '999@lid', participantAlt: '234@s.whatsapp.net' },
    message: { imageMessage: { caption: 'birthday' } },
    messageTimestamp: Math.floor(Date.now() / 1000) };
  const receipts = [];
  let fail = true;
  const sock = {
    sendReceipt: async (jid, target) => { receipts.push(target);
      if (fail) throw new Error('lid fanout'); },
    sendMessage: async () => { if (fail) throw new Error('lid fanout'); } };
  const r1 = await handleStatusAuto({ sock, db, msg, type: 'append', log: () => {} });
  assert.equal(r1.viewed, false);
  assert.deepEqual(receipts, ['234@s.whatsapp.net', '999@lid'], 'alt first, lid retry');
  fail = false;
  const r2 = await handleStatusAuto({ sock, db, msg, type: 'notify', log: () => {} });
  assert.equal(r2.viewed, true, 'retry after failure not suppressed by seen');
  assert.ok(r2.reacted);
  const r3 = await handleStatusAuto({ sock, db, msg, type: 'notify', log: () => {} });
  assert.equal(r3.skipped, 'seen');
});
