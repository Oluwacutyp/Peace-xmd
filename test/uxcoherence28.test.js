import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const mk = () => new Peace({ rng: () => 0.5, owner: OWNER });
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: 'g@g.us', text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });

test('kick/warn/ban: sender cannot target themselves, others still work', async () => {
  const p = mk(); await say(p, '.wallet');
  // Mention, typed own number, and quoted-self all name the sender.
  for (const [text, extra] of [
    ['.kick @self', { mentions: [SELF] }],
    ['.kick 2348111111111', {}],
    ['.kick', { quotedFrom: SELF }],
  ]) {
    const r = await say(p, text, extra);
    assert.match(r.text, /cannot be kicked|yourself/, text);
    assert.equal(r.action ?? null, null, text);
  }
  // Three self-warns must not accumulate into a self-kick.
  for (let i = 0; i < 3; i++) {
    const r = await say(p, '.warn @self spam', { mentions: [SELF] });
    assert.match(r.text, /cannot be warned|yourself/);
    assert.equal(r.action ?? null, null);
  }
  assert.ok(!p.db.groups['g@g.us']?.warns?.[SELF]);
  const b = await say(p, '.ban @self raid', { mentions: [SELF] });
  assert.match(b.text, /cannot be banned|yourself/);
  assert.equal(b.action ?? null, null);
  assert.ok(!(p.db.groups['g@g.us']?.banned || []).includes(SELF));
  // Mixed targets: self skipped by name, other still acted on.
  const mix = await say(p, '.kick @self @other', { mentions: [SELF, OTHER] });
  assert.deepEqual(mix.action?.targets, [OTHER]);
  assert.match(mix.text, /skipped/);
  // Doors kept: kick/warn/ban someone else; demote me stays a door.
  assert.deepEqual((await say(p, '.kick @other', { mentions: [OTHER] })).action?.targets, [OTHER]);
  assert.match((await say(p, '.warn @other spam', { mentions: [OTHER] })).text, /warning 1\/3/);
  assert.deepEqual((await say(p, '.demote me')).action?.targets, [SELF]);
});

test('block: owner, bot and sender are never block targets', async () => {
  const p = mk(); p.db.sudo = [SELF]; await say(p, '.wallet');
  for (const t of [OWNER, BOT, SELF]) {
    const r = await say(p, '.block @x', { mentions: [t] });
    assert.match(r.text, /cannot be blocked|yourself/, t);
    assert.equal(r.action ?? null, null, t);
  }
  const ok = await say(p, '.block @other', { mentions: [OTHER] });
  assert.equal(ok.action?.target, OTHER);
  assert.equal((await say(p, '.unblock @other', { mentions: [OTHER] })).action?.op, 'unblock');
});

test('countdown: impossible/past/absurd dates named, nothing saved', async () => {
  const p = mk(); await say(p, '.wallet');
  const saved = () => p.db.invent?.countdowns?.['g@g.us']?.length || 0;
  for (const c of ['.countdown 2027-02-31 Roll', '.countdown 2027-02-29 Leap',
                   '.countdown 2027-04-31 Apr', '.countdown 2027-01-01 24:00 Time',
                   '.countdown 2020-01-01 Past', '.countdown 9999-12-31 Far']) {
    const r = await say(p, c);
    assert.match(r.text, /does not exist|already|too far|nothing saved/i, c);
    assert.equal(saved(), 0, c);
  }
  const leap = await say(p, '.countdown 2028-02-29 Leap');
  assert.match(leap.text, /29\/02\/2028/);
  assert.equal(saved(), 1);
  const soon = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  assert.match((await say(p, `.countdown ${soon} Tomorrow\u202Eevil`)).text, /Tomorrow/);
  assert.doesNotMatch(JSON.stringify(p.db.invent.countdowns), /\u202E/);
});
