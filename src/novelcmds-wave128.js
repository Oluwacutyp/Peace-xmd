// Novel wave-128 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycasemate, claimcasemate, ultimatecasemate, endowmentcasemate, releasecasemate, graduationcasemate, dividendcasemate, yieldcasemate, panelcasemate.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave128(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 128: forgery casemates, claim casemates, ultimate
// casemates, endowment casemates, release casemates, graduation
// casemates, dividend casemates, yield casemates, panel casemates.
// compound-auction casemate precedents + buyback compounding,
// claim casemate precedents + dissent compounding, ultimate
// casemate precedents + lock compounding, endowment casemate
// precedents + forfeit compounding, release casemate precedents
// + reprieve compounding, graduation casemate precedents +
// royalty compounding, dividend casemate precedents + reunion
// compounding, yield casemate precedents + resonance
// compounding, panel casemate precedents + sunset compounding.
// All composed into wave 1–127 state: the casemate cites the
// wave-126 ravelin skim pool by 15%), first-in-pair compounding
// marks that ravelin skim pool (+10% growth atop each new
// wave-126 ravelin skim pools. Casemate-suffixed law/mark aliases
// and counters complement wave 127's first-in-pair half: the
// the ledger/charter/writ/decree/edict/
// route to the older commands. Casemate-family names complement
// wave 127's first-in-pair half (plain 'tablet' already

cmd('forgerycasemate', 'Provenance forgery-compound-auction-compound-auction casemate precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycasemate', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncasematelaw', 'buybackcompoundauctioncompoundauctioncasematemark']);

cmd('claimcasemate', 'Precedent claim-compound-auction-compound-auction casemate precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcasemate', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'claimCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncasematelaw', 'dissentcompoundauctioncompoundauctioncasematemark']);

cmd('ultimatecasemate', 'Raid ultimate-compound-auction-compound-auction casemate precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecasemate', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'lockCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncasematelaw', 'lockcompoundauctioncompoundauctioncasematemark']);

cmd('endowmentcasemate', 'Regent endowment-compound-auction-compound-auction casemate precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcasemate', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncasematelaw', 'forfeitcompoundauctioncompoundauctioncasematemark']);

cmd('releasecasemate', 'Stable league release-compound-auction-compound-auction casemate precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecasemate', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncasematelaw', 'reprievecompoundauctioncompoundauctioncasematemark']);

cmd('graduationcasemate', 'Lineage graduation-compound-auction-compound-auction casemate precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcasemate', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncasematelaw', 'royaltycompoundauctioncompoundauctioncasematemark']);

cmd('dividendcasemate', 'Pet syndicate dividend-compound-auction-compound-auction casemate precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcasemate', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncasematelaw', 'reunioncompoundauctioncompoundauctioncasematemark']);

cmd('yieldcasemate', 'Hunter guild hall yield-compound-auction-compound-auction casemate precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcasemate', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncasematelaw', 'resonancecompoundauctioncompoundauctioncasematemark']);

cmd('panelcasemate', 'Heir-war panel-compound-auction-compound-auction casemate precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcasemate', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'panelCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncasematelaw', 'sunsetcompoundauctioncompoundauctioncasematemark']);
}
