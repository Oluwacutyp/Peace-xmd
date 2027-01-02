// Novel wave-124 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryglacis, claimglacis, ultimateglacis, endowmentglacis, releaseglacis, graduationglacis, dividendglacis, yieldglacis, panelglacis.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave124(cmd, deps) {
  const { C, CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 124: forgery glacises, claim glacises, ultimate
// glacises, endowment glacises, release glacises, graduation
// glacises, dividend glacises, yield glacises, panel glacises.
// compound-auction glacis precedents + buyback compounding,
// claim glacis precedents + dissent compounding, ultimate
// glacis precedents + lock compounding, endowment glacis
// precedents + forfeit compounding, release glacis precedents
// + reprieve compounding, graduation glacis precedents +
// royalty compounding, dividend glacis precedents + reunion
// compounding, yield glacis precedents + resonance
// compounding, panel glacis precedents + sunset compounding.
// All composed into wave 1–123 state: the glacis cites the
// wave-122 redoubt skim pool by 15%), first-in-pair compounding
// marks that redoubt skim pool (+10% growth atop each new
// wave-122 redoubt skim pools. Glacis-suffixed law/mark aliases
// and counters complement wave 123's first-in-pair half: the
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis law/mark aliases already
// route to the older commands. Glacis-family names complement
// wave 123's first-in-pair half (plain 'tablet' already

cmd('forgeryglacis', 'Provenance forgery-compound-auction-compound-auction glacis precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryglacis', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'buybackCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionglacislaw', 'buybackcompoundauctioncompoundauctionglacismark']);

cmd('claimglacis', 'Precedent claim-compound-auction-compound-auction glacis precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimglacis', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'dissentCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'claimCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionglacislaw', 'dissentcompoundauctioncompoundauctionglacismark']);

cmd('ultimateglacis', 'Raid ultimate-compound-auction-compound-auction glacis precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateglacis', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'lockCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionglacislaw', 'lockcompoundauctioncompoundauctionglacismark']);

cmd('endowmentglacis', 'Regent endowment-compound-auction-compound-auction glacis precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentglacis', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionglacislaw', 'forfeitcompoundauctioncompoundauctionglacismark']);

cmd('releaseglacis', 'Stable league release-compound-auction-compound-auction glacis precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseglacis', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'releaseCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionglacislaw', 'reprievecompoundauctioncompoundauctionglacismark']);

cmd('graduationglacis', 'Lineage graduation-compound-auction-compound-auction glacis precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationglacis', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'graduationCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionglacislaw', 'royaltycompoundauctioncompoundauctionglacismark']);

cmd('dividendglacis', 'Pet syndicate dividend-compound-auction-compound-auction glacis precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendglacis', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'reunionCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'dividendCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionglacislaw', 'reunioncompoundauctioncompoundauctionglacismark']);

cmd('yieldglacis', 'Hunter guild hall yield-compound-auction-compound-auction glacis precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldglacis', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'yieldCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionglacislaw', 'resonancecompoundauctioncompoundauctionglacismark']);

cmd('panelglacis', 'Heir-war panel-compound-auction-compound-auction glacis precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelglacis', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionGlacisMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionGlacisRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GLACIS', precedentCounter: 'panelCompoundAuctionCompoundAuctionGlacisPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_GLACIS_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionglacislaw', 'sunsetcompoundauctioncompoundauctionglacismark']);

const NOVEL_COMMANDS = C;
  return { NOVEL_COMMANDS };
}
