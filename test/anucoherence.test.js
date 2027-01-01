import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { netWorthOf } from '../src/connections.js';
import { cardTextFallback, freezeSeasonSnapshot, rankCompare, syncTreasury } from '../src/coherence.js';

const A = '2348000000001@s.whatsapp.net', B = '2348000000002@s.whatsapp.net';
const G = '120363000000000001@g.us';
const mk = (rng = () => 0.99) => new Peace({ owner: '2348065574087', rng });
const say = (p, from, text, mentions = [], extra = {}) =>
  p.handle({ from, name: from === A ? 'Ada' : 'Bola', chat: '', isGroup: false, text, mentions, ...extra });
const grp = (p, from, text, mentions = [], extra = {}) =>
  say(p, from, text, mentions, { chat: G, isGroup: true, isAdmin: true, botAdmin: true, ...extra });

test('card text-fallback receipt: caption survives media failure, never replaced', () => {
  const r = { text: '', media: { type: 'image', caption: '✅ Bought Pistol · Wallet ₦55,000' } };
  const out = cardTextFallback(r, '⚠️ Card image failed — text receipt complete.');
  assert.match(out.text, /Bought Pistol/);
  assert.match(out.text, /text receipt complete/);
  assert.equal(out.media, null);
  const r2 = { text: '🌌 Wallet ₦100', media: { caption: 'dup' } };
  assert.match(cardTextFallback(r2, 'note').text, /Wallet ₦100\n\nnote/);
});

test('deterministic tie-breaks: rankCompare total order, topgames stable', async () => {
  const rows = [{ id: B, name: 'Bola', worth: 100, level: 2 },
    { id: A, name: 'Ada', worth: 100, level: 2 },
    { id: '2348000000003@s.whatsapp.net', name: 'Ada', worth: 100, level: 3 }];
  assert.deepEqual([...rows].sort(rankCompare).map(x => x.level), [3, 2, 2]);
  assert.deepEqual([...rows].sort(rankCompare).slice(1).map(x => x.name), ['Ada', 'Bola']);
  const p = mk();
  for (const [id, name] of [[B, 'Bola'], [A, 'Ada']]) {
    const u = p.user(id, name); u.gameStats = { wins: 5, losses: 0, draws: 0, streak: 1, best: 1, earned: 100, played: 5 };
  }
  const r = await say(p, A, '.topgames');
  assert.ok(r.text.indexOf('Ada') < r.text.indexOf('Bola'), r.text);
});

test('season snapshot freezes: first view locks month, receipt + delta vs frozen', async () => {
  const p = mk(); const a = p.user(A, 'Ada'), b = p.user(B, 'Bola');
  a.wallet = 500000; b.wallet = 100000;
  await say(p, A, '.leaderboard');
  const month = new Date().toISOString().slice(0, 7);
  const frozen = JSON.stringify(p.db.rankSeasons[month]);
  b.wallet = 900000; // Bola overtakes after freeze
  const lb = await say(p, A, '.leaderboard');
  assert.equal(JSON.stringify(p.db.rankSeasons[month]), frozen, 'snapshot mutated by later view');
  assert.match(lb.text || lb.media?.caption || '', /snapshot/i);
  const snap = await say(p, A, '.leaderboard snapshot');
  assert.match(snap.text, /Ada/); assert.match(snap.text, /500,000/);
  assert.doesNotMatch(snap.text, /900,000/);
  // pure helper: second freeze is a no-op
  const db = {}; freezeSeasonSnapshot(db, [{ id: A, name: 'Ada', worth: 1, rank: 1 }], Date.UTC(2027, 0, 15));
  freezeSeasonSnapshot(db, [{ id: B, name: 'Bola', worth: 9, rank: 1 }], Date.UTC(2027, 0, 20));
  assert.equal(db.rankSeasons['2027-01'].rows[0].name, 'Ada');
});

