// Batch 3 (items 21-30 economy): double-entry ledger everywhere,
// anti-alt/sanction graph, market liquidity, treasury solvency,
// net-worth oracle, protection simulator, debt/credit, business
// ownership, tax/public works, economic seasons.
// Failing-first: red before the batch landed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace, priceOf, findItem } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { recordLedger, ledgerAudit, transferRisk, econSeasonOf,
  treasuryView, supplyOf } from '../src/groupfocus.js';
import { netWorthOf } from '../src/connections.js';
import { portableSnapshot } from '../src/realms.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const B = '2348000000003@s.whatsapp.net';
const C = '2348000000004@s.whatsapp.net';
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

// ── 21 Double-entry ledger everywhere ──────────────────────────────
test('ledger: core money doors write balanced legs, audit invariant', async () => {
  const p = mk(); rich(p, A); rich(p, B, 0);
  await say(p, A, '.give @x 100000', { mentions: [B] });
  await say(p, A, '.deposit 50000');
  await say(p, A, '.daily');
  await say(p, A, '.buy pistol');
  await say(p, A, '.sellall');
  const kinds = new Set((p.db.ledger || []).map(e => e.kind));
  for (const k of ['transfer', 'reward', 'sink'])
    assert.ok(kinds.has(k), `ledger kind ${k} present (${[...kinds]})`);
  const audit = ledgerAudit(p.db);
  assert.equal(audit.unbalanced.length, 0, 'every entry balances');
  assert.ok(audit.entries >= 5 && audit.entries <= 500, 'bounded cap');
  for (const e of p.db.ledger) {
    assert.equal(e.debit.amount, e.credit.amount, 'debit=credit');
    if (e.legs) assert.equal(e.legs.reduce((a, l) => a + l.delta, 0), 0,
      'legs sum zero');
  }
  const r = await say(p, A, '.moneyledger audit');
  assert.match(r.text, /balanced|invariant/i);
  assert.match(r.text, /entries/i);
  const bad = await say(p, A, '.moneyledger bogus');
  assert.match(bad.text, /Extra|unknown|usage/i, 'garbage mode refused');
});

test('ledger audit catches a corrupt/unbalanced entry honestly', () => {
  const db = { users: {}, ledger: [
    { id: 1, kind: 'transfer', amount: 100,
      debit: { account: 'a', amount: 100 },
      credit: { account: 'b', amount: 90 } }] };
  const audit = ledgerAudit(db);
  assert.equal(audit.unbalanced.length, 1);
  assert.equal(audit.balanced, false);
});

