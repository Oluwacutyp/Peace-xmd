// Novel wave-192 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerymoat, claimmoat, ultimatemoat, endowmentmoat, releasemoat, graduationmoat, dividendmoat, yieldmoat, panelmoat.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave192(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 192: forgery moats, claim moats, ultimate
// moats, endowment moats, release moats, graduation
// moats, dividend moats, yield moats, panel moats.
// compound-auction moat precedents + buyback compounding,
// claim moat precedents + dissent compounding, ultimate
// moat precedents + lock compounding, endowment moat
// precedents + forfeit compounding, release moat precedents
// + reprieve compounding, graduation moat precedents +
// royalty compounding, dividend moat precedents + reunion
// compounding, yield moat precedents + resonance
// compounding, panel moat precedents + sunset compounding.
// All composed into wave 1–191 state: the moat cites the
// wave-190 enceinte skim pool by 15%), first-in-pair compounding
// marks that enceinte skim pool (+10% growth atop each new
// wave-190 enceinte skim pools. Moat-suffixed law/mark aliases
// and counters complement wave 191's first-in-pair half: the
// route to the older commands. Moat-family names complement
// wave 191's first-in-pair half (plain 'tablet' already

cmd('forgerymoat', 'Provenance forgery-compound-auction-compound-auction moat precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerymoat', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionmoatlaw', 'buybackcompoundauctioncompoundauctionmoatmark']);

cmd('claimmoat', 'Precedent claim-compound-auction-compound-auction moat precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimmoat', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'claimCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionmoatlaw', 'dissentcompoundauctioncompoundauctionmoatmark']);

cmd('ultimatemoat', 'Raid ultimate-compound-auction-compound-auction moat precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatemoat', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'lockCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionmoatlaw', 'lockcompoundauctioncompoundauctionmoatmark']);

cmd('endowmentmoat', 'Regent endowment-compound-auction-compound-auction moat precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentmoat', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionmoatlaw', 'forfeitcompoundauctioncompoundauctionmoatmark']);

cmd('releasemoat', 'Stable league release-compound-auction-compound-auction moat precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasemoat', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionmoatlaw', 'reprievecompoundauctioncompoundauctionmoatmark']);

cmd('graduationmoat', 'Lineage graduation-compound-auction-compound-auction moat precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationmoat', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionmoatlaw', 'royaltycompoundauctioncompoundauctionmoatmark']);

cmd('dividendmoat', 'Pet syndicate dividend-compound-auction-compound-auction moat precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendmoat', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionmoatlaw', 'reunioncompoundauctioncompoundauctionmoatmark']);

cmd('yieldmoat', 'Hunter guild hall yield-compound-auction-compound-auction moat precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldmoat', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionmoatlaw', 'resonancecompoundauctioncompoundauctionmoatmark']);

cmd('panelmoat', 'Heir-war panel-compound-auction-compound-auction moat precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelmoat', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'panelCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionmoatlaw', 'sunsetcompoundauctioncompoundauctionmoatmark']);
}
