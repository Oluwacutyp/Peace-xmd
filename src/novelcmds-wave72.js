// Novel wave-72 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerytrilithon, claimtrilithon, ultimatetrilithon, endowmenttrilithon, releasetrilithon, graduationtrilithon, dividendtrilithon, yieldtrilithon, paneltrilithon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave72(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 72: forgery trilithons, claim trilithons, ultimate
// trilithons, endowment trilithons, release trilithons,
// graduation trilithons, dividend trilithons, yield trilithons,
// panel trilithons.
// compound-auction trilithon precedents + buyback compounding,
// claim trilithon precedents + dissent compounding, ultimate
// trilithon precedents + lock compounding, endowment trilithon
// precedents + forfeit compounding, release trilithon
// precedents + reprieve compounding, graduation trilithon
// precedents + royalty compounding, dividend trilithon
// precedents + reunion compounding, yield trilithon precedents
// + resonance compounding, panel trilithon precedents + sunset
// compounding.
// All composed into wave 1–71 state: the trilithon cites the
// wave-70 cairn skim pool by 15%), first-in-pair compounding
// marks that cairn skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 70
// counters complement wave 71's: the plain compound-auction-
// tome/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/
// cromlech/cairn law/mark aliases already route to the older
// commands. Plain 'tablet' already routes to .enlighten and is
// never a family name; plain

cmd('forgerytrilithon', 'Provenance forgery-compound-auction-compound-auction trilithon precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerytrilithon', icon: '👑🏺🗿💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiontrilithonlaw', 'buybackcompoundauctioncompoundauctiontrilithonmark']);

cmd('claimtrilithon', 'Precedent claim-compound-auction-compound-auction trilithon precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimtrilithon', icon: '👑⚖️⛓️📈💎🗿🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'claimCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiontrilithonlaw', 'dissentcompoundauctioncompoundauctiontrilithonmark']);

cmd('ultimatetrilithon', 'Raid ultimate-compound-auction-compound-auction trilithon precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatetrilithon', icon: '🏷️🌕🔒💥🔨🗿', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'lockCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiontrilithonlaw', 'lockcompoundauctioncompoundauctiontrilithonmark']);

cmd('endowmenttrilithon', 'Regent endowment-compound-auction-compound-auction trilithon precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmenttrilithon', icon: '🏛️👑⚖️🔨🗿💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiontrilithonlaw', 'forfeitcompoundauctioncompoundauctiontrilithonmark']);

cmd('releasetrilithon', 'Stable league release-compound-auction-compound-auction trilithon precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasetrilithon', icon: '🐎⬆️🕊️🔨💎🗿', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiontrilithonlaw', 'reprievecompoundauctioncompoundauctiontrilithonmark']);

cmd('graduationtrilithon', 'Lineage graduation-compound-auction-compound-auction trilithon precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationtrilithon', icon: '💉🎓🗿🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiontrilithonlaw', 'royaltycompoundauctioncompoundauctiontrilithonmark']);

cmd('dividendtrilithon', 'Pet syndicate dividend-compound-auction-compound-auction trilithon precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendtrilithon', icon: '🐾🤝🪑🔨💎🗿', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiontrilithonlaw', 'reunioncompoundauctioncompoundauctiontrilithonmark']);

cmd('yieldtrilithon', 'Hunter guild hall yield-compound-auction-compound-auction trilithon precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldtrilithon', icon: '🎯🏛️👑🎼🔔🗿🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiontrilithonlaw', 'resonancecompoundauctioncompoundauctiontrilithonmark']);

cmd('paneltrilithon', 'Heir-war panel-compound-auction-compound-auction trilithon precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneltrilithon', icon: '🕊️🔏🗿💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTrilithonMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTrilithonRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TRILITHON', precedentCounter: 'panelCompoundAuctionCompoundAuctionTrilithonPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TRILITHON_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiontrilithonlaw', 'sunsetcompoundauctioncompoundauctiontrilithonmark']);
}
