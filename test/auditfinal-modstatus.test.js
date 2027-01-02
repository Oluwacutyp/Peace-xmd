import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statusListVerdict, cleanStatusList, handleStatusAuto }
  from '../src/statusauto.js';
import { DeliveryLedger, deliveryView } from '../src/delivery.js';
import { enqueueModReview, reviewModEntry, ensureModQueue }
  from '../src/defence.js';

test('status allow/deny: deny wins, allow-only, LID alt checked', () => {
  const st = { statusAllow: ['2348011111111'], statusDeny: ['2348022222222'] };
  assert.equal(statusListVerdict(st, ['2348011111111@s.whatsapp.net']), 'ok');
  assert.equal(statusListVerdict(st, ['2348022222222@s.whatsapp.net']), 'denied');
  assert.equal(statusListVerdict(st, ['999@lid', '2348022222222@s.whatsapp.net']), 'denied');
  assert.equal(statusListVerdict(st, ['2348033333333@s.whatsapp.net']), 'not-allowed');
  assert.equal(statusListVerdict({}, ['2348033333333@s.whatsapp.net']), 'ok');
  assert.deepEqual(cleanStatusList(['+234 801-111-1111', 'junk', 42]),
    ['2348011111111']);
});

test('handleStatusAuto skips denied poster without touching sock', async () => {
  let called = 0;
  const sock = { sendReceipt: async () => { called++; },
    sendMessage: async () => { called++; } };
  const db = { settings: { autostatus: true,
    statusDeny: ['2348022222222'] }, statusAuto: { seen: [] } };
  const msg = { key: { remoteJid: 'status@broadcast', id: 'x1',
      participant: '123@lid', participantAlt: '2348022222222@s.whatsapp.net' },
    message: { conversation: 'hi' }, messageTimestamp: Date.now() / 1000 };
  const out = await handleStatusAuto({ sock, db, msg });
  assert.equal(out.skipped, 'denied');
  assert.equal(called, 0);
});

test('delivery ledger join keys ride the view with journal state', () => {
  const l = new DeliveryLedger(10);
  l.record({ id: 'm1', chat: 'g@g.us', kind: 'text', cmd: 'wallet',
    worldId: 'group:g@g.us', correlationId: 'k1' });
  const view = deliveryView(l, { chat: 'g@g.us',
    journal: { pending: [], done: [{ key: 'k1' }] } });
  assert.match(view, /\.wallet/);
  assert.match(view, /journal:done/);
});

test('mod review queue: bounded, dismiss hands warn back', () => {
  const g = { warns: { 'a@s.whatsapp.net': 2 } };
  const e = enqueueModReview(g, { from: 'a@s.whatsapp.net',
    rule: 'antilink', action: 'warn+delete', snippet: 'x'.repeat(200),
    warns: 2 });
  assert.equal(e.snippet.length, 80);
  assert.equal(reviewModEntry(g, e.id, 'dismissed').status, 'dismissed');
  assert.equal(g.warns['a@s.whatsapp.net'], 1);
  assert.equal(reviewModEntry(g, e.id, 'approved'), null); // settled
  for (let i = 0; i < 150; i++)
    enqueueModReview(g, { from: 'b', rule: 'antitag', action: 'delete' });
  assert.equal(ensureModQueue(g).length, 100);
});
