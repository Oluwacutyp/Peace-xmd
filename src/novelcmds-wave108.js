// Novel wave-108 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybarbican, claimbarbican, ultimatebarbican, endowmentbarbican, releasebarbican, graduationbarbican, dividendbarbican, yieldbarbican, panelbarbican.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave108(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 108: forgery barbicans, claim barbicans, ultimate
// barbicans, endowment barbicans, release barbicans,
// graduation barbicans, dividend barbicans, yield barbicans,
// panel barbicans.
// compound-auction barbican precedents + buyback compounding,
// claim barbican precedents + dissent compounding, ultimate
// barbican precedents + lock compounding, endowment barbican
// precedents + forfeit compounding, release barbican precedents
// + reprieve compounding, graduation barbican precedents +
// royalty compounding, dividend barbican precedents + reunion
// compounding, yield barbican precedents + resonance
// compounding, panel barbican precedents + sunset compounding.
// All composed into wave 1–107 state: the barbican cites the
// wave-106 donjon skim pool by 15%), first-in-pair compounding
// marks that donjon skim pool (+10% growth atop each new
// wave 106 donjon skim pools. Barbican-suffixed law/mark aliases
// and counters complement wave 107's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon law/mark aliases already
// route to the older commands. Barbican-family names complement
// wave 107's first-in-pair half (plain 'tablet' already

cmd('forgerybarbican', 'Provenance forgery-compound-auction-compound-auction barbican precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybarbican', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbarbicanlaw', 'buybackcompoundauctioncompoundauctionbarbicanmark']);

cmd('claimbarbican', 'Precedent claim-compound-auction-compound-auction barbican precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbarbican', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'claimCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbarbicanlaw', 'dissentcompoundauctioncompoundauctionbarbicanmark']);

cmd('ultimatebarbican', 'Raid ultimate-compound-auction-compound-auction barbican precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebarbican', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'lockCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbarbicanlaw', 'lockcompoundauctioncompoundauctionbarbicanmark']);

cmd('endowmentbarbican', 'Regent endowment-compound-auction-compound-auction barbican precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbarbican', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbarbicanlaw', 'forfeitcompoundauctioncompoundauctionbarbicanmark']);

cmd('releasebarbican', 'Stable league release-compound-auction-compound-auction barbican precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebarbican', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbarbicanlaw', 'reprievecompoundauctioncompoundauctionbarbicanmark']);

cmd('graduationbarbican', 'Lineage graduation-compound-auction-compound-auction barbican precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbarbican', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbarbicanlaw', 'royaltycompoundauctioncompoundauctionbarbicanmark']);

cmd('dividendbarbican', 'Pet syndicate dividend-compound-auction-compound-auction barbican precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbarbican', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbarbicanlaw', 'reunioncompoundauctioncompoundauctionbarbicanmark']);

cmd('yieldbarbican', 'Hunter guild hall yield-compound-auction-compound-auction barbican precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbarbican', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbarbicanlaw', 'resonancecompoundauctioncompoundauctionbarbicanmark']);

cmd('panelbarbican', 'Heir-war panel-compound-auction-compound-auction barbican precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbarbican', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBarbicanMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBarbicanRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBICAN', precedentCounter: 'panelCompoundAuctionCompoundAuctionBarbicanPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBICAN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbarbicanlaw', 'sunsetcompoundauctioncompoundauctionbarbicanmark']);
}
