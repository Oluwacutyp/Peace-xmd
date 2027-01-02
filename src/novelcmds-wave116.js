// Novel wave-116 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycrenellation, claimcrenellation, ultimatecrenellation, endowmentcrenellation, releasecrenellation, graduationcrenellation, dividendcrenellation, yieldcrenellation, panelcrenellation.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave116(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 116: forgery crenellations, claim crenellations, ultimate
// crenellations, endowment crenellations, release crenellations,
// graduation crenellations, dividend crenellations, yield crenellations,
// panel crenellations.
// compound-auction crenellation precedents + buyback compounding,
// claim crenellation precedents + dissent compounding, ultimate
// crenellation precedents + lock compounding, endowment crenellation
// precedents + forfeit compounding, release crenellation precedents
// + reprieve compounding, graduation crenellation precedents +
// royalty compounding, dividend crenellation precedents + reunion
// compounding, yield crenellation precedents + resonance
// compounding, panel crenellation precedents + sunset compounding.
// All composed into wave 1–115 state: the crenellation cites the
// wave-114 battlement skim pool by 15%), first-in-pair compounding
// marks that battlement skim pool (+10% growth atop each new
// wave 114 battlement skim pools. Crenellation-suffixed law/mark aliases
// and counters complement wave 115's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation law/mark aliases already
// route to the older commands. Crenellation-family names complement
// wave 115's first-in-pair half (plain 'tablet' already

cmd('forgerycrenellation', 'Provenance forgery-compound-auction-compound-auction crenellation precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycrenellation', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncrenellationlaw', 'buybackcompoundauctioncompoundauctioncrenellationmark']);

cmd('claimcrenellation', 'Precedent claim-compound-auction-compound-auction crenellation precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcrenellation', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'claimCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncrenellationlaw', 'dissentcompoundauctioncompoundauctioncrenellationmark']);

cmd('ultimatecrenellation', 'Raid ultimate-compound-auction-compound-auction crenellation precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecrenellation', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'lockCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncrenellationlaw', 'lockcompoundauctioncompoundauctioncrenellationmark']);

cmd('endowmentcrenellation', 'Regent endowment-compound-auction-compound-auction crenellation precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcrenellation', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncrenellationlaw', 'forfeitcompoundauctioncompoundauctioncrenellationmark']);

cmd('releasecrenellation', 'Stable league release-compound-auction-compound-auction crenellation precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecrenellation', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncrenellationlaw', 'reprievecompoundauctioncompoundauctioncrenellationmark']);

cmd('graduationcrenellation', 'Lineage graduation-compound-auction-compound-auction crenellation precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcrenellation', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncrenellationlaw', 'royaltycompoundauctioncompoundauctioncrenellationmark']);

cmd('dividendcrenellation', 'Pet syndicate dividend-compound-auction-compound-auction crenellation precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcrenellation', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncrenellationlaw', 'reunioncompoundauctioncompoundauctioncrenellationmark']);

cmd('yieldcrenellation', 'Hunter guild hall yield-compound-auction-compound-auction crenellation precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcrenellation', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncrenellationlaw', 'resonancecompoundauctioncompoundauctioncrenellationmark']);

cmd('panelcrenellation', 'Heir-war panel-compound-auction-compound-auction crenellation precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcrenellation', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCrenellationMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCrenellationRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CRENELLATION', precedentCounter: 'panelCompoundAuctionCompoundAuctionCrenellationPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CRENELLATION_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncrenellationlaw', 'sunsetcompoundauctioncompoundauctioncrenellationmark']);
}
