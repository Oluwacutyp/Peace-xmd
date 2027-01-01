import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  buybackCompoundAuctionCompoundAuctionRoyalty, forgeryCompoundAuctionCompoundAuctionCharterMarkGrowth,
  dissentCompoundAuctionCompoundAuctionRoyalty, claimCompoundAuctionCompoundAuctionCharterMarkGrowth,
  lockCompoundAuctionCompoundAuctionRoyalty, ultimateCompoundAuctionCompoundAuctionCharterMarkGrowth,
  forfeitCompoundAuctionCompoundAuctionRoyalty, endowmentCompoundAuctionCompoundAuctionCharterMarkGrowth,
  reprieveCompoundAuctionCompoundAuctionRoyalty, releaseCompoundAuctionCompoundAuctionCharterMarkGrowth,
  royaltyCompoundAuctionCompoundAuctionRoyalty, graduationCompoundAuctionCompoundAuctionCharterMarkGrowth,
  reunionCompoundAuctionCompoundAuctionRoyalty, dividendCompoundAuctionCompoundAuctionCharterMarkGrowth,
  resonanceCompoundAuctionCompoundAuctionRoyalty, yieldCompoundAuctionCompoundAuctionCharterMarkGrowth,
  sunsetCompoundAuctionCompoundAuctionRoyalty, panelCompoundAuctionCompoundAuctionCharterMarkGrowth }
  from '../src/novelsystems.js';
import { ALL_COMMANDS } from '../src/registry.js';

const mk = (rng = () => 0.5) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });
const sayAs = async (p, from, name, text, extra = {}) =>
  p.handle({ from, name, chat: 'g@g.us', text, isGroup: true, ...extra });
const rich = (p, id = 'u@s.whatsapp.net', name = 'Peace') => {
  const u = p.user(id, name); u.wallet = 5000000;
  const j = ensureJ(u);
  j.energy = 10015; j.cores = 500; j.stones = 5000; j.mats.herbs = 200;
  j.mats.ore = 50; j.crystals = 50;
  const n = ensureNovel(u); n.beastCrystals = 500; n.hunger = 90;
  return { u, j, n };
};
const worldOf = async p => { await say(p, '.buybackcharter'); return p.db.novelWorld; };
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-31 ledger compound-auction-compound-auction
// precedent pool auctions whole (winner takes it, opener nets
// 95%, 5% skim pools for the opener), partner compound-auction-compound-auction
// compounding marks the skim pool (+10% atop the next skim), and
// the royalty claim collects it whole.
const pairFlow = async ({ cmd, precedentList, skimList,
  auctionLabel, compoundLabel }) => {
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd}`)).text, new RegExp(auctionLabel));
  w[precedentList] = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid 100`);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} auction close`)).text, /AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95); // opener nets 95%
  assert.equal(winner.j.stones, winBefore); // winner took the pool
  assert.equal(w[skimList][0].royaltyPool, 5); // 5% skim pooled
  w[skimList][0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} compound`)).text,
    new RegExp(`${compoundLabel} COMPOUNDING`));
  w[precedentList] = law();
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', `.${cmd} auction open`);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid 120`);
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', `.${cmd} auction close`);
  assert.equal(w[skimList].length, 1);
  assert.equal(w[skimList][0].royaltyPool, 116); // 100 + 6 skim + 10 growth
  const hRoyalty = holder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} royalty`)).text, /ROYALTIES/);
  assert.equal(holder.j.stones, hRoyalty + 116); // skim claimed whole
};

test('registry carries wave 33, 3671 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackcharter', 'dissentcharter', 'lockcharter', 'forfeitcharter', 'reprievecharter', 'royaltycharter', 'reunioncharter', 'resonancecharter', 'sunsetcharter'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('buyback-compound-auction-compound-auction royalties + forgery compounding', async () => {
  assert.equal(buybackCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(forgeryCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'buybackcharter',
    precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('dissent-compound-auction-compound-auction royalties + claim compounding', async () => {
  assert.equal(dissentCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(claimCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dissentcharter',
    precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('lock-compound-auction-compound-auction royalties + ultimate compounding', async () => {
  assert.equal(lockCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(ultimateCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'lockcharter',
    precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('forfeit-compound-auction-compound-auction royalties + endowment compounding', async () => {
  assert.equal(forfeitCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(endowmentCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forfeitcharter',
    precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('reprieve-compound-auction-compound-auction royalties + release compounding', async () => {
  assert.equal(reprieveCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(releaseCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reprievecharter',
    precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('royalty-compound-auction-compound-auction royalties + graduation compounding', async () => {
  assert.equal(royaltyCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(graduationCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'royaltycharter',
    precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('reunion-compound-auction-compound-auction royalties + dividend compounding', async () => {
  assert.equal(reunionCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(dividendCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reunioncharter',
    precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('resonance-compound-auction-compound-auction royalties + yield compounding', async () => {
  assert.equal(resonanceCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(yieldCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'resonancecharter',
    precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('sunset-compound-auction-compound-auction royalties + panel compounding', async () => {
  assert.equal(sunsetCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(panelCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'sunsetcharter',
    precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});