test('treasury/diamonds never drift: derived from treasury on every door', async () => {
  const g = { treasury: 3000, vaultDiamonds: 999 };
  assert.equal(syncTreasury(g), 3); assert.equal(g.vaultDiamonds, 3);
  const p = mk(); const u = p.user(A, 'Ada'); u.wallet = 5000000; u.created = Date.now() - 9 * 864e5;
  await grp(p, A, '.gang create Hawks');
  await grp(p, A, '.clan deposit 1500'); await grp(p, A, '.clan deposit 1500');
  const gang = Object.values(p.db.gangs).find(x => x.name === 'Hawks');
  assert.equal(gang.treasury, 3000); assert.equal(gang.vaultDiamonds, 3, 'floor-per-deposit drift');
  gang.treasury = 2000000; // tithe/gangwar-style external credit
  const dossier = await grp(p, A, '.clan');
  assert.match(dossier.text, /2,000 💎|2000 💎/);
  await grp(p, A, '.clan shield'); // treasury spend that used to skip diamonds
  assert.equal(gang.vaultDiamonds, Math.floor(gang.treasury / 1000));
});

test('net worth values Galaxy assets (stones/cores/mats) everywhere', async () => {
  const p = mk(); const u = p.user(A, 'Ada');
  u.wallet = 0; u.bank = 0; u.jianghu = { stones: 10, cores: 2, mats: { ore: 1, herbs: 1 } };
  const nw = netWorthOf(p.db, A, u);
  assert.equal(nw.galaxy, 10 * 60000 + 2 * 45000 + 18000 + 12000);
  assert.equal(nw.total, nw.galaxy);
  const w = await say(p, A, '.wallet');
  assert.match(w.text, /Galaxy assets/);
});

test('federation admin is a real door (was dead .fedadmin); appeal history + live role', async () => {
  assert.equal(ALL_COMMANDS.length, 3671, 'mode, not a new primary — count untouched');
  const p = mk(); p.user(A, 'Ada'); p.user(B, 'Bola');
  await grp(p, A, '.federation create Shield');
  const add = await grp(p, A, '.federation admin @x', [B]);
  assert.match(add.text, /fed.*admin/i);
  const fed = Object.values(p.db.federations)[0];
  assert.ok(fed.admins.includes(B));
  const perms = await grp(p, B, '.permissions');
  assert.match(perms.text, /You here:/); assert.match(perms.text, /fed admin/i);
  const C = '2348000000003@s.whatsapp.net'; p.user(C, 'Caro');
  await grp(p, A, '.fban @x spam', [C]);
  await say(p, C, '.fedappeal first appeal');
  await say(p, C, '.fedappeal second appeal');
  assert.equal(fed.bans[C].appeals.length, 2, 'appeal history overwritten');
  const list = await grp(p, A, '.fbanlist');
  assert.match(list.text, /second appeal/);
});

test('deploy starter quest + identity/settings export-import round trip', async () => {
  const p = mk(); p.user(A, 'Ada');
  const q0 = await grp(p, A, '.deploy quest');
  assert.match(q0.text, /starter quest/i); assert.match(q0.text, /0\/|⬜/);
  await grp(p, A, '.adminpanel');
  await grp(p, A, '.setwelcome Welcome!');
  await grp(p, A, '.federation create QuestFed');
  const q1 = await grp(p, A, '.deploy quest');
  assert.match(q1.text, /✅/);
  const exp = await grp(p, A, '.deploy export');
  const code = (exp.text.match(/PEACESET1\.[A-Za-z0-9_-]+/) || [])[0];
  assert.ok(code, exp.text);
  const p2 = mk(); p2.user(A, 'Ada');
  const imp = await grp(p2, A, `.deploy import ${code}`);
  assert.match(imp.text, /imported/i);
  assert.equal(p2.db.groups[G].welcomeText, 'Welcome!');
  const bad = await grp(p2, A, '.deploy import PEACESET1.!!!');
  assert.match(bad.text, /could not|invalid/i);
});