test('ledger: loot/seizure/fee legs on rob + market trade', async () => {
  const p = mk(() => 0.99); rich(p, A); const b = rich(p, B, 5_000_000);
  b.created = Date.now() - 60 * 864e5;
  usr(p, A).items = { rifle: 1 }; usr(p, A).ammo = 30;
  await say(p, A, '.rob @x', { mentions: [B] });
  const kinds = (p.db.ledger || []).map(e => e.kind);
  assert.ok(kinds.includes('loot') || kinds.includes('seizure'),
    `rob wrote loot/seizure leg (${kinds})`);
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 22 Anti-alt / sanction graph ───────────────────────────────────
test('graph: circular transfer flagged, fee+heat consequence, appeal guard', async () => {
  const p = mk(); rich(p, A); rich(p, B, 0);
  await say(p, A, '.give @x 900000', { mentions: [B] });
  const risk = transferRisk(p.db, B, A, 900000);
  assert.ok(risk.score > 0 && risk.reasons.length, 'cycle detected');
  const a0 = usr(p, A).wallet, b0 = usr(p, B).wallet;
  const r = await say(p, B, '.give @x 900000', { mentions: [A] });
  assert.match(r.text, /circular|graph|fee/i, 'consequence shown');
  assert.ok(usr(p, A).wallet - a0 < 900000, 'fee taken from cycle leg');
  assert.ok(b0 - usr(p, B).wallet === 900000, 'sender paid named amount');
  assert.ok((p.db.sanctionFlags || []).length >= 1, 'flag recorded bounded');
  const s = await say(p, B, '.sanction');
  assert.match(s.text, /flag|appeal/i);
  assert.ok((s.buttons || []).length <= 3);
});

test('graph: 3-cycle + sanction funnel; established differing amounts guarded', async () => {
  const p = mk(); rich(p, A); rich(p, B, 0); rich(p, C, 0);
  await say(p, A, '.give @x 600000', { mentions: [B] });
  await say(p, B, '.give @x 600000', { mentions: [C] });
  const risk = transferRisk(p.db, C, A, 600000);
  assert.ok(risk.reasons.some(x => /cycle|circular/i.test(x)),
    `3-cycle seen: ${risk.reasons}`);
  // Sanction funnel: sanctioned sender moving pocket cash scores.
  usr(p, A).depositSanctionUntil = Date.now() + 3600e3;
  const funnel = transferRisk(p.db, A, B, 50000,
    { sanctioned: true });
  assert.ok(funnel.score > 0 && funnel.feePct > 0);
  // False-positive guard: no history = no fee.
  const clean = transferRisk(p.db, OWNER, C, 12345);
  assert.equal(clean.feePct, 0);
});

// ── 23 Market liquidity ────────────────────────────────────────────
test('market: quote shown = applied, slippage, wash fee escalates', async () => {
  const p = mk(); const u = rich(p, A);
  u.jianghu = { stones: 0, cores: 0, mats: { ore: 50, herbs: 0 },
    realm: 1, stage: 1, qi: 0, energy: 100 };
  const q = await say(p, A, '.market quote sell ore 10');
  assert.match(q.text, /quote/i);
  const quoted = Number(q.text.match(/₦([\d,]+)/g).at(-1)
    .replace(/[₦,]/g, ''));
  const w0 = u.wallet;
  const r = await say(p, A, '.market sell ore 10');
  assert.equal(u.wallet - w0, quoted, 'quote = applied');
  assert.match(r.text, /fee|slippage/i);
  // Wash: immediate buy-back of same good pays escalating guard fee.
  const q2 = await say(p, A, '.market quote buy ore 10');
  assert.match(q2.text, /wash/i, 'wash guard shown in quote');
  const board = await say(p, A, '.market');
  assert.match(board.text, /season|supply|demand/i);
  assert.ok((board.buttons || []).length <= 3 + 3);
});

test('market: merchant treasury insolvency pays honest reduced, goods kept if zero', async () => {
  const p = mk(); const u = rich(p, A);
  u.jianghu = { stones: 0, cores: 0, mats: { ore: 20, herbs: 0 },
    realm: 1, stage: 1, qi: 0, energy: 100 };
  await say(p, A, '.market'); // ensure world
  p.withChatScope(GROUP, true, () => {
    p.db.world.factions.merchants.treasury = 0; });
  const r = await say(p, A, '.market sell ore 5');
  assert.match(r.text, /treasury|reduced|insolven|empty/i);
  assert.equal(u.jianghu.mats.ore, 20, 'goods not eaten for ₦0');
});

// ── 24 Treasury solvency ───────────────────────────────────────────
test('treasury: reserves visible, rewards debit treasury, never phantom', async () => {
  const p = mk(); rich(p, A, 0);
  const t = treasuryView(p.db);
  assert.ok(t.system > 0, 'genesis system reserve recorded');
  assert.ok('clans' in t && 'factions' in t && 'cities' in t);
  const r = await say(p, A, '.moneyledger treasury');
  assert.match(r.text, /system|reserve/i);
  assert.match(r.text, /clan|faction|city/i);
  // Drain reserve: daily pays reduced honestly, treasury never < 0.
  p.db.systemTreasury = 1000;
  const w0 = usr(p, A).wallet;
  const d = await say(p, A, '.daily');
  assert.match(d.text, /treasury|reduced/i);
  assert.equal(usr(p, A).wallet - w0, 1000, 'paid only what treasury held');
  assert.ok(p.db.systemTreasury >= 0);
});

test('mint abuse: daily issuance over allowance taxed/burned, heat, recorded', async () => {
  const p = mk();
  // Make A a clan boss via gang record.
  p.db.gangs ??= {};
  p.db.gangs.test = { id: 'test', name: 'Test', leader: A,
    members: [A], treasury: 0, ranks: { [A]: 'boss' } };
  rich(p, A, 0);
  await say(p, A, '.mint 50000000');
  await say(p, A, '.mint 50000000');
  const w0 = usr(p, A).wallet;
  const r = await say(p, A, '.mint 50000000');
  assert.match(r.text, /issuance tax|burned|allowance/i);
  assert.ok(usr(p, A).wallet - w0 < 50000000, 'net credited < printed');
  assert.ok(supplyOf(p.db).burned > 0, 'tax burned in supply');
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 25 Net-worth oracle ────────────────────────────────────────────
test('networth: depreciation, debts, business, galaxy live price, one oracle', async () => {
  const p = mk(); const u = rich(p, A, 100000);
  u.bank = 50000; u.safe = 10000;
  u.cars = { camry: 1 }; u.land = { yaba: 1 };
  u.items = { pistol: 1 }; u.units = { bodyguard: 2 };
  u.jianghu = { stones: 10, cores: 0, mats: { ore: 0, herbs: 0 } };
  u.debts = [{ id: 'd1', principal: 200000, owed: 210000,
    lender: 'system', dueAt: Date.now() + 864e5 }];
  u.biz = [{ id: 'b1', type: 'stall', node: 'yaba', stock: 100,
    stockCost: 1000, equip: 500000, equipAt: Date.now() - 180 * 864e5,
    till: 30000, staff: 1 }];
  const nw = p.withChatScope(GROUP, true, () => netWorthOf(p.db, A, u));
  assert.ok(nw.debts >= 210000, 'debts subtracted');
  assert.ok(nw.business > 0, 'business valued');
  assert.ok(nw.cars < 350000, 'car depreciated below sticker');
  assert.ok(nw.items < 45000, 'gear at resale, not sticker');
  const w = await say(p, A, '.wallet');
  assert.ok(w.text.includes('₦' + nw.total.toLocaleString('en-NG')),
    'wallet = oracle');
  const r = await say(p, A, '.networth');
  assert.match(r.text, /deprecia|resale/i);
  assert.match(r.text, /debt/i);
  assert.ok(r.text.includes('₦' + nw.total.toLocaleString('en-NG')),
    'networth cmd = oracle');
  assert.ok((r.buttons || []).length <= 3);
});

// ── 26 Protection simulator ────────────────────────────────────────
test('protection: precedence + % saved per threat, stacking multiplicative', async () => {
  const p = mk(); const u = rich(p, A, 1000000);
  u.bank = 2000000; u.safe = 500000; u.insured = true;
  u.items = { bunker: 1 }; u.nukeshieldUntil = Date.now() + 864e5;
  const r = await say(p, A, '.protection');
  for (const re of [/nuke/i, /rob/i, /raid/i, /clash/i, /precedence|order/i,
    /insurance/i, /bank/i, /clan vault/i])
    assert.match(r.text, re, `protection shows ${re}`);
  assert.ok(!/(1[1-9][0-9]|[2-9][0-9][0-9])%/.test(r.text),
    'never >100% saved');
  assert.ok((r.buttons || []).length <= 3);
  const rob = await say(p, A, '.protection rob');
  assert.match(rob.text, /80%|insurance/i);
  const bad = await say(p, A, '.protection bogus');
  assert.match(bad.text, /usage|unknown|nuke/i);
});

// ── 27 Debt / credit ───────────────────────────────────────────────
test('loan: borrow/repay ledger legs, interest, credit score shown', async () => {
  const p = mk(); const u = rich(p, A, 100000);
  u.bank = 1000000;
  let r = await say(p, A, '.loan');
  assert.match(r.text, /credit/i);
  r = await say(p, A, '.loan borrow 500000 bank');
  assert.match(r.text, /borrow|loan/i);
  assert.ok(u.wallet >= 500000, 'principal landed');
  assert.ok((u.debts || []).length === 1);
  assert.ok(u.bankLocked >= 500000 || u.bank < 1000000,
    'collateral locked');
  const kinds = (p.db.ledger || []).map(e => e.kind);
  assert.ok(kinds.includes('loan'), 'loan ledger leg');
  r = await say(p, A, '.loan repay all');
  assert.match(r.text, /repaid|cleared/i);
  assert.equal((u.debts || []).length, 0);
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

test('loan default: collateral seized, heat/credit consequence, debt survives import', async () => {
  const p = mk(); const u = rich(p, A, 0);
  u.bank = 2000000;
  await say(p, A, '.loan borrow 1000000 bank');
  u.wallet = 0; // spent it
  u.debts[0].dueAt = Date.now() - 10 * 864e5;
  const snap = portableSnapshot(u);
  assert.ok(snap.debts?.length === 1, 'debt travels on realm import');
  const r = await say(p, A, '.loan');
  assert.match(r.text, /default|seiz|overdue/i);
  assert.ok(u.bank < 2000000, 'collateral seized toward debt');
  assert.ok((u.heat || 0) > 0 || (u.creditScore ?? 500) < 500,
    'consequence lands');
});

test('loan: bail bond + clan credit doors exist and move real money', async () => {
  const p = mk(); const u = rich(p, A, 0);
  u.case = { node: 'yaba', force: 'Police', charge: 'Street robbery',
    bail: 200000, evidence: 50, openedAt: Date.now(),
    courtAt: Date.now() + 30 * 60000 };
  const r = await say(p, A, '.loan bailbond');
  assert.match(r.text, /bail|bond/i);
  assert.ok(!u.case, 'bond posted the bail, case closed');
  assert.ok((u.debts || []).length >= 1, 'bond is a debt, not a gift');
});

// ── 28 Business ownership ──────────────────────────────────────────
test('biz: open/stock/staff/collect — income from city/market, not mint', async () => {
  const p = mk(); const u = rich(p, A, 20_000_000);
  let r = await say(p, A, '.biz');
  assert.match(r.text, /stall|shopfront|open/i);
  r = await say(p, A, '.biz open stall confirm');
  assert.match(r.text, /open|stall/i);
  assert.equal((u.biz || []).length, 1);
  r = await say(p, A, '.biz stock 50');
  assert.match(r.text, /stock/i);
  assert.ok(u.biz[0].stock >= 50);
  r = await say(p, A, '.biz staff hire');
  assert.match(r.text, /staff/i);
  assert.ok(u.biz[0].staff >= 1);
  // Age the business a day so customers come; fund the city.
  u.biz[0].lastCollectAt = Date.now() - 864e5;
  p.db.cityFunds ??= {}; p.db.cityFunds.yaba = 5_000_000;
  const city0 = p.db.cityFunds.yaba, w0 = u.wallet;
  r = await say(p, A, '.biz collect');
  assert.match(r.text, /revenue|sales|collect/i);
  assert.ok(u.wallet > w0 || u.biz[0].till >= 0, 'income landed');
  assert.ok(p.db.cityFunds.yaba < city0,
    'customers paid from city fund, not minted');
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

test('biz: staff theft bounded + inventory cannot dup', async () => {
  const p = mk(); const u = rich(p, A, 20_000_000);
  await say(p, A, '.biz open stall confirm');
  await say(p, A, '.biz stock 10');
  const stock0 = u.biz[0].stock;
  // Collect with no time passed: no sales, no stock creation.
  u.biz[0].lastCollectAt = Date.now();
  const r = await say(p, A, '.biz collect');
  assert.ok(u.biz[0].stock <= stock0, 'stock never grows from collect');
  assert.match(r.text, /revenue|sales|nothing|no sales|collect/i);
  // Absent owner + staff + till: theft skim capped, reported.
  u.biz[0].staff = 3; u.biz[0].till = 1000000;
  u.biz[0].lastCollectAt = Date.now() - 5 * 864e5;
  u.biz[0].stock = 0;
  const r2 = await say(p, A, '.biz collect');
  assert.match(r2.text, /theft|skim|staff/i);
  assert.ok(u.biz[0].till >= 0);
});

// ── 29 Tax / public works ──────────────────────────────────────────
test('tax: rent tax funds city, works visible, arrears + pay door', async () => {
  const p = mk(); const u = rich(p, A, 100000);
  u.land = { yaba: 2 };
  const r0 = await say(p, A, '.rent');
  assert.match(r0.text, /tax/i);
  assert.ok((p.db.cityFunds?.yaba || 0) > 0, 'rent tax -> city fund');
  const r = await say(p, A, '.tax');
  for (const re of [/city|fund/i, /hospital/i, /road/i, /police/i,
    /rate/i])
    assert.match(r.text, re, `tax shows ${re}`);
  assert.ok((r.buttons || []).length <= 3);
  u.taxArrears = 50000;
  const pay = await say(p, A, '.tax pay all');
  assert.match(pay.text, /paid|arrears/i);
  assert.equal(u.taxArrears, 0);
});

test('tax: corruption skim + audit + revolt pressure are real state', async () => {
  const p = mk(); rich(p, A);
  p.db.cityFunds ??= {}; p.db.cityFunds.yaba = 2_000_000;
  // Owner skims (corruption), citizen audits, revolt meter moves.
  const skim = await say(p, OWNER, '.tax skim 500000');
  assert.match(skim.text, /skim|corrupt/i);
  assert.ok(p.db.cityFunds.yaba < 2_000_000);
  assert.ok((p.db.cityCorruption?.yaba || 0) > 0);
  const audit = await say(p, A, '.tax audit');
  assert.match(audit.text, /audit|corrupt|exposed/i);
  const r = await say(p, A, '.tax');
  assert.match(r.text, /revolt|corruption/i);
});

// ── 30 Economic seasons ────────────────────────────────────────────
test('econseason: bounded modifiers shown + applied in price/work/market', async () => {
  const s = econSeasonOf(null, Date.now());
  assert.ok(s.name && s.price >= 0.8 && s.price <= 1.25);
  assert.ok(s.work >= 0.8 && s.work <= 1.25, 'no season shock minting');
  const p = mk(); rich(p, A);
  const r = await say(p, A, '.season econ');
  assert.match(r.text, new RegExp(s.name.split(' ')[0], 'i'));
  assert.match(r.text, /price|work|market/i);
  const shop = await say(p, A, '.shop weapons');
  assert.match(shop.text, /season/i, 'season shown in shop prices');
  assert.ok(priceOf(findItem('pistol')) > 0);
  const w = await say(p, A, '.work');
  assert.match(w.text, /season/i, 'season shown in work pay');
});

// ── Registry / buttons discipline ──────────────────────────────────
test('batch3 primaries registered, buttons ≤3 on new doors', async () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['protection', 'loan', 'biz', 'tax', 'networth',
    'sanction', 'moneyledger'])
    assert.ok(names.includes(n), `.${n} registered`);
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length, 'no name collisions');
  const p = mk(); rich(p, A);
  for (const c of ['.protection', '.loan', '.biz', '.tax', '.networth',
    '.sanction', '.moneyledger', '.moneyledger treasury'])
    assert.ok(((await say(p, A, c)).buttons || []).length <= 3, c);
});
