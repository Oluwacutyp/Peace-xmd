import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const mk = () => new Peace({ rng: () => 0.5, owner: OWNER });
// Chat realm scope != ARENA: read the record wherever it lives.
const rec = (p, jid) => {
  for (const sc of Object.values(p.db.scopes || {}))
    if (sc.users?.[jid]) return sc.users[jid];
  return p.user(jid);
};
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: 'g@g.us', text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });

test('duel: self and Peace are not opponents, no rep/energy/stake farm', async () => {
  const p = mk(); await say(p, '.wallet');
  const me = () => rec(p, SELF);
  for (let i = 0; i < 3; i++) {
    const r = await say(p, '.duel @self', { mentions: [SELF] });
    assert.match(r.text, /yourself|nothing fought/i);
  }
  const b = await say(p, '.duel @bot', { mentions: [BOT] });
  assert.match(b.text, /Peace itself|nothing fought/i);
  assert.equal(me().jianghu.rep, 0);
  assert.equal(me().jianghu.duels, 0);
  assert.equal(me().jianghu.energy, 100);
  assert.equal(me().wallet, 100000);
  // Door kept: duelling another cultivator still fights.
  const ok = await say(p, '.duel @other', { mentions: [OTHER] });
  assert.match(ok.text, /DUEL/);
  assert.equal(me().jianghu.duels, 1);
});

test('bond/companion: no sworn sibling or companion contract with yourself or Peace', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of [SELF, BOT]) {
    const r = await say(p, '.fame bond @x', { mentions: [t] });
    assert.match(r.text, /yourself|Peace itself|nothing/i, t);
    const c = await say(p, '.companion contract @x', { mentions: [t] });
    assert.match(c.text, /yourself|Peace itself|nothing/i, t);
  }
  assert.deepEqual(rec(p, SELF).novel?.bond ?? {}, {});
  assert.deepEqual(rec(p, SELF).novel?.companions ?? [], []);
  const ok = await say(p, '.fame bond @other', { mentions: [OTHER] });
  assert.match(ok.text, /Bond with .* Lv1/);
});

test('knights/family knight: self/bot refused, rep once, family door alive', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of [SELF, BOT]) {
    assert.match((await say(p, '.knights appoint @x', { mentions: [t] })).text,
      /yourself|Peace itself|nothing/i, t);
    assert.match((await say(p, '.family knight @x', { mentions: [t] })).text,
      /yourself|Peace itself|nothing/i, t);
  }
  assert.equal(rec(p, SELF).jianghu.rep, 0);
  // Family knight door: mention is the target, not an extra token.
  const fk = await say(p, '.family knight @other', { mentions: [OTHER] });
  assert.match(fk.text, /kneels|knight of Bob/i);
  const repAfterFirst = rec(p, OTHER).jianghu.rep;
  assert.ok(repAfterFirst > 0);
  await say(p, '.family knight @other', { mentions: [OTHER] });
  assert.equal(rec(p, OTHER).jianghu.rep, repAfterFirst, 'no repeat rep farm');
  // Knights appoint/dismiss cycle pays rep once.
  await say(p, '.knights appoint @other', { mentions: [OTHER] });
  const repAppointed = rec(p, OTHER).jianghu.rep;
  await say(p, '.knights dismiss @other', { mentions: [OTHER] });
  await say(p, '.knights appoint @other', { mentions: [OTHER] });
  assert.equal(rec(p, OTHER).jianghu.rep, repAppointed, 'no dismiss-cycle rep farm');
});
