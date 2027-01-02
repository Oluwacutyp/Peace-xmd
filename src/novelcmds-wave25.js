// Novel wave-25 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmark, dissentmark, lockcite, forfeitcite, reprievecite, royaltycite, reunioncite, resonancemark, sunsetcite.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave25(cmd, deps) {
  const { R, attachNovelCard, claimRoyaltyPools, compoundSkimPool, ensureNovel, novelDoor, novelSysInfo, novelSysLore, poolAuction, world, novelCleanPools, novelCounter } = deps;
// ── Wave 25: buyback marks, dissent marks, lock cites, forfeit
// cites, reprieve cites, royalty cites, reunion cites, resonance
// marks, sunset cites.
// Mirror rotation — compound-auction royalties / compounding
// swapped per pair: buyback-compound-auction royalties + forgery
// compounding, dissent-compound-auction royalties + claim
// compounding, lock-compound-auction royalties + ultimate
// compounding, forfeit-compound-auction royalties + endowment
// compounding, reprieve-compound-auction royalties + release
// compounding, royalty-compound-auction royalties + graduation
// compounding, reunion-compound-auction royalties + dividend
// compounding, resonance-compound-auction royalties + yield
// compounding, sunset-compound-auction royalties + panel
// compounding. All composed into wave 1–24 state: the compound-
// precedent pool auctions whole (winner takes it, opener nets
// 95%, 5% skim pools for the opener), partner compounding marks
// the skim pool (+10% growth atop each new skim), and the royalty
// claim collects the skim whole. VIP dormant, gear combat-only
// Shared paired body: compound-auction + compounding mark +
// royalty claim over one skim pool.
const compoundAuctionCmd = (ctx, w, o) => {
  const n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const usage = `.${o.cmdName} [auction open|bid|close|compound|royalty|info]`;
  const bad = novelDoor(ctx, usage,
    { auction: 3, compound: 1, grow: 1, mark: 1, royalty: 1, claim: 1, info: 1 });
  if (bad) return bad;
  if (sub === 'info') return novelSysInfo(o);
  w[o.skimList] = novelCleanPools(w[o.skimList] ?? []);
  w[o.precedentList] = novelCleanPools(w[o.precedentList] ?? []);
  novelCounter(n, o.auctionCounter); novelCounter(n, o.compoundCounter);
  novelCounter(n, o.royaltyCounter); novelCounter(n, 'fame');
  if (sub === 'auction')
    return poolAuction(ctx, w, { cmdName: o.cmdName, icon: o.icon,
      label: o.auctionLabel, list: w[o.precedentList],
      ownerKey: 'holder', ownerNameKey: 'holderName',
      ownerLabel: o.ownerLabel || 'compound-precedent holder',
      counter: o.auctionCounter, skimPools: w[o.skimList] });
  if (sub === 'compound' || sub === 'grow' || sub === 'mark')
    return compoundSkimPool(ctx, { list: w[o.skimList],
      counter: o.compoundCounter, label: o.compoundLabel,
      icon: o.icon,
      emptyMsg: `${o.icon} ${o.compoundLabel} compounding marks your own ${o.auctionLabel.toLowerCase()} skim pool. An auction close writes one: .${o.cmdName} auction close`,
      source: `.${o.cmdName} auction close`,
      claimCmd: `.${o.cmdName} royalty`,
      buttons: [`.${o.cmdName} royalty`, `.${o.cmdName} auction open`] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: o.auctionLabel,
      counter: o.royaltyCounter, icon: o.icon,
      pools: [{ list: w[o.skimList], ownerKey: 'holder',
        ownerNameKey: 'holderName' }],
      emptyMsg: `${o.icon} No ${o.auctionLabel.toLowerCase()} royalties wait in your name. ${o.royaltySource || 'Compound auctions'} skim 5% for the opener (.${o.cmdName} auction close).`,
      note: `5% ${o.auctionLabel.toLowerCase()} skim, compounded where marked`,
      buttons: [`.${o.cmdName} compound`, `.${o.cmdName} auction open`] });
  const lore = novelSysLore(o);
  return attachNovelCard(R(`${o.icon} *${o.title}* — compound auctions opened by you ${n[o.auctionCounter]} · skim pools compounded by you ${n[o.compoundCounter]} · royalties collected ${n[o.royaltyCounter]} stones · ${o.recordLabel || 'compound precedents'} on record ${w[o.precedentList].length}\n` +
    `Auction your ${o.poolPhrase || 'compound-precedent pool'}: .${o.cmdName} auction open · compound your skim pool: .${o.cmdName} compound · claim royalties: .${o.cmdName} royalty\n🎙️ ${lore.story}`,
    [`.${o.cmdName} auction open`, `.${o.cmdName} compound`,
     { label: '🎨 Photoreal art', id: lore.art }]), o.title || o.cmdName, o.cmdName);
};

