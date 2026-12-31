import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, qiNeed } from '../src/jianghu.js';
import { ensureNovel, coreYield, deathRoll, moonPhase } from '../src/novelsystems.js';
import { ALL_COMMANDS } from '../src/registry.js';

const mk = (rng = () => 0.5) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });
const sayAs = async (p, from, name, text, extra = {}) =>
  p.handle({ from, name, chat: 'g@g.us', text, isGroup: true, ...extra });

test('registry carries novel systems, count grew', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['sectexam','disciple','sectshop','missionhall','enlighten','absorbcore',
    'auctionhouse','fame','ladders','hunger','moon','meritvault','soulhunt','elderlaw',
    'manual','bloodbank','qistage','packrules','chessgrade','companion','recipe','knights','deathodds'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length > 243, String(ALL_COMMANDS.length));
});

test('sect exam three gates -> rank, contribution, stipend, court shop', async () => {
  const p = mk(() => 0.9); const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  const j = ensureJ(u); j.energy = 500;
  await say(p, '.sect join azure');
  assert.match((await say(p, '.sectexam start')).text, /DISCIPLE EXAM/);
  await say(p, '.sectexam attempt'); await say(p, '.sectexam attempt');
  const done = await say(p, '.sectexam attempt');
  assert.match(done.text, /EXAM COMPLETE/);
  const n = ensureNovel(u);
  assert.ok(n.discipleRank); assert.ok(j.contribution > 0); assert.ok(n.fame > 0);
  assert.match((await say(p, '.disciple stipend')).text, /stipend/);
  assert.match((await say(p, '.disciple stipend')).text, /already drawn/);
  j.contribution = 1000; n.discipleRank = 'Core Disciple';
  assert.match((await say(p, '.sectshop buy pill')).text, /Breakthrough Pill/);
  assert.equal(j.pills, 1);
});

test('mission hall escrow: post, take, complete pays + contribution', async () => {
  const p = mk(); const a = p.user('a@s.whatsapp.net', 'Poster'); a.wallet = 500000;
  const b = p.user('b@s.whatsapp.net', 'Worker'); b.wallet = 0;
  ensureJ(b).energy = 100;
  assert.match((await sayAs(p, 'a@s.whatsapp.net', 'Poster', '.missionhall post 100000 Escort my caravan')).text, /escrowed/);
  assert.equal(a.wallet, 400000);
  assert.match((await sayAs(p, 'b@s.whatsapp.net', 'Worker', '.missionhall take 1')).text, /accepted/);
  assert.match((await sayAs(p, 'b@s.whatsapp.net', 'Worker', '.missionhall complete 1')).text, /Mission complete/);
  assert.equal(b.wallet, 100000);
  assert.ok(ensureJ(b).contribution >= 10);
});

test('enlightenment gate blocks major breakthrough realm>=1 until 40%', async () => {
  const p = mk(() => 0.1); const u = p.user('u@s.whatsapp.net');
  const j = ensureJ(u); j.realm = 1; j.stage = 9; j.qi = qiNeed(j); j.energy = 500;
  j.promotion = { gate: 'realm', realm: 1, stage: 9 };
  assert.match((await say(p, '.breakthrough')).text, /Enlightenment gate/);
  ensureNovel(u).enlightenment = 60;
  assert.match((await say(p, '.breakthrough')).text, /BREAKTHROUGH/);
  assert.equal(j.realm, 2);
  assert.equal(ensureNovel(u).enlightenment, 0); // consumed
});

test('core falloff 90% per realm below + 50% absorption cap', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net');
  const j = ensureJ(u); j.realm = 3; j.cores = 10;
  const y = coreYield(j, 1, 10);
  assert.ok(Math.abs(y.falloff - 0.01) < 1e-9); assert.equal(y.cap, 0.5);
  assert.equal(y.qi, Math.round(10 * 40 * 0.01 * 0.5));
  assert.match((await say(p, '.absorbcore 3 10')).text, /falloff/);
  assert.equal(j.cores, 0);
});

test('consignment auction: consign, bid escrow+increment, close 15% fee', async () => {
  const p = mk(); const s = p.user('s@s.whatsapp.net', 'Seller'); s.wallet = 0;
  const b = p.user('b@s.whatsapp.net', 'Buyer'); b.wallet = 1000000;
  ensureJ(s).cores = 20;
  assert.match((await sayAs(p, 's@s.whatsapp.net', 'Seller', '.auctionhouse consign cores 10 100000')).text, /consigned/);
  assert.equal(ensureJ(s).cores, 10);
  assert.match((await sayAs(p, 'b@s.whatsapp.net', 'Buyer', '.auctionhouse bid 1 90000')).text, /Minimum bid/);
  assert.match((await sayAs(p, 'b@s.whatsapp.net', 'Buyer', '.auctionhouse bid 1 200000')).text, /Leading/);
  assert.equal(b.wallet, 800000);
  assert.match((await sayAs(p, 's@s.whatsapp.net', 'Seller', '.auctionhouse close 1')).text, /SOLD/);
  assert.equal(s.wallet, 170000); // 200k - 15%
  assert.equal(ensureJ(b).cores, 10);
});

