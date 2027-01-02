// servercap26: last benefit tails read raw transform / element
// boost / tax relief / newbie shield / lawyer rows. Corrupt tails
// (Infinity, far-future, string, expired/missing lawyer) granted
// permanent power x1.5, doubled resistance with the boost door
// shut, halved tax levy, steal immunity and lawyer odds cuts.
// Live law: finite, future, <=31d, no coercion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, jPower } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
import { shielded } from '../src/corepack.js';
import { pursuitOdds } from '../src/geography.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const G = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.9 });
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: G, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });
const usr = (p, id = A) => p.withChatScope(G, true, () => p.db.users[id]);
const CORRUPT = () => [Infinity, Date.now() + 1e15,
  String(Date.now() + 3600e3)];

test('servercap26: corrupt transform/element tails grant nothing, doors reopen', async () => {
  for (const v of CORRUPT()) {
    const u = { jianghu: { transformUntil: v } };
    const base = jPower({ jianghu: { transformUntil: 0 } });
    assert.equal(jPower(u), base, `transform ${String(v)}`);
    assert.ok(!(ensureJ(u).transformUntil > Date.now() + 31 * 864e5));

    const p = mk(); await say(p, A, '.wallet');
    const pu = usr(p); const n = ensureNovel(pu);
    n.gaps = { elementBoostUntil: v };
    const card = await say(p, A, '.resist20');
    assert.doesNotMatch(card.text, /DOUBLED/, `element ${String(v)}: ${card.text}`);
    const boost = await say(p, A, '.resist20 boost');
    assert.match(boost.text, /HALF MANA BURNED/, `boost ${String(v)}: ${boost.text}`);
  }
  // Live tails still hold.
  const live = { jianghu: { transformUntil: Date.now() + 20 * 60e3 } };
  assert.ok(jPower(live) > jPower({ jianghu: { transformUntil: 0 } }));
  const p = mk(); await say(p, A, '.wallet');
  ensureNovel(usr(p)).gaps = { elementBoostUntil: Date.now() + 20 * 60e3 };
  assert.match((await say(p, A, '.resist20')).text, /DOUBLED/);
  assert.match((await say(p, A, '.resist20 boost')).text, /already doubled/);
});

test('servercap26: corrupt tax-relief tail never halves the levy or shows live', async () => {
  for (const v of CORRUPT()) {
    const p = mk(); await say(p, A, '.wallet');
    const u = usr(p);
    ensureJ(u).novel = { taxReliefUntil: v };
    const card = await say(p, A, '.taxappeal');
    assert.doesNotMatch(card.text, /bracket relief live/,
      `tax ${String(v)}: ${card.text}`);
    assert.ok(!(ensureNovel(u).taxReliefUntil > Date.now() + 31 * 864e5));
  }
  const p = mk(); await say(p, A, '.wallet');
  ensureJ(usr(p)).novel = { taxReliefUntil: Date.now() + 3 * 864e5 };
  assert.match((await say(p, A, '.taxappeal')).text, /bracket relief live/);
});

test('servercap26: corrupt shield/lawyer tails grant no immunity or odds cut', () => {
  const now = Date.now();
  for (const v of CORRUPT()) {
    assert.equal(shielded({ wallet: 100, shieldUntil: v,
      attackedFirst: true, created: now - 10 * 864e5 }, now, 20), false,
      `shield ${String(v)}`);
    const odds = pursuitOdds({ u: { lawyer: true, lawyerUntil: v },
      heat: 50, stakes: 0 });
    const bare = pursuitOdds({ u: {}, heat: 50, stakes: 0 });
    assert.equal(odds.intercept, bare.intercept, `lawyer ${String(v)}`);
  }
  // Expired or missing lawyer tail: no retainer, no cut.
  for (const u of [{ lawyer: true }, { lawyer: true, lawyerUntil: now - 1000 }]) {
    assert.equal(pursuitOdds({ u, heat: 50 }).intercept,
      pursuitOdds({ u: {}, heat: 50 }).intercept);
  }
  // Live tails still hold.
  assert.equal(shielded({ wallet: 100, shieldUntil: now + 3600e3,
    attackedFirst: true, created: now - 10 * 864e5 }, now, 20), true);
  assert.ok(pursuitOdds({ u: { lawyer: true, lawyerUntil: now + 864e5 },
    heat: 50 }).intercept
    < pursuitOdds({ u: {}, heat: 50 }).intercept);
});
