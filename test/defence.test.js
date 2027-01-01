import test from 'node:test';
import assert from 'node:assert/strict';
import { defenceName, trackDefence, adminEventDecision, defenceReply }
  from '../src/defence.js';
import { Peace } from '../src/engine.js';

test('defence name-not-JID', () => {
  assert.equal(defenceName('Ada Lovelace'), 'Ada Lovelace');
  assert.equal(defenceName('2348111111111'), 'member');
  assert.equal(defenceName('2348@s.whatsapp.net'), 'member');
  assert.equal(defenceName('A\u202eda\nB'), 'Ada B');
  assert.equal(defenceName(''), 'member');
  const r = defenceReply('flood', { name: 'Ada', warns: 1, limit: 3 });
  assert.match(r.text, /Ada/); assert.doesNotMatch(r.text, /2348|@/);
  assert.ok(r.buttons.some(b => b.id === '.stickerpack'));
});

test('flood kicks at limit, commands counted, raid detected', async () => {
  const p = new Peace({ owner: '2348000000000@s.whatsapp.net' });
  const G = '120@g.us', U = '2348111111111@s.whatsapp.net';
  p.db.groups[G] = { antispam: true, warnLimit: 2 };
  let outs = [];
  for (let r = 0; r < 2; r++)
    for (let i = 0; i < 6; i++)
      outs.push(await p.handle({ from: U, name: 'Ada Lovelace',
        chat: G, text: '.ping', isGroup: true }));
  const replies = outs.filter(o => o && /flood|removed/.test(o.text));
  assert.equal(replies.length, 2);
  assert.match(replies[0].text, /Ada Lovelace.*warning 1\/2/);
  assert.match(replies[1].text, /removed/);
  assert.ok(JSON.stringify(replies[1]).includes('"remove"'));
  assert.doesNotMatch(replies[0].text, /2348111111111/);
  // coordinated raid: 8 accounts x3, each under per-user limit
  p.db.groups[G] = { antispam: true, warnLimit: 3 };
  let raid = [];
  for (let u = 0; u < 8; u++)
    for (let i = 0; i < 3; i++)
      raid.push(await p.handle({
        from: `23482222222${u}${u}@s.whatsapp.net`, name: 'R' + u,
        chat: G, text: 'spam', isGroup: true }));
  assert.ok(raid.filter(Boolean)
    .some(o => /Raid pattern detected/.test(o.text)));
});

test('admin event: unknown author alerted, unauthorised reverted', () => {
  assert.deepEqual(adminEventDecision({ action: 'promote', author: '',
    antipromote: true }),
    { revert: false, alert: true, reason: 'author_unknown' });
  assert.equal(adminEventDecision({ action: 'promote',
    author: 'x@s.whatsapp.net', trusted: [], antipromote: true }).revert, true);
  assert.equal(adminEventDecision({ action: 'promote',
    author: 'o@s.whatsapp.net', trusted: ['o@s.whatsapp.net'],
    antipromote: true }).alert, false);
  const g = {}; let hit;
  for (let i = 0; i < 6; i++) hit = trackDefence(g, 'u@s.whatsapp.net', 1000 + i);
  assert.equal(hit.kind, 'flood');
});
