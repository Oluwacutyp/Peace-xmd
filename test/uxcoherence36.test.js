import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const STRANGER = '2348444444444@s.whatsapp.net';
const GROUP = 'g@g.us';
const mk = () => new Peace({ rng: () => 0.1, owner: OWNER });
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: GROUP, text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });
const rich = (p, id) => {
  const u = p.withChatScope(GROUP, true, () => p.user(id));
  u.wallet = 5000000; u.bank = 0; u.heat = 10;
  u.created = Date.now() - 60 * 864e5;
  return u;
};
const recOf = (p, id) =>
  Object.values(p.db.scopes || {}).map(s => s.users?.[id]).find(Boolean);
const jail = u => {
  u.case = { charge: 'X', force: 'Police', node: 'yaba', bail: 200000,
    evidence: 50, openedAt: Date.now(), courtAt: Date.now() + 3600e3 };
  u.jailUntil = Date.now() + 3600e3; u.jailBail = 250000;
};

test('court rescue door is reachable, bounded, and pays once', async () => {
  const p = mk(); const a = rich(p, SELF); const b = rich(p, OTHER); jail(b);
  const junk = await say(p, '.court rescue @o banana', { mentions: [OTHER] });
  assert.match(junk.text, /Unknown|Extra/i);
  assert.equal(a.wallet, 5000000, 'trailing junk pays nothing');
  assert.ok(b.case, 'trailing junk frees nobody');
  const noTarget = await say(p, '.court rescue');
  assert.match(noTarget.text, /rescue @|Usage/i);
  assert.equal(a.wallet, 5000000, 'rescue with nobody named pays nothing');
  const out = await say(p, '.court rescue @o', { mentions: [OTHER] });
  assert.match(out.text, /COURT RESCUE/i);
  assert.equal(a.wallet, 4700000, 'crew paid exactly once');
  assert.equal(b.case, undefined, 'rescued case cleared');
  assert.equal(b.jailUntil, undefined, 'rescued jail cleared');
  const again = await say(p, '.court rescue @o', { mentions: [OTHER] });
  assert.match(again.text, /no case|no open|nothing/i);
  assert.equal(a.wallet, 4700000, 'no second crew fee for a free person');
});

test('court bail/rescue @bot or @stranger never seeds an account', async () => {
  const p = mk(); const a = rich(p, SELF);
  for (const [text, mentions] of [
    ['.court bail @b', [BOT]], ['.court rescue @b', [BOT]],
    ['.court bail @s', [STRANGER]], ['.court rescue @s', [STRANGER]]]) {
    const out = await say(p, text, { mentions });
    assert.match(out.text, /Peace|no case|no open|nothing|never/i, text);
    assert.equal(a.wallet, 5000000, `${text} pays nothing`);
  }
  assert.equal(recOf(p, BOT), undefined, 'Peace never seeded by a court door');
  assert.equal(recOf(p, STRANGER), undefined,
    'a stranger who never played is never seeded by a court door');
  // Legacy seeded Peace row with a case: still never bailed/rescued.
  const q = mk(); const qa = rich(q, SELF); const bot = rich(q, BOT); jail(bot);
  for (const text of ['.court bail @b', '.court rescue @b']) {
    const out = await say(q, text, { mentions: [BOT] });
    assert.match(out.text, /Peace/i, text);
    assert.equal(qa.wallet, 5000000, `${text} pays nothing for Peace`);
    assert.ok(bot.case, 'legacy Peace case is not settled by a person');
  }
});

test('ally doors are for other people; own bail door kept', async () => {
  const p = mk(); const a = rich(p, SELF); jail(a);
  for (const text of ['.court rescue @me', '.court bail @me']) {
    const out = await say(p, text, { mentions: [SELF] });
    assert.match(out.text, /yourself|own|ally|nothing/i, text);
    assert.equal(a.wallet, 5000000, `${text} pays nothing`);
    assert.ok(a.case, `${text} does not settle own case`);
  }
  const own = await say(p, '.court bail');
  assert.match(own.text, /BAILED OUT/i);
  assert.equal(a.wallet, 4750000, 'own bond is the jail bond, paid once');
  assert.equal(a.case, undefined);
  // Ally bail for a person still works.
  const b = rich(p, OTHER); jail(b);
  const ally = await say(p, '.court bail @o', { mentions: [OTHER] });
  assert.match(ally.text, /ALLY BAIL/i);
  assert.equal(a.wallet, 4500000, 'ally bond paid once');
  assert.equal(b.case, undefined);
  assert.equal(recOf(p, OTHER), b);
});