cmd('buybackmark', 'Provenance buyback-compound-auction royalties + forgery compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'buybackmark', icon: '👑🏺🔨📜💎📈', title: 'BUYBACK-COMPOUND-AUCTION ROYALTIES / FORGERY COMPOUNDING',
  precedentList: 'buybackCompoundPrecedents', auctionLabel: 'BUYBACK-COMPOUND-AUCTION',
  auctionCounter: 'buybackCompoundAuctions',
  skimList: 'buybackCompoundAuctionRoyaltyPools',
  compoundLabel: 'FORGERY-COMPOUND', compoundCounter: 'forgeryCompoundMarks',
  royaltyCounter: 'buybackCompoundAuctionRoyalties' }),
  ['buybackcompoundauction', 'forgerycompoundmark']);

cmd('dissentmark', 'Precedent dissent-compound-auction royalties + claim compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'dissentmark', icon: '👑⚖️🔨⛓️💎📈', title: 'DISSENT-COMPOUND-AUCTION ROYALTIES / CLAIM COMPOUNDING',
  precedentList: 'dissentCompoundPrecedents', auctionLabel: 'DISSENT-COMPOUND-AUCTION',
  auctionCounter: 'dissentCompoundAuctions',
  skimList: 'dissentCompoundAuctionRoyaltyPools',
  compoundLabel: 'CLAIM-COMPOUND', compoundCounter: 'claimCompoundMarks',
  royaltyCounter: 'dissentCompoundAuctionRoyalties' }),
  ['dissentcompoundauction', 'claimcompoundmark']);

cmd('lockcite', 'Raid lock-compound-auction royalties + ultimate compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'lockcite', icon: '🏷️🌕🔒🔨📜💎', title: 'LOCK-COMPOUND-AUCTION ROYALTIES / ULTIMATE COMPOUNDING',
  precedentList: 'lockCompoundPrecedents', auctionLabel: 'LOCK-COMPOUND-AUCTION',
  auctionCounter: 'lockCompoundAuctions',
  skimList: 'lockCompoundAuctionRoyaltyPools',
  compoundLabel: 'ULTIMATE-COMPOUND', compoundCounter: 'ultimateCompoundMarks',
  royaltyCounter: 'lockCompoundAuctionRoyalties' }),
  ['lockcompoundauction', 'ultimatecompoundmark']);

cmd('forfeitcite', 'Regent forfeit-compound-auction royalties + endowment compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'forfeitcite', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION ROYALTIES / ENDOWMENT COMPOUNDING',
  precedentList: 'forfeitCompoundPrecedents', auctionLabel: 'FORFEIT-COMPOUND-AUCTION',
  auctionCounter: 'forfeitCompoundAuctions',
  skimList: 'forfeitCompoundAuctionRoyaltyPools',
  compoundLabel: 'ENDOWMENT-COMPOUND', compoundCounter: 'endowmentCompoundMarks',
  royaltyCounter: 'forfeitCompoundAuctionRoyalties' }),
  ['forfeitcompoundauction', 'endowmentcompoundmark']);

