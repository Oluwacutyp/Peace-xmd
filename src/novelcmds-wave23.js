// Novel wave-23 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymark, dissentcite, lockmark, forfeitmark, reprievemark, royaltymark, reunionmark, resonancecite, sunsetmark.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave23(cmd, deps) {
  const { BUYBACK_COMPOUND_PRECEDENT_ROYALTY, DISSENT_COMPOUND_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_PRECEDENT_ROYALTY, PANEL_COMPOUND_PRECEDENT_ROYALTY, R, RELEASE_COMPOUND_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_PRECEDENT_ROYALTY, attachNovelCard, citeClaimPrecedent, claimRoyaltyPools, compoundSkimPool, ensureNovel, novelDoor, novelSysInfo, novelSysLore, world, novelCleanPools, novelCounter } = deps;
// ── Wave 23: forgery marks, dissent cites, lock marks, forfeit
// marks, reprieve marks, royalty marks, reunion marks, resonance
// cites, sunset marks.
// Forgery-auction compounding + buyback-compound precedents,
// dissent-compound precedents + claim-auction compounding, lock-
// auction royalties + ultimate-compound precedents, forfeit-
// auction royalties + endowment-compound precedents, reprieve-
// auction royalties + release-compound precedents, royalty-
// auction compounding + graduation-compound precedents, reunion-
// auction compounding + dividend-compound precedents, resonance-
// compound precedents + yield-auction compounding, sunset-auction
// compounding + panel-compound precedents. All composed into
// wave 1–22 state. VIP dormant, gear combat-only (races/raids/
// Shared paired body: compound marks the skim pool, precedent
// cite deepens the next royalty claim (+15%, holder paid 5), and
// the royalty claim collects skim + citations and writes law.
const compoundPrecedentCmd = (ctx, w, o) => {
  const n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const usage = `.${o.cmdName} [compound|precedent cite|royalty|info]`;
  const bad = novelDoor(ctx, usage,
    { compound: 1, grow: 1, mark: 1, precedent: 2, cite: 1, royalty: 1, claim: 1, info: 1 });
  if (bad) return bad;
  if (sub === 'info') return novelSysInfo(o);
  w[o.skimList] = novelCleanPools(w[o.skimList] ?? []);
  w[o.precedentList] = novelCleanPools(w[o.precedentList] ?? []);
  novelCounter(n, o.compoundCounter); novelCounter(n, o.royaltyCounter);
  novelCounter(n, o.precedentCounter); novelCounter(n, 'fame');
  if (sub === 'compound' || sub === 'grow' || sub === 'mark')
    return compoundSkimPool(ctx, { list: w[o.skimList],
      counter: o.compoundCounter, label: o.compoundLabel,
      icon: o.icon,
      emptyMsg: `${o.icon} ${o.compoundLabel} compounding marks your own ${o.skimLabel.toLowerCase()} skim pool. An auction close writes one: ${o.source}`,
      source: o.source, claimCmd: `.${o.cmdName} royalty`,
      buttons: [`.${o.cmdName} royalty`, `.${o.cmdName} precedent cite`] });
  if (sub === 'precedent' || sub === 'cite')
    return citeClaimPrecedent(ctx, { list: w[o.precedentList],
      royalty: o.precedentRoyalty, label: o.precedentLabel,
      holderNameKey: 'holderName',
      flag: o.citedFlag || `${o.precedentCounter}Cited`,
      counter: o.precedentCounter, icon: o.icon,
      emptyMsg: `${o.icon} No ${o.precedentLabel.toLowerCase()} precedent stands to cite. A ${o.skimLabel.toLowerCase()} royalty claim writes one: .${o.cmdName} royalty`,
      standing: w[o.skimList].some(x => (x.royaltyPool || 0) > 0
        && (x.holder === ctx.from || x.holderName === ctx.u.name)),
      standingMsg: `${o.icon} Precedent citation deepens a standing ${o.skimLabel.toLowerCase()} skim claim. An auction close writes one: ${o.source}`,
      effect: `Your next ${o.skimLabel.toLowerCase()} royalty claim pays a further 15% (.${o.cmdName} royalty composes the citation)`,
      buttons: [`.${o.cmdName} royalty`, `.${o.cmdName} compound`] });
  if (sub === 'royalty' || sub === 'claim')
    return claimRoyaltyPools(ctx, w, { label: o.skimLabel,
      counter: o.royaltyCounter, icon: o.icon,
      pools: [
        { list: w[o.skimList], ownerKey: 'holder',
          ownerNameKey: 'holderName' },
        { list: w[o.precedentList], ownerKey: 'holder',
          ownerNameKey: 'holderName' }],
      citedFlag: o.citedFlag || `${o.precedentCounter}Cited`,
      writeList: w[o.precedentList],
      emptyMsg: `${o.icon} No ${o.skimLabel.toLowerCase()} or ${o.precedentLabel.toLowerCase()} royalties wait in your name. Auctions skim 5% for the opener (${o.source}); citations pay ${o.precedentRoyalty} each (.${o.cmdName} precedent cite).`,
      note: `5% ${o.skimLabel.toLowerCase()} skim, compounded where marked, + ${o.precedentLabel.toLowerCase()} citations`,
      buttons: [`.${o.cmdName} compound`, `.${o.cmdName} precedent cite`] });
  const lore = novelSysLore(o);
  return attachNovelCard(R(`${o.icon} *${o.title}* — skim pools compounded by you ${n[o.compoundCounter]} · royalties collected ${n[o.royaltyCounter]} stones · ${o.precedentLabel.toLowerCase()} precedents on record ${w[o.precedentList].length} · cited by you ${n[o.precedentCounter]}\n` +
    `Compound your skim pool: .${o.cmdName} compound · cite ${o.precedentLabel.toLowerCase()} precedent (+15% claim): .${o.cmdName} precedent cite · claim royalties: .${o.cmdName} royalty\n🎙️ ${lore.story}`,
    [`.${o.cmdName} compound`, `.${o.cmdName} precedent cite`,
     { label: '🎨 Photoreal art', id: lore.art }]), o.title || o.cmdName, o.cmdName);
};

