// Novel wave-70 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycairn, claimcairn, ultimatecairn, endowmentcairn, releasecairn, graduationcairn, dividendcairn, yieldcairn, panelcairn.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave70(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 70: forgery cairns, claim cairns, ultimate cairns,
// endowment cairns, release cairns, graduation cairns,
// dividend cairns, yield cairns, panel cairns.
// compound-auction cairn precedents + buyback compounding,
// claim cairn precedents + dissent compounding, ultimate
// cairn precedents + lock compounding, endowment cairn
// precedents + forfeit compounding, release cairn precedents
// + reprieve compounding, graduation cairn precedents +
// royalty compounding, dividend cairn precedents + reunion
// compounding, yield cairn precedents + resonance compounding,
// panel cairn precedents + sunset compounding.
// All composed into wave 1–69 state: the cairn cites the
// wave-68 cromlech skim pool by 15%), first-in-pair compounding
// marks that cromlech skim pool (+10% growth atop each new
// levels.
// Reuses the wave 23 compoundPrecedentCmd body over wave 68
// counters complement wave 69's: the plain compound-auction-
// tome/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech law/mark
// plain 'cairn'/'cairns'/'sectcairn' stay free.

cmd('forgerycairn', 'Provenance forgery-compound-auction-compound-auction cairn precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycairn', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncairnlaw', 'buybackcompoundauctioncompoundauctioncairnmark']);

cmd('claimcairn', 'Precedent claim-compound-auction-compound-auction cairn precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcairn', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'claimCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncairnlaw', 'dissentcompoundauctioncompoundauctioncairnmark']);

cmd('ultimatecairn', 'Raid ultimate-compound-auction-compound-auction cairn precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecairn', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'lockCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncairnlaw', 'lockcompoundauctioncompoundauctioncairnmark']);

cmd('endowmentcairn', 'Regent endowment-compound-auction-compound-auction cairn precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcairn', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncairnlaw', 'forfeitcompoundauctioncompoundauctioncairnmark']);

cmd('releasecairn', 'Stable league release-compound-auction-compound-auction cairn precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecairn', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncairnlaw', 'reprievecompoundauctioncompoundauctioncairnmark']);

cmd('graduationcairn', 'Lineage graduation-compound-auction-compound-auction cairn precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcairn', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncairnlaw', 'royaltycompoundauctioncompoundauctioncairnmark']);

cmd('dividendcairn', 'Pet syndicate dividend-compound-auction-compound-auction cairn precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcairn', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncairnlaw', 'reunioncompoundauctioncompoundauctioncairnmark']);

cmd('yieldcairn', 'Hunter guild hall yield-compound-auction-compound-auction cairn precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcairn', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncairnlaw', 'resonancecompoundauctioncompoundauctioncairnmark']);

cmd('panelcairn', 'Heir-war panel-compound-auction-compound-auction cairn precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcairn', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCairnMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCairnRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAIRN', precedentCounter: 'panelCompoundAuctionCompoundAuctionCairnPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CAIRN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncairnlaw', 'sunsetcompoundauctioncompoundauctioncairnmark']);
}
