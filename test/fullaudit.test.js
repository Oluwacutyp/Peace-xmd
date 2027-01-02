import test from 'node:test';
import assert from 'node:assert';
import { handleStatusAuto, enqueueStatusAuto } from '../src/statusauto.js';
import { ledgerSummary, recordEvent } from '../src/smdpack.js';
import { Peace } from '../src/engine.js';

const OWNER = '2348065574087@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const say = (p, text, over = {}) => p.handle({ from: OWNER, chat: GROUP,
  text, isGroup: true, isOwner: true, isAdmin: true, botAdmin: true, ...over });

test('ledger partitioned by world', () => {
  const db = { eventLog: [], _worldId: 'group:a' };
  recordEvent(db, { type: 'work', from: 'u1', amount: 100 });
  db._worldId = 'group:b';
  recordEvent(db, { type: 'work', from: 'u1', amount: 999 });
  assert.equal(ledgerSummary(db, 'u1', 'group:a').in, 100);
  assert.equal(ledgerSummary(db, 'u1', 'group:b').in, 999);
  assert.equal(db.eventLog[0].actorId, 'u1');
});

test('status participantAlt-only works, queue drains', async () => {
  const db = { settings: { autostatus: true } };
  const sock = { sendReceipt: async () => {},
    sendMessage: async () => ({}) };
  const msg = { key: { remoteJid: 'status@broadcast', id: 'S1',
      fromMe: false, participantAlt: '234801@s.whatsapp.net' },
    messageTimestamp: Math.floor(Date.now() / 1000),
    message: { conversation: 'hi' } };
  const out = await handleStatusAuto({ sock, db, msg });
  assert.equal(out.viewed, true);
  const done = await new Promise(res =>
    enqueueStatusAuto({ sock, db, msg: { ...msg,
      key: { ...msg.key, id: 'S2' } } }, res));
  assert.equal(done.viewed, true);
});

test('favor revoke reverses dual+insight, innate blessing survives', async () => {
  const p = new Peace();
  await say(p, '.daily');
  const target = '2348011111111@s.whatsapp.net';
  await p.handle({ from: target, chat: GROUP, text: '.cultivator',
    isGroup: true });
  const u = p.db.scopes['group:' + GROUP].users[target];
  u.jianghu.constitution.blessed = true;
  u.jianghu.constitution.blessedSource = 'innate';
  await say(p, `.favor @${target.split('@')[0]} dual`,
    { mentions: [target] });
  await say(p, `.favor @${target.split('@')[0]} insight`,
    { mentions: [target] });
  assert.equal(u.jianghu.constitution.cultType, 'dual');
  const before = u.jianghu.constitution.insight;
  const r = await say(p, `.favor @${target.split('@')[0]} revoke`,
    { mentions: [target] });
  assert.match(r.text, /reversed/);
  assert.notEqual(u.jianghu.constitution.cultType, 'dual');
  assert.equal(u.jianghu.constitution.insight, Math.max(0, before - 5));
  assert.equal(u.jianghu.constitution.blessed, true);
});

test('merge combines + revert restores both; charsave cap; link-cap blocked', async () => {
  const p = new Peace();
  await say(p, '.daily');
  p.db.importPolicy = { [GROUP]: { mode: 'cap', transfer: 'copy',
    cap: 100000, cooldownDays: 0 } };
  const here = p.db.scopes['group:' + GROUP].users[OWNER];
  here.wallet = 1000; here.bank = 0;
  p.db.scopes.arena = { users: { [OWNER]: { wallet: 5000, bank: 0,
    level: 3, items: { sword: 2 } } } };
  const r = await say(p, '.bring 1 merge confirm');
  assert.match(r.text, /Merged|merged/);
  assert.equal(p.db.scopes.arena.users[OWNER], undefined);
  assert.ok(here.wallet >= 6000 || p.db.scopes['group:' + GROUP]
    .users[OWNER].wallet >= 6000);
  const rv = await say(p, '.importaccount revert');
  assert.match(rv.text, /reverted/);
  assert.equal(p.db.scopes.arena.users[OWNER].wallet, 5000);
  // charsave cap: export rich arena char, import into capped group
  const exp = await p.handle({ from: OWNER, chat: OWNER,
    text: '.charsave export', isGroup: false, isOwner: true });
  const code = exp.text.match(/PEACE1\.\S+/)?.[0];
  assert.ok(code, exp.text);
  p.db.scopes.arena.users[OWNER].wallet = 100000000;
  const exp2 = await p.handle({ from: OWNER, chat: OWNER,
    text: '.charsave export', isGroup: false, isOwner: true });
  const code2 = exp2.text.match(/PEACE1\.\S+/)?.[0];
  const imp = await say(p, `.charsave import ${code2}`);
  const after = p.db.scopes['group:' + GROUP].users[OWNER];
  assert.ok(after.wallet <= 100000, `wallet ${after.wallet} ${imp.text}`);
});
