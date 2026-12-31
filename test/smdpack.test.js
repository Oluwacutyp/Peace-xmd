import test from 'node:test';
import assert from 'node:assert/strict';
import { publicUrlGuard, createTicket, closeTicket, ticketLabel,
  recordEvent, ledgerSummary, renderCard, richPayload, menuStyleOf } from '../src/smdpack.js';
import { Peace } from '../src/engine.js';

test('SSRF guard: public ok, internal blocked', () => {
  assert.equal(publicUrlGuard('https://example.com/a.jpg').ok, true);
  for (const u of ['http://127.0.0.1/x', 'http://10.0.0.5/', 'http://192.168.1.1/',
    'http://172.16.0.1/', 'http://169.254.169.254/latest/meta-data/',
    'http://localhost:8080/', 'http://[::1]/', 'http://[fd00::1]/',
    'http://2130706433/', 'ftp://example.com/', 'https://user:pass@example.com/'])
    assert.equal(publicUrlGuard(u).ok, false, u);
});

test('tickets: permanent numbers survive trim, human labels, close', () => {
  const db = { supportQueue: [], settings: {} };
  const a = createTicket(db, { from: '1@s.whatsapp.net', intent: 'support_bug', grade: 'P1', text: 'wallet broke', lastCmd: '.wallet' });
  const b = createTicket(db, { from: '2@s.whatsapp.net', intent: 'support_suggestion', grade: 'P3', text: 'add chess' });
  assert.equal(a.id, 1); assert.equal(b.id, 2);
  assert.equal(ticketLabel('support_bug'), 'Bug report');
  db.supportQueue = db.supportQueue.slice(-1); // trim like old code
  const c = createTicket(db, { from: '3@s.whatsapp.net', intent: 'support_bug', grade: 'P2', text: 'again' });
  assert.equal(c.id, 3); // never repeats
  assert.equal(closeTicket(db, 3, 'fixed in abc').status, 'closed');
  assert.equal(closeTicket(db, 99), null);
});

test('ledger/event log idempotent by message id', () => {
  const db = {};
  assert.equal(recordEvent(db, { type: 'work.done', from: '1', amount: 29000, msgId: 'm1' }).recorded, true);
  assert.equal(recordEvent(db, { type: 'work.done', from: '1', amount: 29000, msgId: 'm1' }).recorded, false);
  recordEvent(db, { type: 'car.bought', from: '1', amount: -350000, msgId: 'm2' });
  const s = ledgerSummary(db, '1');
  assert.equal(s.in, 29000); assert.equal(s.out, 350000); assert.equal(s.entries, 2);
});

test('renderer: three layouts + rich payload coloured chunks', () => {
  const card = { title: 'PURCHASE COMPLETE', rows: [['Paid', '₦450,000'], ['Balance', '₦82,300']],
    next: ['.drive', '.garage'] };
  assert.match(renderCard(card, 'result'), /PURCHASE COMPLETE/);
  assert.match(renderCard(card, 'result'), /Next: \.drive \.garage/);
  assert.match(renderCard({ title: 'Need more', rows: [['Short', '₦12,000']] }, 'error'), /⚠️/);
  const rich = richPayload(card);
  const sub = rich.botForwardedMessage.message.richResponseMessage.submessages;
  assert.equal(sub[0].messageType, 2);
  assert.equal(sub[1].messageType, 4);
  assert.equal(sub[1].tableMetadata.rows[0].items[1], '₦450,000');
  assert.equal(sub[2].messageType, 5);
  assert.ok(sub[2].codeMetadata.codeBlocks.some(b => b.highlightType > 0));
});

test('menu style per user over group default', () => {
  assert.equal(menuStyleOf({ menuStyle: 2 }, { menuStyle: 1 }), 2);
  assert.equal(menuStyleOf({}, { menuStyle: 3 }), 3);
  assert.equal(menuStyleOf({}, {}), 3);
  assert.equal(menuStyleOf({ menuStyle: 9 }, {}), 3);
});

test('engine: help <cmd>, buycar number, work cooldown lead, starter, wallet lean', async () => {
  const p = new Peace({ rng: () => 0.5 });
  const h = await p.handle({ from: '1@s.whatsapp.net', name: 'Ada', chat: '1@s.whatsapp.net', text: '.help buy' });
  assert.match(h.text, /\.buy/); assert.doesNotMatch(h.text, /useful first/);
  const u = p.user('1@s.whatsapp.net');
  assert.ok(u.wallet < 350000, `starter ${u.wallet} must not buy Camry outright`);
  u.wallet = 1000000;
  const bc = await p.handle({ from: '1@s.whatsapp.net', name: 'Ada', chat: '1@s.whatsapp.net', text: '.buycar 1' });
  assert.match(bc.text, /Camry/); assert.equal(u.cars.camry, 1);
  await p.handle({ from: '1@s.whatsapp.net', name: 'Ada', chat: '1@s.whatsapp.net', text: '.work' });
  const w2 = await p.handle({ from: '1@s.whatsapp.net', name: 'Ada', chat: '1@s.whatsapp.net', text: '.work' });
  assert.match(w2.text, /⏳ \*WORK\*/); assert.match(w2.text, /Next shift in/); assert.match(w2.text, /Meanwhile/);
  assert.doesNotMatch(w2.text.split('Meanwhile')[1], /\.work\b/);
  const p2 = new Peace({ rng: () => 0.5 });
  const wal = await p2.handle({ from: '9@s.whatsapp.net', name: 'New', chat: '9@s.whatsapp.net', text: '.wallet' });
  assert.doesNotMatch(wal.text, /Bounty heat 0%|Clout 0/);
  assert.match(wal.text, /Pocket Cash/);
});

test('engine: tickets/menustyle/ledger commands exist', async () => {
  const p = new Peace({ rng: () => 0.5, owner: '2348000000000' });
  const s = await p.handle({ from: '1@s.whatsapp.net', name: 'Ada', chat: '1@s.whatsapp.net', text: '.support wallet button broken' });
  assert.match(s.text, /#1/); assert.doesNotMatch(s.text, /support_bug/);
  const t = await p.handle({ from: '2348000000000@s.whatsapp.net', name: 'Owner', chat: '2348000000000@s.whatsapp.net', text: '.tickets' });
  assert.match(t.text, /#1/);
  const m = await p.handle({ from: '1@s.whatsapp.net', name: 'Ada', chat: '1@s.whatsapp.net', text: '.menustyle 1' });
  assert.match(m.text, /Compact/);
  const l = await p.handle({ from: '1@s.whatsapp.net', name: 'Ada', chat: '1@s.whatsapp.net', text: '.moneyledger' });
  assert.match(l.text, /LEDGER|Ledger/);
});
