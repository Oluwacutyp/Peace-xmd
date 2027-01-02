// Novel wave-42 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymandate, claimmandate, ultimatemandate, endowmentmandate, releasemandate, graduationmandate, dividendmandate, yieldmandate, panelmandate.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave42(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 42: forgery mandates, claim mandates, ultimate mandates,
// endowment mandates, release mandates, graduation mandates,
// dividend mandates, yield mandates, panel mandates.
// compound-auction mandate precedents + buyback compounding,
// claim mandate precedents + dissent compounding, ultimate
// mandate precedents + lock compounding, endowment mandate
// precedents + forfeit compounding, release mandate precedents
// + reprieve compounding, graduation mandate precedents +
// royalty compounding, dividend mandate precedents + reunion
// compounding, yield mandate precedents + resonance compounding,
// panel mandate precedents + sunset compounding. All composed
// into wave 1–41 state: the mandate cites the
// wave-40 edict skim pool by 15%), first-in-pair compounding
// marks that edict skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 40
// counters: the plain compound-auction-compound-auction
// decree-mark/decree-law aliases to wave-38 decrees, the
// edict-mark/edict-law aliases to wave-39/40 edicts and the
// wave-41 mandate-law/mandate-mark aliases to first-in-pair
// mandates. Plain 'mandate'/'mandates'/'sectmandate' stay free.

cmd('forgerymandate', 'Provenance forgery-compound-auction-compound-auction mandate precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymandate', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmandatelaw', 'buybackcompoundauctioncompoundauctionmandatemark']);

cmd('claimmandate', 'Precedent claim-compound-auction-compound-auction mandate precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmandate', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'claimCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmandatelaw', 'dissentcompoundauctioncompoundauctionmandatemark']);

cmd('ultimatemandate', 'Raid ultimate-compound-auction-compound-auction mandate precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemandate', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'lockCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmandatelaw', 'lockcompoundauctioncompoundauctionmandatemark']);

cmd('endowmentmandate', 'Regent endowment-compound-auction-compound-auction mandate precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmandate', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmandatelaw', 'forfeitcompoundauctioncompoundauctionmandatemark']);

cmd('releasemandate', 'Stable league release-compound-auction-compound-auction mandate precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemandate', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmandatelaw', 'reprievecompoundauctioncompoundauctionmandatemark']);

cmd('graduationmandate', 'Lineage graduation-compound-auction-compound-auction mandate precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmandate', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmandatelaw', 'royaltycompoundauctioncompoundauctionmandatemark']);

cmd('dividendmandate', 'Pet syndicate dividend-compound-auction-compound-auction mandate precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmandate', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmandatelaw', 'reunioncompoundauctioncompoundauctionmandatemark']);

cmd('yieldmandate', 'Hunter guild hall yield-compound-auction-compound-auction mandate precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmandate', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmandatelaw', 'resonancecompoundauctioncompoundauctionmandatemark']);

cmd('panelmandate', 'Heir-war panel-compound-auction-compound-auction mandate precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmandate', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMandateMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMandateRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MANDATE', precedentCounter: 'panelCompoundAuctionCompoundAuctionMandatePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MANDATE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmandatelaw', 'sunsetcompoundauctioncompoundauctionmandatemark']);
}