test('rate-limit announcement carries exact retry + open doors', async () => {
  const p = mk(); p.user(A, 'Ada');
  let last;
  for (let i = 0; i < 8; i++) last = await say(p, A, '.ai hello');
  assert.match(last.text, /rate limit/i);
  assert.match(last.text, /retry in \d+s/i);
  assert.ok((last.buttons || []).length >= 1, 'meaning-labelled doors');
});

test('clan raid: turrets counted once, regroup/calm/forces/troop run wired', async () => {
  const p = mk(() => 0.99); const a = p.user(A, 'Ada'); a.wallet = 9000000; a.created = Date.now() - 9 * 864e5;
  p.user(B, 'Bola');
  await grp(p, A, '.gang create Hawks');
  p.db.gangs.owls = { id: 'owls', name: 'Owls', leader: B, members: [B], treasury: 1000000, wins: 0, losses: 0 };
  const r1 = await grp(p, A, '.clan raid owls');
  assert.match(r1.text, /return run|regroup|troop/i, r1.text);
  assert.match(r1.text, /heat|Police|EFCC|FBI|escaped|intercept|forces/i, r1.text);
  const r2 = await grp(p, A, '.clan raid owls');
  assert.match(r2.text, /regrouping|calm/i, 'raid spam not gated: ' + r2.text);
});

test('games escrow: new RPS challenge refunds the overwritten escrow', async () => {
  const p = mk(); const a = p.user(A, 'Ada'), b = p.user(B, 'Bola');
  a.wallet = 100000; b.wallet = 100000;
  await say(p, A, '.rps @x rock 40000', [B]);
  assert.equal(a.wallet, 60000);
  const C = '2348000000003@s.whatsapp.net'; p.user(C, 'Caro').wallet = 100000;
  await say(p, C, '.rps @x paper 10000', [B]);
  assert.equal(a.wallet, 100000, 'overwritten escrow vanished');
});

test('charsave completeness: bank/level/items/cars/shards survive the code', async () => {
  const p = mk(); const u = p.user(A, 'Ada');
  u.wallet = 123456; u.bank = 654321; u.level = 7; u.xp = 42;
  u.items = { pistol: 1 }; u.cars = { camry: 1 }; u.shards = { lagos: 1 }; u.galaxyPass = true;
  const exp = await say(p, A, '.charsave export');
  const code = (exp.text.match(/PEACE1\.[A-Za-z0-9_-]+\.[0-9a-f]+/) || [])[0];
  assert.ok(code, exp.text);
  const imp = await say(p, B, `.charsave import ${code}`);
  assert.match(imp.text, /imported/i);
  const v = p.user(B);
  assert.equal(v.bank, 654321); assert.equal(v.level, 7);
  assert.equal(v.items.pistol, 1); assert.equal(v.cars.camry, 1);
  assert.equal(v.shards.lagos, 1); assert.equal(v.galaxyPass, true);
});

test('alt/cooldown title proof: alt starts clean, earned title drops with state', async () => {
  const p = mk(); const a = p.user(A, 'Ada');
  a.wallet = 500_000_000; a.wins = 60;
  const t1 = await say(p, A, '.titles');
  assert.match(t1.text, /Forbes|Clash Champion/);
  const alt = await say(p, B, '.titles');
  assert.doesNotMatch(alt.text, /Clash Champion/);
  a.wallet = 0; a.bank = 0; a.wins = 0;
  const t2 = await say(p, A, '.titles');
  assert.doesNotMatch(t2.text, /♛ Forbes/, 'sticky title after state fell');
  assert.match(t2.text, /proof|state/i);
});

test('sanction alt-funnel: sanctioned .give heats and is announced, not silent', async () => {
  const p = mk(); const a = p.user(A, 'Ada'); p.user(B, 'Bola');
  a.wallet = 500000; a.created = Date.now() - 9 * 864e5; a.heat = 0;
  a.depositSanctionUntil = Date.now() + 3600e3;
  const r = await say(p, A, '.give @x 100000', [B]);
  assert.match(r.text, /sanction/i);
  assert.ok(a.heat > 0, 'sanction funnel free');
});
