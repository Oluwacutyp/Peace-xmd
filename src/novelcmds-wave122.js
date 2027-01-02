// Novel wave-122 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryredoubt, claimredoubt, ultimateredoubt, endowmentredoubt, releaseredoubt, graduationredoubt, dividendredoubt, yieldredoubt, panelredoubt.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave122(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 122: forgery redoubts, claim redoubts, ultimate
// redoubts, endowment redoubts, release redoubts, graduation
// redoubts, dividend redoubts, yield redoubts, panel redoubts.
// compound-auction redoubt precedents + buyback compounding,
// claim redoubt precedents + dissent compounding, ultimate
// redoubt precedents + lock compounding, endowment redoubt
// precedents + forfeit compounding, release redoubt precedents
// + reprieve compounding, graduation redoubt precedents +
// royalty compounding, dividend redoubt precedents + reunion
// compounding, yield redoubt precedents + resonance
// compounding, panel redoubt precedents + sunset compounding.
// All composed into wave 1–121 state: the redoubt cites the
// wave-120 bastion skim pool by 15%), first-in-pair compounding
// marks that bastion skim pool (+10% growth atop each new
// wave-120 bastion skim pools. Redoubt-suffixed law/mark aliases
// and counters complement wave 121's first-in-pair half: the
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/turret/bastion/redoubt law/mark aliases already
// route to the older commands. Redoubt-family names complement
// wave 121's first-in-pair half (plain 'tablet' already

cmd('forgeryredoubt', 'Provenance forgery-compound-auction-compound-auction redoubt precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryredoubt', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionredoubtlaw', 'buybackcompoundauctioncompoundauctionredoubtmark']);

cmd('claimredoubt', 'Precedent claim-compound-auction-compound-auction redoubt precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimredoubt', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'claimCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionredoubtlaw', 'dissentcompoundauctioncompoundauctionredoubtmark']);

cmd('ultimateredoubt', 'Raid ultimate-compound-auction-compound-auction redoubt precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateredoubt', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'lockCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionredoubtlaw', 'lockcompoundauctioncompoundauctionredoubtmark']);

cmd('endowmentredoubt', 'Regent endowment-compound-auction-compound-auction redoubt precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentredoubt', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionredoubtlaw', 'forfeitcompoundauctioncompoundauctionredoubtmark']);

cmd('releaseredoubt', 'Stable league release-compound-auction-compound-auction redoubt precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseredoubt', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionredoubtlaw', 'reprievecompoundauctioncompoundauctionredoubtmark']);

cmd('graduationredoubt', 'Lineage graduation-compound-auction-compound-auction redoubt precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationredoubt', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionredoubtlaw', 'royaltycompoundauctioncompoundauctionredoubtmark']);

cmd('dividendredoubt', 'Pet syndicate dividend-compound-auction-compound-auction redoubt precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendredoubt', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionredoubtlaw', 'reunioncompoundauctioncompoundauctionredoubtmark']);

cmd('yieldredoubt', 'Hunter guild hall yield-compound-auction-compound-auction redoubt precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldredoubt', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionredoubtlaw', 'resonancecompoundauctioncompoundauctionredoubtmark']);

cmd('panelredoubt', 'Heir-war panel-compound-auction-compound-auction redoubt precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelredoubt', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionRedoubtMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionRedoubtRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT', precedentCounter: 'panelCompoundAuctionCompoundAuctionRedoubtPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionredoubtlaw', 'sunsetcompoundauctioncompoundauctionredoubtmark']);
}
