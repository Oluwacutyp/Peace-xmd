// Novel wave-148 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryembrasure, claimembrasure, ultimateembrasure, endowmentembrasure, releaseembrasure, graduationembrasure, dividendembrasure, yieldembrasure, panelembrasure.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave148(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 148: forgery embrasures, claim embrasures, ultimate
// embrasures, endowment embrasures, release embrasures, graduation
// embrasures, dividend embrasures, yield embrasures, panel embrasures.
// compound-auction embrasure precedents + buyback compounding,
// claim embrasure precedents + dissent compounding, ultimate
// embrasure precedents + lock compounding, endowment embrasure
// precedents + forfeit compounding, release embrasure precedents
// + reprieve compounding, graduation embrasure precedents +
// royalty compounding, dividend embrasure precedents + reunion
// compounding, yield embrasure precedents + resonance
// compounding, panel embrasure precedents + sunset compounding.
// All composed into wave 1–147 state: the embrasure cites the
// wave-146 parapet skim pool by 15%), first-in-pair compounding
// marks that parapet skim pool (+10% growth atop each new
// wave-146 parapet skim pools. Embrasure-suffixed law/mark aliases
// and counters complement wave 147's first-in-pair half: the
// route to the older commands. Embrasure-family names complement
// wave 147's first-in-pair half (plain 'tablet' already

cmd('forgeryembrasure', 'Provenance forgery-compound-auction-compound-auction embrasure precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryembrasure', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionembrasurelaw', 'buybackcompoundauctioncompoundauctionembrasuremark']);

cmd('claimembrasure', 'Precedent claim-compound-auction-compound-auction embrasure precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimembrasure', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'claimCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionembrasurelaw', 'dissentcompoundauctioncompoundauctionembrasuremark']);

cmd('ultimateembrasure', 'Raid ultimate-compound-auction-compound-auction embrasure precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateembrasure', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'lockCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionembrasurelaw', 'lockcompoundauctioncompoundauctionembrasuremark']);

cmd('endowmentembrasure', 'Regent endowment-compound-auction-compound-auction embrasure precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentembrasure', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionembrasurelaw', 'forfeitcompoundauctioncompoundauctionembrasuremark']);

cmd('releaseembrasure', 'Stable league release-compound-auction-compound-auction embrasure precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseembrasure', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionembrasurelaw', 'reprievecompoundauctioncompoundauctionembrasuremark']);

cmd('graduationembrasure', 'Lineage graduation-compound-auction-compound-auction embrasure precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationembrasure', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionembrasurelaw', 'royaltycompoundauctioncompoundauctionembrasuremark']);

cmd('dividendembrasure', 'Pet syndicate dividend-compound-auction-compound-auction embrasure precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendembrasure', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionembrasurelaw', 'reunioncompoundauctioncompoundauctionembrasuremark']);

cmd('yieldembrasure', 'Hunter guild hall yield-compound-auction-compound-auction embrasure precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldembrasure', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionembrasurelaw', 'resonancecompoundauctioncompoundauctionembrasuremark']);

cmd('panelembrasure', 'Heir-war panel-compound-auction-compound-auction embrasure precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelembrasure', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionEmbrasureMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionEmbrasureRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-EMBRASURE', precedentCounter: 'panelCompoundAuctionCompoundAuctionEmbrasurePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_EMBRASURE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionembrasurelaw', 'sunsetcompoundauctioncompoundauctionembrasuremark']);
}