test('fame/title/bond, ladders fake rating, hunger+moon', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  p.user('v@s.whatsapp.net', 'Rival');
  const n = ensureNovel(u); n.fame = 35;
  assert.match((await say(p, '.fame title')).text, /Jianghu Whisper/);
  for (let i = 0; i < 5; i++) await say(p, '.fame bond @v', { mentions: ['v@s.whatsapp.net'] });
  assert.match((await say(p, '.companion contract @v', { mentions: ['v@s.whatsapp.net'] })).text, /Companion contract sealed/);
  await say(p, '.fakerating 50');
  assert.match((await say(p, '.ladders')).text, /masked/);
  await say(p, '.hunger buy 2'); n.hunger = 40;
  assert.match((await say(p, '.hunger eat')).text, /Feast/);
  assert.ok(n.hunger > 40);
  assert.match((await say(p, '.moon')).text, /moon age/);
  assert.equal(typeof moonPhase().full, 'boolean');
});

test('merit vault deeds unlock; soul hunt anti-farm + first-kill technique', async () => {
  const p = mk(() => 0.5); const u = p.user('u@s.whatsapp.net');
  const j = ensureJ(u); j.energy = 500;
  assert.match((await say(p, '.meritvault unlock shield')).text, /needs 10 merit/);
  await say(p, '.meritvault deed defend');
  assert.match((await say(p, '.meritvault unlock shield')).text, /VAULT OPEN/);
  const first = await say(p, '.soulhunt wolf');
  assert.match(first.text, /technique awakened/);
  const second = await say(p, '.soulhunt wolf');
  assert.match(second.text, /resistance ×0\.75/);
  assert.ok(ensureNovel(u).soul.essence > 0);
});

test('elder law blocks striking junior, proxy schemes; manual economy', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  const t = p.user('t@s.whatsapp.net', 'Junior');
  ensureJ(u).realm = 4; ensureJ(t).realm = 1;
  assert.match((await say(p, '.elderlaw @t', { mentions: ['t@s.whatsapp.net'] })).text, /NON-INTERVENTION/);
  assert.match((await say(p, '.elderlaw proxy @t', { mentions: ['t@s.whatsapp.net'] })).text, /hands clean/);
  const j = ensureJ(u); j.books = { shadow: 2 }; j.abilities = {};
  assert.match((await say(p, '.manual donate shadow')).text, /sect library/);
  assert.match((await say(p, '.manual borrow shadow')).text, /Borrowed/);
  assert.match((await say(p, '.manual convert shadow')).text, /converted/);
});

test('bloodbank unique donor, qi stage, pack rules, chess, knights cap, recipe', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net'); u.wallet = 1000000;
  p.user('k1@s.whatsapp.net', 'K1'); p.user('k2@s.whatsapp.net', 'K2'); p.user('k3@s.whatsapp.net', 'K3');
  const j = ensureJ(u); j.energy = 500; j.stones = 100; j.cores = 50;
  const cha0 = j.stats.cha;
  assert.match((await say(p, '.bloodbank human')).text, /first taste/);
  assert.equal(j.stats.cha, cha0 + 2);
  assert.match((await say(p, '.bloodbank human')).text, /only from unique|unique donors/);
  j.realm = 1;
  assert.match((await say(p, '.qistage train')).text, /Weapon Infusion/);
  assert.match((await say(p, '.packrules set No hunting pack kin')).text, /carved/);
  assert.match((await say(p, '.packrules set kill the pack')).text, /rejected/);
  await say(p, '.chessgrade earn'); ensureNovel(u).pawnPts = 50;
  assert.match((await say(p, '.chessgrade promote')).text, /Knight/);
  await say(p, '.knights appoint @k1', { mentions: ['k1@s.whatsapp.net'] });
  await say(p, '.knights appoint @k2', { mentions: ['k2@s.whatsapp.net'] });
  assert.match((await say(p, '.knights appoint @k3', { mentions: ['k3@s.whatsapp.net'] })).text, /Two knights/);
  assert.match((await say(p, '.recipe fangblade')).text, /Fang Blade.*crafted/);
});

test('death odds table + cure quest', async () => {
  assert.equal(deathRoll(() => 0.5), 'nothing');
  assert.equal(deathRoll(() => 0.8), 'qi');
  assert.equal(deathRoll(() => 0.95), 'realm');
  assert.equal(deathRoll(() => 0.99), 'cripple');
  const p = mk(); const u = p.user('u@s.whatsapp.net');
  const j = ensureJ(u), n = ensureNovel(u);
  n.crippled = true; j.mats.herbs = 10; j.stones = 50;
  assert.match((await say(p, '.deathodds cure')).text, /cured/);
  assert.equal(n.crippled, false);
});
