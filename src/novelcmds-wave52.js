// Novel wave-52 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytome, claimtome, ultimatetome, endowmenttome, releasetome, graduationtome, dividendtome, yieldtome, paneltome.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave52(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 52: forgery tomes, claim tomes, ultimate tomes,
// endowment tomes, release tomes, graduation tomes, dividend
// tomes, yield tomes, panel tomes.
// compound-auction tome precedents + buyback compounding,
// claim tome precedents + dissent compounding, ultimate tome
// precedents + lock compounding, endowment tome precedents
// + forfeit compounding, release tome precedents + reprieve
// compounding, graduation tome precedents + royalty
// compounding, dividend tome precedents + reunion
// compounding, yield tome precedents + resonance compounding,
// panel tome precedents + sunset compounding. All composed
// into wave 1–51 state: the tome cites the
// wave-50 codex skim pool by 15%), first-in-pair compounding
// marks that codex skim pool (+10% growth atop each new
// wave 50 codex skim pools. Tome-suffixed mark/law aliases
// the canon-mark/canon-law aliases to wave-47/48 canons, the
// codex-mark/codex-law aliases to wave-49/50 codexes and the
// tome-mark/tome-law aliases to wave-51 tomes. Plain
// 'tome'/'tomes'/'secttome' stay free.

cmd('forgerytome', 'Provenance forgery-compound-auction-compound-auction tome precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytome', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontomelaw', 'buybackcompoundauctioncompoundauctiontomemark']);

cmd('claimtome', 'Precedent claim-compound-auction-compound-auction tome precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtome', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'claimCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontomelaw', 'dissentcompoundauctioncompoundauctiontomemark']);

cmd('ultimatetome', 'Raid ultimate-compound-auction-compound-auction tome precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetome', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'lockCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontomelaw', 'lockcompoundauctioncompoundauctiontomemark']);

cmd('endowmenttome', 'Regent endowment-compound-auction-compound-auction tome precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttome', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontomelaw', 'forfeitcompoundauctioncompoundauctiontomemark']);

cmd('releasetome', 'Stable league release-compound-auction-compound-auction tome precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetome', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontomelaw', 'reprievecompoundauctioncompoundauctiontomemark']);

cmd('graduationtome', 'Lineage graduation-compound-auction-compound-auction tome precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtome', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontomelaw', 'royaltycompoundauctioncompoundauctiontomemark']);

cmd('dividendtome', 'Pet syndicate dividend-compound-auction-compound-auction tome precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtome', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontomelaw', 'reunioncompoundauctioncompoundauctiontomemark']);

cmd('yieldtome', 'Hunter guild hall yield-compound-auction-compound-auction tome precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtome', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontomelaw', 'resonancecompoundauctioncompoundauctiontomemark']);

cmd('paneltome', 'Heir-war panel-compound-auction-compound-auction tome precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltome', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTomeMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTomeRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOME', precedentCounter: 'panelCompoundAuctionCompoundAuctionTomePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TOME_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontomelaw', 'sunsetcompoundauctioncompoundauctiontomemark']);
}
