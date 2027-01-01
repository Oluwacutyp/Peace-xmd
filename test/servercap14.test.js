// Servercap14: corrupt persisted storefront/support/intent/event
// state must never crash a door or NaN-poison a wallet; scans and
// logs stay bounded. Valid legacy rows are kept, never dropped.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { createTicket, findTicket, closeTicket, recordEvent }
  from '../src/smdpack.js';
import { logIntent, classifyIntent } from '../src/aiintent.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const B = '2348000000003@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.5 });
const say = (p, from, text) => p.handle(
  { from, chat: GROUP, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [] });

test('servercap14: corrupt storefront never crashes or NaN-charges', async () => {
  const p = mk();
  const b = p.withChatScope(GROUP, true, () => p.user(B));
  b.wallet = 100000; b.created = Date.now() - 60 * 864e5;
  p.db.storefronts = {
    junk1: null, junk2: 'nope',
    junk3: { items: 'junk', orders: 'junk' },
    sellerx: { items: [
      null, 42,
      { id: 'SF-NAN001', name: 'Nan', price: NaN, stock: 5 },
      { id: 'SF-NEG001', name: 'Neg', price: -500, stock: 5 },
      { id: 'SF-INF001', name: 'Inf', price: Infinity, stock: 5 },
      { id: 'SF-OK0001', name: 'Zed', price: 1000, stock: 3 },
    ], orders: [null, { receipt: 'RC-OLD1', name: 'Zed', qty: 1,
      total: 1000, buyer: B, seller: 'sellerx', messages: 'junk' }] },
  };
  const list = await say(p, B, '.storefront');
  assert.match(list.text, /STOREFRONT/);
  assert.match(list.text, /SF-OK0001/);
  assert.doesNotMatch(list.text, /SF-NAN001|SF-NEG001|SF-INF001/);
  for (const id of ['SF-NAN001', 'SF-NEG001', 'SF-INF001']) {
    const r = await say(p, B, `.storefront order ${id} 1`);
    assert.match(r.text, /No such real item|Nothing charged|nothing was charged/i, id);
    assert.equal(b.wallet, 100000, `${id} charged`);
  }
  const ok = await say(p, B, '.storefront order SF-OK0001 2');
  assert.match(ok.text, /Order receipt/);
  assert.equal(b.wallet, 98000);
  assert.ok(Number.isFinite(b.wallet));
  const receipt = ok.text.match(/RC-[A-Z0-9]+/)?.[0];
  assert.ok(receipt, ok.text);
  const orders = await say(p, B, '.storefront orders');
  assert.ok(orders.text.includes(receipt),
    `${receipt} in ${orders.text} :: ${JSON.stringify(p.db.storefronts)}`);
  const msg = await say(p, B, '.storefront message RC-OLD1 hello there');
  assert.match(msg.text, /message kept|Usage/i);
});

test('servercap14: corrupt support/intent/event logs bounded, no crash', () => {
  const db = { supportQueue: 'junk', ticketSeq: 'junk',
    intentLog: 'junk', eventLog: 'junk' };
  const t1 = createTicket(db, { from: A, intent: 'support_bug',
    grade: 'P2', text: 'broken thing' });
  assert.ok(Number.isFinite(t1.id) && t1.id >= 1, `id=${t1.id}`);
  db.supportQueue.push(null, 42, { id: 'x', status: 'open' },
    { id: NaN, status: 'open' });
  const t2 = createTicket(db, { from: A, intent: 'support',
    grade: 'P3', text: 'again' });
  assert.ok(t2.id > t1.id, `${t2.id} > ${t1.id}`);
  assert.equal(findTicket(db, t1.id)?.id, t1.id);
  assert.equal(closeTicket(db, t1.id, 'done')?.status, 'closed');
  // Huge corrupt queue: id scan must not spread-crash.
  db.supportQueue = Array.from({ length: 200000 },
    (_, i) => ({ id: i + 1, status: 'closed' }));
  const t3 = createTicket(db, { from: A, intent: 'support',
    grade: 'P3', text: 'flood' });
  assert.ok(t3.id > 200000, `id=${t3.id}`);
  assert.ok(db.supportQueue.length <= 500,
    `queue=${db.supportQueue.length}`);

  logIntent(db, A, 'give me money', classifyIntent('give me money'));
  assert.ok(Array.isArray(db.intentLog) && db.intentLog.length >= 1);
  db.intentLog = Array.from({ length: 5000 }, () => null);
  logIntent(db, A, 'hi', classifyIntent('hi'));
  assert.ok(db.intentLog.length <= 200, `intent=${db.intentLog.length}`);

  const e1 = recordEvent(db, { type: 'x', from: A, amount: NaN,
    msgId: 'm1' });
  assert.equal(e1.recorded, true);
  assert.ok(Number.isFinite(e1.entry.amount));
  db.eventLog.push(null, 42);
  const dup = recordEvent(db, { type: 'x', from: A, amount: 5,
    msgId: 'm1' });
  assert.equal(dup.duplicate, true);
  db.eventLog = Array.from({ length: 5000 }, () => null);
  recordEvent(db, { type: 'y', from: A, amount: 5 });
  assert.ok(db.eventLog.length <= 1000, `event=${db.eventLog.length}`);
});

test('servercap14: storefront seller scan bounded, valid kept', async () => {
  const p = mk();
  p.withChatScope(GROUP, true, () => p.user(B));
  const fronts = {};
  for (let i = 0; i < 3000; i++)
    fronts[`junk${i}`] = { items: 'junk', orders: [] };
  fronts.sellerx = { items: [{ id: 'SF-OK0002', name: 'Kept',
    price: 2000, stock: 2 }], orders: [] };
  p.db.storefronts = fronts;
  const list = await say(p, B, '.storefront');
  assert.match(list.text, /STOREFRONT/);
  assert.ok(list.text.length < 4000, `list=${list.text.length}`);
  // Corrupt seller rows pruned on touch; valid listing survives.
  assert.ok(Object.keys(p.db.storefronts).length < 100,
    `sellers=${Object.keys(p.db.storefronts).length}`);
  assert.ok(p.db.storefronts.sellerx.items
    .some(i => i.id === 'SF-OK0002'));
});
