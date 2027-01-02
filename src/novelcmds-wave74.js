// Novel wave-74 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryhenge, claimhenge, ultimatehenge, endowmenthenge, releasehenge, graduationhenge, dividendhenge, yieldhenge, panelhenge.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave74(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 74: forgery henges, claim henges, ultimate
// henges, endowment henges, release henges,
// graduation henges, dividend henges, yield henges,
// panel henges.
// compound-auction henge precedents + buyback compounding,
// claim henge precedents + dissent compounding, ultimate
// henge precedents + lock compounding, endowment henge
// precedents + forfeit compounding, release henge
// precedents + reprieve compounding, graduation henge
// precedents + royalty compounding, dividend henge
// precedents + reunion compounding, yield henge precedents
// + resonance compounding, panel henge precedents + sunset
// compounding.
// All composed into wave 1–73 state: the henge cites the
// wave-72 trilithon skim pool by 15%), first-in-pair compounding
// marks that trilithon skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 72
// counters complement wave 73's: the plain compound-auction-
// cromlech/cairn/trilithon law/mark aliases already route
// to the older commands. No henge-family name existed
// in the registry before wave 73 (plain 'tablet' already

cmd('forgeryhenge', 'Provenance forgery-compound-auction-compound-auction henge precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryhenge', icon: '👑🏺⭕💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionhengelaw', 'buybackcompoundauctioncompoundauctionhengemark']);

cmd('claimhenge', 'Precedent claim-compound-auction-compound-auction henge precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimhenge', icon: '👑⚖️⛓️📈💎⭕🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'claimCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionhengelaw', 'dissentcompoundauctioncompoundauctionhengemark']);

cmd('ultimatehenge', 'Raid ultimate-compound-auction-compound-auction henge precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatehenge', icon: '🏷️🌕🔒💥🔨⭕', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'lockCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionhengelaw', 'lockcompoundauctioncompoundauctionhengemark']);

cmd('endowmenthenge', 'Regent endowment-compound-auction-compound-auction henge precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenthenge', icon: '🏛️👑⚖️🔨⭕💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionhengelaw', 'forfeitcompoundauctioncompoundauctionhengemark']);

cmd('releasehenge', 'Stable league release-compound-auction-compound-auction henge precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasehenge', icon: '🐎⬆️🕊️🔨💎⭕', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionhengelaw', 'reprievecompoundauctioncompoundauctionhengemark']);

cmd('graduationhenge', 'Lineage graduation-compound-auction-compound-auction henge precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationhenge', icon: '💉🎓⭕🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionhengelaw', 'royaltycompoundauctioncompoundauctionhengemark']);

cmd('dividendhenge', 'Pet syndicate dividend-compound-auction-compound-auction henge precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendhenge', icon: '🐾🤝🪑🔨💎⭕', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionhengelaw', 'reunioncompoundauctioncompoundauctionhengemark']);

cmd('yieldhenge', 'Hunter guild hall yield-compound-auction-compound-auction henge precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldhenge', icon: '🎯🏛️👑🎼🔔⭕🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionhengelaw', 'resonancecompoundauctioncompoundauctionhengemark']);

cmd('panelhenge', 'Heir-war panel-compound-auction-compound-auction henge precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelhenge', icon: '🕊️🔏⭕💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionHengeMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionHengeRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HENGE', precedentCounter: 'panelCompoundAuctionCompoundAuctionHengePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_HENGE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionhengelaw', 'sunsetcompoundauctioncompoundauctionhengemark']);
}