cmd('forgerymark', 'Provenance forgery-auction compounding + buyback-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymark', icon: '👑🏺📜💎📈🔨', title: 'FORGERY-AUCTION COMPOUNDING / BUYBACK-COMPOUND PRECEDENTS',
  skimList: 'forgeryAuctionRoyaltyPools', skimLabel: 'FORGERY-AUCTION',
  compoundLabel: 'FORGERY-AUCTION', compoundCounter: 'forgeryAuctionCompounds',
  royaltyCounter: 'forgeryAuctionRoyalties', precedentList: 'buybackCompoundPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND', precedentCounter: 'buybackCompoundPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_PRECEDENT_ROYALTY, source: '.buybackbid auction close' }),
  ['forgeryauctioncompound', 'buybackcompoundlaw']);

cmd('dissentcite', 'Precedent dissent-compound precedents + claim-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcite', icon: '👑⚖️⛓️📈💎📜', title: 'DISSENT-COMPOUND PRECEDENTS / CLAIM-AUCTION COMPOUNDING',
  skimList: 'claimAuctionRoyaltyPools', skimLabel: 'CLAIM-AUCTION',
  compoundLabel: 'CLAIM-AUCTION', compoundCounter: 'claimAuctionCompounds',
  royaltyCounter: 'claimAuctionRoyalties', precedentList: 'dissentCompoundPrecedents',
  precedentLabel: 'DISSENT-COMPOUND', precedentCounter: 'dissentCompoundPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_PRECEDENT_ROYALTY, source: '.dissentbid auction close' }),
  ['dissentcompoundlaw', 'claimauctioncompound']);

cmd('lockmark', 'Raid lock-auction royalties + ultimate-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmark', icon: '🏷️🌕🔒💥📜💎', title: 'LOCK-AUCTION ROYALTIES / ULTIMATE-COMPOUND PRECEDENTS',
  skimList: 'lockAuctionRoyaltyPools', skimLabel: 'LOCK-AUCTION',
  compoundLabel: 'LOCK-AUCTION', compoundCounter: 'lockAuctionCompounds',
  royaltyCounter: 'lockAuctionRoyalties', precedentList: 'ultimateCompoundPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND', precedentCounter: 'ultimateCompoundPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_PRECEDENT_ROYALTY, source: '.ultimatebid auction close' }),
  ['lockauctionroyalty', 'ultimatecompoundlaw']);

cmd('forfeitmark', 'Regent forfeit-auction royalties + endowment-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmark', icon: '🏛️👑⚖️📜💎🔨', title: 'FORFEIT-AUCTION ROYALTIES / ENDOWMENT-COMPOUND PRECEDENTS',
  skimList: 'forfeitAuctionRoyaltyPools', skimLabel: 'FORFEIT-AUCTION',
  compoundLabel: 'FORFEIT-AUCTION', compoundCounter: 'forfeitAuctionCompounds',
  royaltyCounter: 'forfeitAuctionRoyalties', precedentList: 'endowmentCompoundPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND', precedentCounter: 'endowmentCompoundPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_PRECEDENT_ROYALTY, source: '.endowmentbid auction close' }),
  ['forfeitauctionroyalty', 'endowmentcompoundlaw']);