cmd('reprievecite', 'Stable league reprieve-compound-auction royalties + release compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'reprievecite', icon: '🐎⬆️🕊️🔨💎📜', title: 'REPRIEVE-COMPOUND-AUCTION ROYALTIES / RELEASE COMPOUNDING',
  precedentList: 'reprieveCompoundPrecedents', auctionLabel: 'REPRIEVE-COMPOUND-AUCTION',
  auctionCounter: 'reprieveCompoundAuctions',
  skimList: 'reprieveCompoundAuctionRoyaltyPools',
  compoundLabel: 'RELEASE-COMPOUND', compoundCounter: 'releaseCompoundMarks',
  royaltyCounter: 'reprieveCompoundAuctionRoyalties' }),
  ['reprievecompoundauction', 'releasecompoundmark']);

cmd('royaltycite', 'Patent royalty-compound-auction royalties + graduation compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'royaltycite', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION ROYALTIES / GRADUATION COMPOUNDING',
  precedentList: 'royaltyCompoundPrecedents', auctionLabel: 'ROYALTY-COMPOUND-AUCTION',
  auctionCounter: 'royaltyCompoundAuctions',
  skimList: 'royaltyCompoundAuctionRoyaltyPools',
  compoundLabel: 'GRADUATION-COMPOUND', compoundCounter: 'graduationCompoundMarks',
  royaltyCounter: 'royaltyCompoundAuctionRoyalties' }),
  ['royaltycompoundauction', 'graduationcompoundmark']);

cmd('reunioncite', 'Pet syndicate reunion-compound-auction royalties + dividend compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'reunioncite', icon: '🐾🤝↩️🔨💎📈', title: 'REUNION-COMPOUND-AUCTION ROYALTIES / DIVIDEND COMPOUNDING',
  precedentList: 'reunionCompoundPrecedents', auctionLabel: 'REUNION-COMPOUND-AUCTION',
  auctionCounter: 'reunionCompoundAuctions',
  skimList: 'reunionCompoundAuctionRoyaltyPools',
  compoundLabel: 'DIVIDEND-COMPOUND', compoundCounter: 'dividendCompoundMarks',
  royaltyCounter: 'reunionCompoundAuctionRoyalties' }),
  ['reunioncompoundauction', 'dividendcompoundmark']);

cmd('resonancemark', 'Hunter guild hall resonance-compound-auction royalties + yield compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'resonancemark', icon: '🎯🏛️👑🎼🔔🔨', title: 'RESONANCE-COMPOUND-AUCTION ROYALTIES / YIELD COMPOUNDING',
  precedentList: 'resonanceCompoundPrecedents', auctionLabel: 'RESONANCE-COMPOUND-AUCTION',
  auctionCounter: 'resonanceCompoundAuctions',
  skimList: 'resonanceCompoundAuctionRoyaltyPools',
  compoundLabel: 'YIELD-COMPOUND', compoundCounter: 'yieldCompoundMarks',
  royaltyCounter: 'resonanceCompoundAuctionRoyalties' }),
  ['resonancecompoundauction', 'yieldcompoundmark']);

cmd('sunsetcite', 'Heir-war sunset-compound-auction royalties + panel compounding', ctx => compoundAuctionCmd(ctx, world(ctx), {
  cmdName: 'sunsetcite', icon: '👑🌑🕊️🌇🔨💎', title: 'SUNSET-COMPOUND-AUCTION ROYALTIES / PANEL COMPOUNDING',
  precedentList: 'sunsetCompoundPrecedents', auctionLabel: 'SUNSET-COMPOUND-AUCTION',
  auctionCounter: 'sunsetCompoundAuctions',
  skimList: 'sunsetCompoundAuctionRoyaltyPools',
  compoundLabel: 'PANEL-COMPOUND', compoundCounter: 'panelCompoundMarks',
  royaltyCounter: 'sunsetCompoundAuctionRoyalties' }),
  ['sunsetcompoundauction', 'panelcompoundmark']);
  return { compoundAuctionCmd };
}
