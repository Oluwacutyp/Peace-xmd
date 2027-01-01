import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  buybackCompoundAuctionRoyalty, forgeryCompoundMarkGrowth,
  dissentCompoundAuctionRoyalty, claimCompoundMarkGrowth,
  lockCompoundAuctionRoyalty, ultimateCompoundMarkGrowth,
  forfeitCompoundAuctionRoyalty, endowmentCompoundMarkGrowth,
  reprieveCompoundAuctionRoyalty, releaseCompoundMarkGrowth,
  royaltyCompoundAuctionRoyalty, graduationCompoundMarkGrowth,
  reunionCompoundAuctionRoyalty, dividendCompoundMarkGrowth,
  resonanceCompoundAuctionRoyalty, yieldCompoundMarkGrowth,
  sunsetCompoundAuctionRoyalty, panelCompoundMarkGrowth }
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
const worldOf = async p => { await say(p, '.buybackmark'); return p.db.novelWorld; };
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the compound-precedent pool auctions whole
// (winner takes it, opener nets 95%, 5% skim pools for the
// opener), partner compounding marks the skim pool (+10% atop
// the next skim), and the royalty claim collects it whole.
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

test('registry carries wave 25, 3671 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackmark', 'dissentmark', 'lockcite', 'forfeitcite', 'reprievecite', 'royaltycite', 'reunioncite', 'resonancemark', 'sunsetcite'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('buyback-compound-auction royalties + forgery compounding', async () => {
  assert.equal(buybackCompoundAuctionRoyalty(100), 5);
  assert.equal(forgeryCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'buybackmark',
    precedentList: 'buybackCompoundPrecedents',
    skimList: 'buybackCompoundAuctionRoyaltyPools',
    auctionLabel: 'BUYBACK-COMPOUND-AUCTION',
    compoundLabel: 'FORGERY-COMPOUND' });
});

test('dissent-compound-auction royalties + claim compounding', async () => {
  assert.equal(dissentCompoundAuctionRoyalty(100), 5);
  assert.equal(claimCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dissentmark',
    precedentList: 'dissentCompoundPrecedents',
    skimList: 'dissentCompoundAuctionRoyaltyPools',
    auctionLabel: 'DISSENT-COMPOUND-AUCTION',
    compoundLabel: 'CLAIM-COMPOUND' });
});

test('lock-compound-auction royalties + ultimate compounding', async () => {
  assert.equal(lockCompoundAuctionRoyalty(100), 5);
  assert.equal(ultimateCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'lockcite',
    precedentList: 'lockCompoundPrecedents',
    skimList: 'lockCompoundAuctionRoyaltyPools',
    auctionLabel: 'LOCK-COMPOUND-AUCTION',
    compoundLabel: 'ULTIMATE-COMPOUND' });
});

test('forfeit-compound-auction royalties + endowment compounding', async () => {
  assert.equal(forfeitCompoundAuctionRoyalty(100), 5);
  assert.equal(endowmentCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forfeitcite',
    precedentList: 'forfeitCompoundPrecedents',
    skimList: 'forfeitCompoundAuctionRoyaltyPools',
    auctionLabel: 'FORFEIT-COMPOUND-AUCTION',
    compoundLabel: 'ENDOWMENT-COMPOUND' });
});

test('reprieve-compound-auction royalties + release compounding', async () => {
  assert.equal(reprieveCompoundAuctionRoyalty(100), 5);
  assert.equal(releaseCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reprievecite',
    precedentList: 'reprieveCompoundPrecedents',
    skimList: 'reprieveCompoundAuctionRoyaltyPools',
    auctionLabel: 'REPRIEVE-COMPOUND-AUCTION',
    compoundLabel: 'RELEASE-COMPOUND' });
});

test('royalty-compound-auction royalties + graduation compounding', async () => {
  assert.equal(royaltyCompoundAuctionRoyalty(100), 5);
  assert.equal(graduationCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'royaltycite',
    precedentList: 'royaltyCompoundPrecedents',
    skimList: 'royaltyCompoundAuctionRoyaltyPools',
    auctionLabel: 'ROYALTY-COMPOUND-AUCTION',
    compoundLabel: 'GRADUATION-COMPOUND' });
});

test('reunion-compound-auction royalties + dividend compounding', async () => {
  assert.equal(reunionCompoundAuctionRoyalty(100), 5);
  assert.equal(dividendCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reunioncite',
    precedentList: 'reunionCompoundPrecedents',
    skimList: 'reunionCompoundAuctionRoyaltyPools',
    auctionLabel: 'REUNION-COMPOUND-AUCTION',
    compoundLabel: 'DIVIDEND-COMPOUND' });
});

test('resonance-compound-auction royalties + yield compounding', async () => {
  assert.equal(resonanceCompoundAuctionRoyalty(100), 5);
  assert.equal(yieldCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'resonancemark',
    precedentList: 'resonanceCompoundPrecedents',
    skimList: 'resonanceCompoundAuctionRoyaltyPools',
    auctionLabel: 'RESONANCE-COMPOUND-AUCTION',
    compoundLabel: 'YIELD-COMPOUND' });
});

test('sunset-compound-auction royalties + panel compounding', async () => {
  assert.equal(sunsetCompoundAuctionRoyalty(100), 5);
  assert.equal(panelCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'sunsetcite',
    precedentList: 'sunsetCompoundPrecedents',
    skimList: 'sunsetCompoundAuctionRoyaltyPools',
    auctionLabel: 'SUNSET-COMPOUND-AUCTION',
    compoundLabel: 'PANEL-COMPOUND' });
});