cmd('reprievemark', 'Stable league reprieve-auction royalties + release-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemark', icon: '🐎⬆️🕊️💎🤝🔨', title: 'REPRIEVE-AUCTION ROYALTIES / RELEASE-COMPOUND PRECEDENTS',
  skimList: 'releaseAuctionRoyaltyPools', skimLabel: 'REPRIEVE-AUCTION',
  compoundLabel: 'REPRIEVE-AUCTION', compoundCounter: 'reprieveAuctionCompounds',
  royaltyCounter: 'reprieveAuctionRoyalties', precedentList: 'releaseCompoundPrecedents',
  precedentLabel: 'RELEASE-COMPOUND', precedentCounter: 'releaseCompoundPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_PRECEDENT_ROYALTY, source: '.reprievelaw auction close' }),
  ['reprieveauctionroyalty', 'releasecompoundlaw']);

cmd('royaltymark', 'Patent royalty-auction compounding + graduation-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymark', icon: '☠️📜⚖️💎📈🔨', title: 'ROYALTY-AUCTION COMPOUNDING / GRADUATION-COMPOUND PRECEDENTS',
  skimList: 'royaltyAuctionRoyaltyPools', skimLabel: 'ROYALTY-AUCTION',
  compoundLabel: 'ROYALTY-AUCTION', compoundCounter: 'royaltyAuctionCompounds',
  royaltyCounter: 'royaltyAuctionRoyalties', precedentList: 'graduationCompoundPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND', precedentCounter: 'graduationCompoundPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_PRECEDENT_ROYALTY, source: '.graduationbid auction close' }),
  ['royaltyauctioncompound', 'graduationcompoundlaw']);

cmd('reunionmark', 'Pet syndicate reunion-auction compounding + dividend-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmark', icon: '🐾🤝↩️🔨💎📈', title: 'REUNION-AUCTION COMPOUNDING / DIVIDEND-COMPOUND PRECEDENTS',
  skimList: 'reunionAuctionRoyaltyPools', skimLabel: 'REUNION-AUCTION',
  compoundLabel: 'REUNION-AUCTION', compoundCounter: 'reunionAuctionCompounds',
  royaltyCounter: 'reunionAuctionRoyalties', precedentList: 'dividendCompoundPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND', precedentCounter: 'dividendCompoundPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_PRECEDENT_ROYALTY, source: '.dividendbid auction close / .reunionyield auction close' }),
  ['reunionauctioncompound', 'dividendcompoundlaw']);

cmd('resonancecite', 'Hunter guild hall resonance-compound precedents + yield-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecite', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND PRECEDENTS / YIELD-AUCTION COMPOUNDING',
  skimList: 'yieldAuctionRoyaltyPools', skimLabel: 'YIELD-AUCTION',
  compoundLabel: 'YIELD-AUCTION', compoundCounter: 'yieldAuctionCompounds',
  royaltyCounter: 'yieldAuctionRoyalties', precedentList: 'resonanceCompoundPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND', precedentCounter: 'resonanceCompoundPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_PRECEDENT_ROYALTY, source: '.yieldlaw auction close' }),
  ['resonancecompoundlaw', 'yieldauctioncompound']);

cmd('sunsetmark', 'Heir-war sunset-auction compounding + panel-compound precedents', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmark', icon: '👑🌑🕊️🌇📜💎', title: 'SUNSET-AUCTION COMPOUNDING / PANEL-COMPOUND PRECEDENTS',
  skimList: 'sunsetAuctionRoyaltyPools', skimLabel: 'SUNSET-AUCTION',
  compoundLabel: 'SUNSET-AUCTION', compoundCounter: 'sunsetAuctionCompounds',
  royaltyCounter: 'sunsetAuctionRoyalties', precedentList: 'panelCompoundPrecedents',
  precedentLabel: 'PANEL-COMPOUND', precedentCounter: 'panelCompoundPrecedents',
  precedentRoyalty: PANEL_COMPOUND_PRECEDENT_ROYALTY, source: '.sunsetbid auction close' }),
  ['sunsetauctioncompound', 'panelcompoundlaw']);
  return { compoundPrecedentCmd };
}
