// servercap24: engine/discovery/nuke live tails read raw
// jailUntil/icuUntil/depositSanctionUntil/watchlist/nukeshield/
// shield/guest/fallout rows. A corrupt tail (Infinity, far-future,
// string-coerced) jailed/ICU/sanctioned forever with Infinity
// displays, charged a real ICU discharge bill for a non-live stay,
// and granted permanent dome/clan/guest blast immunity + endless
// fallout salvage. Live law (servercap22-23 sibling): finite
// number, future, within 31d — no coercion. Live tails unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { bestNext, contextualHelp, homeCard } from '../src/discovery.js';
import { protectionOf } from '../src/nuke.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const G = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER });
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: G, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });
const usr = (p, id = A) => p.withChatScope(G, true, () => p.db.users[id]);
const CORRUPT = () => [Infinity, Date.now() + 1e15,
  String(Date.now() + 3600e3), NaN, -5, {}];

test('servercap24: corrupt jail/icu/sanction tails never lock a door', async () => {
  for (const v of CORRUPT()) {
    const p = mk(); await say(p, A, '.wallet');
    const u = usr(p); u.wallet = 100_000; u.bank = 0;
    u.jailUntil = v; u.jailBail = Infinity;
    const work = await say(p, A, '.work');
    assert.doesNotMatch(work.text, /JAIL|Infinitym/, `jail ${String(v)}`);
    assert.ok(u.wallet > 100_000, 'work paid, not cell-blocked');

    const p2 = mk(); await say(p2, A, '.wallet');
    const u2 = usr(p2); u2.wallet = 10_000_000; u2.bank = 0;
    u2.icuUntil = v;
    const dis = await say(p2, A, '.icu discharge');
    assert.match(dis.text, /Not in ICU/, `icu ${String(v)}`);
    assert.equal(u2.wallet, 10_000_000, 'no discharge bill for non-live stay');

    const p3 = mk(); await say(p3, A, '.wallet');
    const u3 = usr(p3); u3.wallet = 100_000; u3.bank = 0;
    u3.depositSanctionUntil = v;
    const dep = await say(p3, A, '.deposit 1000');
    assert.match(dep.text, /Deposited/, `sanction ${String(v)}`);
    assert.equal(u3.bank, 1000);
  }
  // Live tails still bite, with finite displays.
  const p = mk(); await say(p, A, '.wallet');
  const u = usr(p); u.jailUntil = Date.now() + 3600e3; u.jailBail = Infinity;
  const jailed = await say(p, A, '.work');
  assert.match(jailed.text, /JAIL.*1h 0m left.*Bail is ₦250,000/); // scenedelta11: exact clock, stale ceil-minute pin updated
  const p2 = mk(); await say(p2, A, '.wallet');
  const u2 = usr(p2); u2.wallet = 100_000; u2.bank = 0;
  u2.depositSanctionUntil = Date.now() + 3600e3;
  assert.match((await say(p2, A, '.deposit 1000')).text, /DEPOSIT SANCTION.*1h/);
  assert.equal(u2.bank, 0);
});

test('servercap24: discovery cards never sell a corrupt tail as live', () => {
  for (const v of CORRUPT()) {
    const u = { name: 'A', wallet: 1e6, bank: 0, level: 1,
      jailUntil: v, icuUntil: v, injury: Infinity, heat: 0 };
    assert.doesNotMatch(bestNext({}, u, A).label, /Court|ICU/);
    const help = contextualHelp({ gangs: {} }, u, A, G);
    assert.doesNotMatch(help.text, /Jailed|Injured \/ ICU|Infinity/);
    const home = homeCard({ gangs: {} }, u, A, G + String(v) + Math.random());
    assert.doesNotMatch(home.text, /jailed|in ICU|injured \(Infinity\)/);
  }
  const live = { name: 'A', wallet: 1e6, bank: 0, level: 1,
    jailUntil: Date.now() + 3600e3, heat: 0 };
  assert.match(bestNext({}, live, A).label, /Court/);
});

test('servercap24: corrupt shield/fallout tails grant no immunity or salvage', async () => {
  for (const v of CORRUPT()) {
    assert.equal(protectionOf({ gangs: {} }, A,
      { nukeshieldUntil: v }, null).kind, 'exposed', `dome ${String(v)}`);
    assert.equal(protectionOf({ gangs: { g: { members: [],
      bunker: { guests: [{ jid: A, until: v }] } } } }, A, {}, null).kind,
      'exposed', `guest ${String(v)}`);
    assert.equal(protectionOf({ gangs: { g: { members: [A],
      shieldUntil: v } } }, A, {}, null).kind, 'exposed', `clan ${String(v)}`);
  }
  const now = Date.now();
  assert.equal(protectionOf({ gangs: {} }, A,
    { nukeshieldUntil: now + 864e5 }, null).kind, 'dome');
  // Buying a dome over a corrupt tail starts from now, finite.
  const p = mk(); await say(p, A, '.wallet');
  const u = usr(p); u.wallet = 200_000_000; u.bank = 0;
  u.nukeshieldUntil = Infinity;
  const buy = await say(p, A, '.nukeshield buy');
  assert.match(buy.text, /Dome raised/);
  assert.ok(Number.isFinite(u.nukeshieldUntil)
    && u.nukeshieldUntil <= Date.now() + 8 * 864e5);
  assert.doesNotMatch((await say(p, A, '.nukeshield status')).text, /Infinity/);
  // Fallout: corrupt until/pool pays nothing.
  for (const last of [
    { state: 'detonated', falloutPool: 100_000, falloutUntil: Infinity },
    { state: 'detonated', falloutPool: Infinity,
      falloutUntil: now + 3600e3 },
    { state: 'detonated', falloutPool: '100000',
      falloutUntil: now + 3600e3 }]) {
    const p2 = mk(); await say(p2, A, '.wallet');
    const u2 = usr(p2); u2.wallet = 0; u2.bank = 0;
    p2.withChatScope(G, true, () => { (p2.db.nukes ??= {})[G] = last; });
    const sal = await say(p2, A, '.nuke salvage');
    assert.doesNotMatch(sal.text, /Fallout salvage:/);
    assert.equal(u2.wallet, 0);
  }
});
