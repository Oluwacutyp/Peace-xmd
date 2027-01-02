// Novel wave-96 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryrath, claimrath, ultimaterath, endowmentrath, releaserath, graduationrath, dividendrath, yieldrath, panelrath.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave96(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 96: forgery raths, claim raths, ultimate
// raths, endowment raths, release raths, graduation
// raths, dividend raths, yield raths, panel raths.
// compound-auction rath precedents + buyback compounding,
// claim rath precedents + dissent compounding, ultimate
// rath precedents + lock compounding, endowment rath
// precedents + forfeit compounding, release rath precedents
// + reprieve compounding, graduation rath precedents +
// royalty compounding, dividend rath precedents + reunion
// compounding, yield rath precedents + resonance
// compounding, panel rath precedents + sunset compounding.
// All composed into wave 1–95 state: the rath cites the
// wave-94 dun skim pool by 15%), first-in-pair compounding
// marks that dun skim pool (+10% growth atop each new
// wave 94 dun skim pools. Rath-suffixed law/mark aliases
// and counters complement wave 95's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun law/mark aliases already
// in the registry before wave 95 (plain 'tablet' already

cmd('forgeryrath', 'Provenance forgery-compound-auction-compound-auction rath precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryrath', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'buybackCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionrathlaw', 'buybackcompoundauctioncompoundauctionrathmark']);

cmd('claimrath', 'Precedent claim-compound-auction-compound-auction rath precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimrath', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'dissentCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'claimCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionrathlaw', 'dissentcompoundauctioncompoundauctionrathmark']);

cmd('ultimaterath', 'Raid ultimate-compound-auction-compound-auction rath precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimaterath', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'lockCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionrathlaw', 'lockcompoundauctioncompoundauctionrathmark']);

cmd('endowmentrath', 'Regent endowment-compound-auction-compound-auction rath precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentrath', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionrathlaw', 'forfeitcompoundauctioncompoundauctionrathmark']);

cmd('releaserath', 'Stable league release-compound-auction-compound-auction rath precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaserath', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'releaseCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionrathlaw', 'reprievecompoundauctioncompoundauctionrathmark']);

cmd('graduationrath', 'Lineage graduation-compound-auction-compound-auction rath precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationrath', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'graduationCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionrathlaw', 'royaltycompoundauctioncompoundauctionrathmark']);

cmd('dividendrath', 'Pet syndicate dividend-compound-auction-compound-auction rath precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendrath', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'reunionCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'dividendCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionrathlaw', 'reunioncompoundauctioncompoundauctionrathmark']);

cmd('yieldrath', 'Hunter guild hall yield-compound-auction-compound-auction rath precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldrath', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'yieldCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionrathlaw', 'resonancecompoundauctioncompoundauctionrathmark']);

cmd('panelrath', 'Heir-war panel-compound-auction-compound-auction rath precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelrath', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionRathMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionRathRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RATH', precedentCounter: 'panelCompoundAuctionCompoundAuctionRathPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_RATH_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionrathlaw', 'sunsetcompoundauctioncompoundauctionrathmark']);
}
