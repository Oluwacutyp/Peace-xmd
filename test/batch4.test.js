// Batch 4 (items 31-40 living world): clan-war sim, living geography,
// career labour, property, vehicles, cultivation depth, persistent
// story, async arena, tournaments, world-pulse consequences.
// Failing-first: red before the batch landed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { ledgerAudit } from '../src/groupfocus.js';
import { portableSnapshot } from '../src/realms.js';
import { pulseTick, pulseConsequences } from '../src/pulse.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const B = '2348000000003@s.whatsapp.net';
const C = '2348000000004@s.whatsapp.net';
const D = '2348000000005@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const mk = (rng = () => 0.5) => new Peace({ owner: OWNER, rng });
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: GROUP, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });
const usr = (p, id) => p.withChatScope(GROUP, true, () => p.db.users[id]);
const rich = (p, id, amt = 50_000_000) => {
  const u = usr(p, id) || p.withChatScope(GROUP, true, () => p.user(id));
  u.wallet = amt; u.created = Date.now() - 60 * 864e5; return u;
};
const btns = r => assert.ok((r.buttons || []).length <= 3,
  `buttons <=3 got ${(r.buttons || []).length}: ${r.text?.slice(0, 80)}`);

// ── 31 Clan-war sim ────────────────────────────────────────────────
test('clanwar: intel/ambush/surrender/prisoners/reparations, no loot printer', async () => {
  const p = mk(() => 0.9); rich(p, A); rich(p, B);
  await say(p, A, '.gang create Alpha Crew');
  await say(p, B, '.gang create Beta Crew');
  const gangs = p.withChatScope(GROUP, true, () => p.db.gangs);
  gangs['alpha-crew'].treasury = 10_000_000;
  gangs['beta-crew'].treasury = 10_000_000;
  usr(p, A).units = { militant: 20 }; usr(p, B).units = { militant: 2 };
  const intel = await say(p, A, '.gangwar intel beta-crew'); btns(intel);
  assert.match(intel.text, /intel|troops|distance|regroup/i);
  const total0 = gangs['alpha-crew'].treasury + gangs['beta-crew'].treasury;
  const amb = await say(p, A, '.gangwar ambush beta-crew'); btns(amb);
  assert.match(amb.text, /ambush|prisoner|territory|heat/i);
  const total1 = gangs['alpha-crew'].treasury + gangs['beta-crew'].treasury;
  assert.ok(total1 <= total0, `war never mints: ${total0} -> ${total1}`);
  // repeat ambush in calm/regroup window cannot farm
  const again = await say(p, A, '.gangwar ambush beta-crew');
  assert.match(again.text, /calm|regroup|cooldown|window/i);
  assert.equal(gangs['alpha-crew'].treasury + gangs['beta-crew'].treasury,
    total1, 'no second loot');
  // surrender: pays reparations once, second surrender no-op honest
  const sur = await say(p, B, '.gangwar surrender alpha-crew'); btns(sur);
  assert.match(sur.text, /surrender|reparation|prisoner|peace/i);
  const total2 = gangs['alpha-crew'].treasury + gangs['beta-crew'].treasury;
  assert.ok(total2 <= total1, 'reparations transfer, never mint');
  const sur2 = await say(p, B, '.gangwar surrender alpha-crew');
  assert.match(sur2.text, /already|no war|peace|nothing/i);
  assert.equal(gangs['alpha-crew'].treasury + gangs['beta-crew'].treasury,
    total2, 'surrender exploit pays once');
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 32 Living geography ────────────────────────────────────────────
test('geography: smuggle/checkpoint/convoy/informant/closure, sanction travels', async () => {
  const p = mk(() => 0.99); const u = rich(p, A); u.heat = 60;
  u.depositSanctionUntil = Date.now() + 3600e3;
  const sm = await say(p, A, '.whereami smuggle ibadan'); btns(sm);
  assert.match(sm.text, /smuggl|checkpoint|seiz|heat|convoy/i);
  const inf = await say(p, A, '.whereami informant'); btns(inf);
  assert.match(inf.text, /informant|checkpoint|closure|road/i);
  const convoy = await say(p, A, '.whereami convoy ibadan');
  assert.match(convoy.text, /convoy|troops|escort/i);
  // fleeing does not shed a deposit sanction (consequence, not lock)
  await say(p, A, '.flee ibadan');
  assert.ok(usr(p, A).depositSanctionUntil > Date.now(),
    'sanction survives flee/teleport');
  const bogus = await say(p, A, '.whereami teleportnowhere');
  assert.match(bogus.text, /unknown|map|node|nothing/i);
});

// ── 33 Career labour ───────────────────────────────────────────────
test('career: demand/fatigue/strike/rival, shift farming capped by fatigue', async () => {
  const p = mk(); rich(p, A);
  await say(p, A, '.apply okada');
  const dem = await say(p, A, '.career demand'); btns(dem);
  assert.match(dem.text, /demand|city|wage|season/i);
  const s1 = await say(p, A, '.clockin'); btns(s1);
  assert.match(s1.text, /fatigue|demand|shift/i);
  const c = usr(p, A).career;
  assert.ok((c.fatigue || 0) > 0, 'shift adds fatigue');
  const strike = await say(p, A, '.career strike'); btns(strike);
  assert.match(strike.text, /strike|demand|wage|union/i);
  const rival = await say(p, A, '.career rival'); btns(rival);
  assert.match(rival.text, /rival|promotion|skill/i);
  // alt farming: fresh alt shift pays no more than demand band allows
  rich(p, B); await say(p, B, '.apply okada');
  await say(p, B, '.clockin');
  assert.ok(usr(p, B).career.pendingPay <= 38000 * 2,
    'alt shift bounded by band x demand');
});

// ── 34 Property ────────────────────────────────────────────────────
test('property: zoning/tenants/rent once/eviction guard/renovation/dispute/lien', async () => {
  const p = mk(); const u = rich(p, A); u.land = { yaba: 1 };
  const view = await say(p, A, '.property'); btns(view);
  assert.match(view.text, /zoning|tenant|neighbourhood|rent/i);
  const zone = await say(p, A, '.property zone yaba commercial'); btns(zone);
  assert.match(zone.text, /commercial|zoning/i);
  const ten = await say(p, A, '.property tenants yaba'); btns(ten);
  assert.match(ten.text, /tenant/i);
  const w0 = u.wallet;
  const rent = await say(p, A, '.property rent yaba'); btns(rent);
  assert.match(rent.text, /rent|tenant|tax|lien/i);
  const gained = u.wallet - w0;
  const rent2 = await say(p, A, '.property rent yaba');
  assert.match(rent2.text, /already|collected|due|nothing/i);
  assert.equal(u.wallet - w0, gained, 'rent never duplicates');
  const ev = await say(p, A, '.property evict yaba'); btns(ev);
  assert.match(ev.text, /evict|notice|tenant|court/i);
  const ren = await say(p, A, '.property renovate yaba'); btns(ren);
  assert.match(ren.text, /renovat|value|neighbourhood/i);
  const dis = await say(p, A, '.property dispute yaba'); btns(dis);
  assert.match(dis.text, /dispute|boundary|survey|court/i);
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 35 Vehicles ────────────────────────────────────────────────────
test('vehicle: race escrow settles once, fuel/repair/insurance/chase/business', async () => {
  const p = mk(() => 0.9); const a = rich(p, A); const b = rich(p, B);
  a.cars = { benz: 1 }; b.cars = { camry: 1 };
  const view = await say(p, A, '.vehicle'); btns(view);
  assert.match(view.text, /fuel|condition|insurance/i);
  const fuel = await say(p, A, '.vehicle fuel'); btns(fuel);
  assert.match(fuel.text, /fuel/i);
  const total0 = a.wallet + b.wallet;
  const chal = await say(p, A, '.vehicle race @x 100000', { mentions: [B] });
  btns(chal); assert.match(chal.text, /escrow|race|challenge/i);
  assert.equal(a.wallet + b.wallet, total0 - 100000, 'wager escrowed');
  const acc = await say(p, B, '.vehicle accept'); btns(acc);
  assert.match(acc.text, /race|wins|escrow|fuel|condition/i);
  const total1 = a.wallet + b.wallet;
  assert.ok(total1 <= total0 && total1 >= total0 - 20000,
    `escrow settles, only fee burns: ${total0}->${total1}`);
  const acc2 = await say(p, B, '.vehicle accept');
  assert.match(acc2.text, /no race|already|nothing|expired/i);
  assert.equal(a.wallet + b.wallet, total1, 'double-settle impossible');
  const ins = await say(p, A, '.vehicle insurance'); btns(ins);
  assert.match(ins.text, /insurance|cover/i);
  const biz = await say(p, A, '.vehicle business'); btns(biz);
  assert.match(biz.text, /business|convoy|hire|earn/i);
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 36 Cultivation depth ───────────────────────────────────────────
test('cultivation: sect politics/disciples/alchemy craft/karma/laws, import cap', async () => {
  const p = mk(); const u = rich(p, A);
  await say(p, A, '.sect join azure');
  const pol = await say(p, A, '.sect politics'); btns(pol);
  assert.match(pol.text, /politics|elder|faction|contribution/i);
  const dis = await say(p, A, '.sect disciples'); btns(dis);
  assert.match(dis.text, /disciple/i);
  u.jianghu.mats = { ore: 10, herbs: 10 };
  const craft = await say(p, A, '.alchemy craft'); btns(craft);
  assert.match(craft.text, /craft|pill|elixir|karma|injury/i);
  const laws = await say(p, A, '.cultivator laws'); btns(laws);
  assert.match(laws.text, /realm law|karma|tribulation|bottleneck/i);
  // import cannot bypass bottleneck: qi/banked capped at need
  const snap = portableSnapshot({ wallet: 1, land: { yaba: 1 }, units: {},
    jianghu: { realm: 0, stage: 1, qi: 999999, bankedQi: 999999 } });
  assert.ok(snap.jianghu.qi <= 100, `qi capped ${snap.jianghu.qi}`);
  assert.ok(snap.jianghu.bankedQi <= 100, 'banked capped, tempering kept bounded');
  assert.deepEqual(snap.land, {});
});

// ── 37 Persistent story ────────────────────────────────────────────
test('story: NPC memory, loot once across restart (no replay farm)', async () => {
  const p = mk(); const u = rich(p, A, 0);
  const first = await say(p, A, '.story'); btns(first);
  await say(p, A, '.story 1');
  const w1 = u.wallet, stones1 = u.jianghu?.stones || 0;
  await say(p, A, '.story restart');
  const again = await say(p, A, '.story'); btns(again);
  assert.match(again.text, /remember|memory|again|known/i);
  await say(p, A, '.story 1');
  assert.ok(u.wallet <= w1, `replay loot farm closed ${w1}->${u.wallet}`);
  assert.ok((u.jianghu?.stones || 0) <= stones1 + 0, 'stones not refarmed');
  const mem = await say(p, A, '.story memory'); btns(mem);
  assert.match(mem.text, /memory|npc|debt|alliance|choice/i);
});

// ── 38 Async arena ─────────────────────────────────────────────────
test('arena: async challenge, spectator, escrow once, expiry refunds', async () => {
  const p = mk(() => 0.9); const a = rich(p, A); const b = rich(p, B);
  rich(p, C);
  const total0 = a.wallet + b.wallet;
  const chal = await say(p, A, '.arena challenge @x 100000',
    { mentions: [B] }); btns(chal);
  assert.match(chal.text, /escrow|challenge|expir/i);
  const spec = await say(p, C, '.arena spectate'); btns(spec);
  assert.match(spec.text, /spectat|challenge|arena/i);
  const acc = await say(p, B, '.arena accept'); btns(acc);
  assert.match(acc.text, /arena|wins|replay|rank/i);
  const total1 = a.wallet + b.wallet;
  assert.ok(total1 <= total0 && total1 >= total0 - 20000, 'escrow settles once');
  const acc2 = await say(p, B, '.arena accept');
  assert.match(acc2.text, /no challenge|already|expired|nothing/i);
  assert.equal(a.wallet + b.wallet, total1);
  // expiry: new challenge, force-expire, refund honest
  await say(p, A, '.arena challenge @x 50000', { mentions: [B] });
  const db = p.withChatScope(GROUP, true, () => p.db);
  for (const ch of Object.values(db.arenaChallenges || {}))
    if (ch.state === 'open') ch.expiresAt = Date.now() - 1;
  const wBefore = a.wallet;
  const late = await say(p, B, '.arena accept');
  assert.match(late.text, /expired|refund/i);
  assert.equal(a.wallet, wBefore + 50000, 'expired escrow refunded in full');
  const rank = await say(p, A, '.arena rank'); btns(rank);
  assert.match(rank.text, /rank|rating|wins/i);
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 39 Tournaments ─────────────────────────────────────────────────
test('tourney: bracket, alt-entry guard, prize settles once', async () => {
  const p = mk(() => 0.9);
  for (const id of [A, B, C, D]) rich(p, id);
  const open = await say(p, A, '.tourney open 100000'); btns(open);
  assert.match(open.text, /tournament|bracket|entry|prize/i);
  for (const id of [B, C, D]) await say(p, id, '.tourney enter');
  const dup = await say(p, B, '.tourney enter');
  assert.match(dup.text, /already|entered|alt|guard/i);
  const view = await say(p, A, '.tourney'); btns(view);
  assert.match(view.text, /bracket|entrants|prize/i);
  const total0 = [A, B, C, D].reduce((s, id) => s + usr(p, id).wallet, 0);
  const run = await say(p, A, '.tourney start'); btns(run);
  assert.match(run.text, /champion|bracket|prize|final/i);
  const total1 = [A, B, C, D].reduce((s, id) => s + usr(p, id).wallet, 0);
  assert.ok(total1 <= total0 + 500000, 'prize = escrow pot + bounded treasury top-up, never mint');
  const run2 = await say(p, A, '.tourney start');
  assert.match(run2.text, /already|settled|no tournament|nothing/i);
  assert.equal([A, B, C, D].reduce((s, id) => s + usr(p, id).wallet, 0),
    total1, 'settlement once');
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 40 World pulse consequences ────────────────────────────────────
test('pulse: consequences applied+shown, deduped bounded, quiet excluded', async () => {
  const p = mk();
  p.db.groups[GROUP] = { worldPulse: true };
  p.db.groups['120363000000000002@g.us'] = { worldPulse: true, emphasis: 'quiet' };
  const sent = [];
  const send = async (chat, text) => sent.push([chat, text]);
  await pulseTick(p, send, Date.now());
  await pulseTick(p, send, Date.now());
  assert.ok(sent.every(([chat]) => chat === GROUP),
    'quiet group excluded');
  const cons = pulseConsequences(p.db);
  assert.ok(Array.isArray(cons.queue) && cons.queue.length <= 20,
    'event queue bounded');
  assert.ok(cons.applied.length >= 1, 'consequence applied, not just shown');
  const ids = cons.applied.map(e => e.id);
  assert.equal(new Set(ids).size, ids.length, 'deduped by event id');
  const view = await say(p, A, '.worldpulse events'); btns(view);
  assert.match(view.text, /storm|festival|police|consequence|event/i);
});

test('registry: batch4 primaries, honest count', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['property', 'vehicle', 'arena', 'tourney'])
    assert.ok(names.includes(n), n);
  assert.equal(ALL_COMMANDS.length, 3694);
  assert.equal(ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]).length,
    10112); // +4 primaries, +estate/vehicles aliases
});
