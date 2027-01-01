// Tap defects: menu me recent/fav buttons, find truncation/run
// safety, mint supply explanation, protection summary, orisha
// pagination, assistant safe-run, delivery counts/IDs/buttons,
// wallet speed (no per-command catalogue scan).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { DeliveryLedger, deliveryView } from '../src/delivery.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER });
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: GROUP, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });
const admin = (p, from, text) => say(p, from, text, { isAdmin: true });
const btnIds = r => (r.buttons || []).map(b => b.id || b);
const btnLabels = r => (r.buttons || []).map(b => b.label || b);

test('menu me: recent + fav are tappable, not just text', async () => {
  const p = mk();
  await say(p, A, '.wallet');
  await say(p, A, '.fav add shop');
  const r = await say(p, A, '.menu me');
  assert.match(r.text, /Recent/);
  assert.ok(btnIds(r).includes('.shop'), `fav button ${btnIds(r)}`);
  assert.ok(btnIds(r).includes('.wallet'), `recent button ${btnIds(r)}`);
  assert.ok((r.buttons || []).length <= 3, 'button cap 3');
});

test('find: no mid-word truncation, run button never bare unsafe', async () => {
  const p = mk();
  const r = await admin(p, A, '.find remove spammer');
  assert.ok(!/\w…/.test(r.text.replace(/…/g, '…')) || / …/.test(r.text) ||
    !r.text.includes('…'), 'truncation at word boundary');
  for (const line of r.text.split('\n'))
    assert.ok(!/— [^—]*\w$/.test(line) || line.length < 200, line);
  assert.ok(!btnIds(r).includes('.kick'),
    `bare kick run button: ${btnIds(r)}`);
  assert.ok(btnIds(r).some(id => id.startsWith('.help') ||
    id.startsWith('.find')), `safe door ${btnIds(r)}`);
  const w = await admin(p, OWNER, '.find show my money'); // fresh user: 3s finder cooldown
  assert.ok(btnIds(w).includes('.wallet'), 'safe wallet runs directly');
});

test('mint supply explains itself in plain words', async () => {
  const p = mk();
  const r = await say(p, A, '.mint supply');
  assert.match(r.text, /genesis|starting/i);
  assert.match(r.text, /circulating.*(wallets|people|hands)/i);
  assert.match(r.text, /liability.*(treasury owes|owed)/i);
  assert.match(r.text, /inflation.*(prices|purchasing)/i);
});

test('protection: short summary + threat doors, not a wall', async () => {
  const p = mk();
  const r = await say(p, A, '.protection');
  assert.ok(r.text.length < 900, `summary ${r.text.length} chars`);
  assert.ok(btnIds(r).some(id => id.startsWith('.protection ')),
    `threat buttons ${btnIds(r)}`);
  const n = await say(p, A, '.protection nuke');
  assert.match(n.text, /nuke/i);
});

test('orisha pantheon paginates with next/prev doors', async () => {
  const p = mk();
  const r1 = await say(p, A, '.orisha');
  assert.ok(btnIds(r1).includes('.orisha page 2'),
    `next door ${btnIds(r1)}`);
  const r2 = await say(p, A, '.orisha page 2');
  assert.notEqual(r2.text, r1.text);
  assert.ok(btnIds(r2).some(id => id.startsWith('.orisha ') &&
    id !== '.orisha page 1'), 'page 2 has orisha doors');
  // tapfix2: every listed orisha tappable (4 + page door, exact).
  assert.ok((r2.buttons || []).length <= 6, 'bounded doors');
});

test('assistant: safe command runs, unsafe needs its guards', async () => {
  const p = mk();
  const ok = await say(p, A, '.assistant show my money');
  // tapfix2: safe match runs immediately, money shown in reply.
  assert.match(ok.text, /Ran \.wallet/);
  assert.match(ok.text, /₦/);
  const bad = await admin(p, A, '.assistant remove spammer');
  assert.ok(!btnIds(bad).includes('.kick') && !btnIds(bad).includes('.ban'),
    `no bare unsafe run ${btnIds(bad)}`);
  assert.match(bad.text, /target|admin|guard|reply/i);
});

test('delivery: cumulative counts, no raw ids, labelled buttons', async () => {
  const led = new DeliveryLedger(5);
  for (let i = 0; i < 12; i++)
    led.record({ id: `MSGID${i}ABCDEFGH`, chat: GROUP, kind: 'text' });
  led.update('MSGID11ABCDEFGH', 'read');
  const s = led.stats();
  assert.equal(s.total, 12, 'cumulative total survives ring eviction');
  const view = deliveryView(led, {});
  assert.ok(!view.includes('MSGID'), 'no raw message ids');
  assert.ok(!view.includes('000001'), 'no chat digits');
  const p = mk();
  const r = await say(p, OWNER, '.delivery', { isAdmin: true });
  for (const b of r.buttons || [])
    assert.ok(b.label && !b.label.startsWith('.'),
      `labelled button ${JSON.stringify(b)}`);
});

test('wallet: fast path, no catalogue scan per command', async () => {
  const p = mk();
  await say(p, A, '.wallet'); // warm
  const t0 = Date.now();
  for (let i = 0; i < 20; i++) await say(p, A, '.wallet');
  const ms = Date.now() - t0;
  assert.ok(ms < 4000, `20 wallets ${ms}ms`);
  const r = await say(p, A, '.wallet');
  assert.ok(r.media || r.nativeCard, 'card still attached');
});
