// Novel wave-68 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycromlech, claimcromlech, ultimatecromlech, endowmentcromlech, releasecromlech, graduationcromlech, dividendcromlech, yieldcromlech, panelcromlech.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave68(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 68: forgery cromlechs, claim cromlechs, ultimate cromlechs,
// endowment cromlechs, release cromlechs, graduation cromlechs,
// dividend cromlechs, yield cromlechs, panel cromlechs.
// compound-auction cromlech precedents + buyback compounding,
// claim cromlech precedents + dissent compounding, ultimate
// cromlech precedents + lock compounding, endowment cromlech
// precedents + forfeit compounding, release cromlech precedents
// + reprieve compounding, graduation cromlech precedents +
// royalty compounding, dividend cromlech precedents + reunion
// compounding, yield cromlech precedents + resonance compounding,
// panel cromlech precedents + sunset compounding.
// All composed into wave 1–67 state: the cromlech cites the
// wave-66 dolmen skim pool by 15%), first-in-pair compounding
// marks that dolmen skim pool (+10% growth atop each new
// levels.
// Reuses the wave 23 compoundPrecedentCmd body over wave 66
// counters complement wave 67's: the plain compound-auction-
// tome/scroll/stele/obelisk/monolith/pylon/menhir/dolmen law/mark
// plain 'cromlech'/'cromlechs'/'sectcromlech' stay free.

cmd('forgerycromlech', 'Provenance forgery-compound-auction-compound-auction cromlech precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycromlech', icon: '👑🏺⭕💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncromlechlaw', 'buybackcompoundauctioncompoundauctioncromlechmark']);

cmd('claimcromlech', 'Precedent claim-compound-auction-compound-auction cromlech precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcromlech', icon: '👑⚖️⛓️📈💎⭕🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'claimCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncromlechlaw', 'dissentcompoundauctioncompoundauctioncromlechmark']);

cmd('ultimatecromlech', 'Raid ultimate-compound-auction-compound-auction cromlech precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecromlech', icon: '🏷️🌕🔒💥🔨⭕', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'lockCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncromlechlaw', 'lockcompoundauctioncompoundauctioncromlechmark']);

cmd('endowmentcromlech', 'Regent endowment-compound-auction-compound-auction cromlech precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcromlech', icon: '🏛️👑⚖️🔨⭕💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncromlechlaw', 'forfeitcompoundauctioncompoundauctioncromlechmark']);

cmd('releasecromlech', 'Stable league release-compound-auction-compound-auction cromlech precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecromlech', icon: '🐎⬆️🕊️🔨💎⭕', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncromlechlaw', 'reprievecompoundauctioncompoundauctioncromlechmark']);

cmd('graduationcromlech', 'Lineage graduation-compound-auction-compound-auction cromlech precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcromlech', icon: '💉🎓⭕🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncromlechlaw', 'royaltycompoundauctioncompoundauctioncromlechmark']);

cmd('dividendcromlech', 'Pet syndicate dividend-compound-auction-compound-auction cromlech precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcromlech', icon: '🐾🤝🪑🔨💎⭕', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncromlechlaw', 'reunioncompoundauctioncompoundauctioncromlechmark']);

cmd('yieldcromlech', 'Hunter guild hall yield-compound-auction-compound-auction cromlech precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcromlech', icon: '🎯🏛️👑🎼🔔⭕🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncromlechlaw', 'resonancecompoundauctioncompoundauctioncromlechmark']);

cmd('panelcromlech', 'Heir-war panel-compound-auction-compound-auction cromlech precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcromlech', icon: '🕊️🔏⭕💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCromlechMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCromlechRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CROMLECH', precedentCounter: 'panelCompoundAuctionCompoundAuctionCromlechPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CROMLECH_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncromlechlaw', 'sunsetcompoundauctioncompoundauctioncromlechmark']);
}
