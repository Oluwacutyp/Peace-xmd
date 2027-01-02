// Novel wave-208 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryrampart, claimrampart, ultimaterampart, endowmentrampart, releaserampart, graduationrampart, dividendrampart, yieldrampart, panelrampart.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave208(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 208: forgery ramparts, claim ramparts, ultimate
// ramparts, endowment ramparts, release ramparts, graduation
// ramparts, dividend ramparts, yield ramparts, panel ramparts.
// compound-auction rampart precedents + buyback compounding,
// claim rampart precedents + dissent compounding, ultimate
// rampart precedents + lock compounding, endowment rampart
// precedents + forfeit compounding, release rampart precedents
// + reprieve compounding, graduation rampart precedents +
// royalty compounding, dividend rampart precedents + reunion
// compounding, yield rampart precedents + resonance
// compounding, panel rampart precedents + sunset compounding.
// All composed into wave 1–207 state: the rampart cites the
// wave-206 postern skim pool by 15%), first-in-pair compounding
// marks that postern skim pool (+10% growth atop each new
// wave-206 postern skim pools. Rampart-suffixed law/mark aliases
// and counters complement wave 207's first-in-pair half: the
// route to the older commands. Rampart-family names complement
// wave 207's first-in-pair half, closing the rampart family
// (plain 'tablet' already

cmd('forgeryrampart', 'Provenance forgery-compound-auction-compound-auction rampart precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryrampart', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'buybackCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionrampartlaw', 'buybackcompoundauctioncompoundauctionrampartmark']);

cmd('claimrampart', 'Precedent claim-compound-auction-compound-auction rampart precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimrampart', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'dissentCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'claimCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionrampartlaw', 'dissentcompoundauctioncompoundauctionrampartmark']);

cmd('ultimaterampart', 'Raid ultimate-compound-auction-compound-auction rampart precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimaterampart', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'lockCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionrampartlaw', 'lockcompoundauctioncompoundauctionrampartmark']);

cmd('endowmentrampart', 'Regent endowment-compound-auction-compound-auction rampart precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentrampart', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionrampartlaw', 'forfeitcompoundauctioncompoundauctionrampartmark']);

cmd('releaserampart', 'Stable league release-compound-auction-compound-auction rampart precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaserampart', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'releaseCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionrampartlaw', 'reprievecompoundauctioncompoundauctionrampartmark']);

cmd('graduationrampart', 'Lineage graduation-compound-auction-compound-auction rampart precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationrampart', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'graduationCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionrampartlaw', 'royaltycompoundauctioncompoundauctionrampartmark']);

cmd('dividendrampart', 'Pet syndicate dividend-compound-auction-compound-auction rampart precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendrampart', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'reunionCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'dividendCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionrampartlaw', 'reunioncompoundauctioncompoundauctionrampartmark']);

cmd('yieldrampart', 'Hunter guild hall yield-compound-auction-compound-auction rampart precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldrampart', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'yieldCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionrampartlaw', 'resonancecompoundauctioncompoundauctionrampartmark']);

cmd('panelrampart', 'Heir-war panel-compound-auction-compound-auction rampart precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelrampart', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionRampartMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionRampartRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RAMPART', precedentCounter: 'panelCompoundAuctionCompoundAuctionRampartPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_RAMPART_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionrampartlaw', 'sunsetcompoundauctioncompoundauctionrampartmark']);
}
