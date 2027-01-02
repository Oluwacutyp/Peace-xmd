// Novel wave-62 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerypylon, claimpylon, ultimatepylon, endowmentpylon, releasepylon, graduationpylon, dividendpylon, yieldpylon, panelpylon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave62(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 62: forgery pylons, claim pylons, ultimate pylons,
// endowment pylons, release pylons, graduation pylons, dividend
// pylons, yield pylons, panel pylons.
// compound-auction pylon precedents + buyback compounding,
// claim pylon precedents + dissent compounding, ultimate pylon
// precedents + lock compounding, endowment pylon precedents +
// forfeit compounding, release pylon precedents + reprieve
// compounding, graduation pylon precedents + royalty
// compounding, dividend pylon precedents + reunion compounding,
// yield pylon precedents + resonance compounding, panel pylon
// precedents + sunset compounding.
// All composed into wave 1–61 state: the pylon cites the
// wave-60 monolith skim pool by 15%), first-in-pair compounding
// marks that monolith skim pool (+10% growth atop each new
// wave 60 monolith skim pools. Pylon-suffixed law/mark aliases
// and counters complement wave 61's: the plain compound-
// auction-compound-auction law/mark aliases and the ledger/
// codex/tome/scroll/stele/obelisk/monolith law/mark aliases
// already route to the older commands. Plain 'tablet' already
// routes to .enlighten and is never a family name; plain
// 'pylon'/'pylons'/'sectpylon' stay free.

cmd('forgerypylon', 'Provenance forgery-compound-auction-compound-auction pylon precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerypylon', icon: '👑🏺🗿💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'buybackCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionpylonlaw', 'buybackcompoundauctioncompoundauctionpylonmark']);

cmd('claimpylon', 'Precedent claim-compound-auction-compound-auction pylon precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimpylon', icon: '👑⚖️⛓️📈💎🗿🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'dissentCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'claimCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionpylonlaw', 'dissentcompoundauctioncompoundauctionpylonmark']);

cmd('ultimatepylon', 'Raid ultimate-compound-auction-compound-auction pylon precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatepylon', icon: '🏷️🌕🔒💥🔨🗿', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'lockCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionpylonlaw', 'lockcompoundauctioncompoundauctionpylonmark']);

cmd('endowmentpylon', 'Regent endowment-compound-auction-compound-auction pylon precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentpylon', icon: '🏛️👑⚖️🔨🗿💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionpylonlaw', 'forfeitcompoundauctioncompoundauctionpylonmark']);

cmd('releasepylon', 'Stable league release-compound-auction-compound-auction pylon precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasepylon', icon: '🐎⬆️🕊️🔨💎🗿', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'releaseCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionpylonlaw', 'reprievecompoundauctioncompoundauctionpylonmark']);

cmd('graduationpylon', 'Lineage graduation-compound-auction-compound-auction pylon precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationpylon', icon: '💉🎓🗿🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'graduationCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionpylonlaw', 'royaltycompoundauctioncompoundauctionpylonmark']);

cmd('dividendpylon', 'Pet syndicate dividend-compound-auction-compound-auction pylon precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendpylon', icon: '🐾🤝🪑🔨💎🗿', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'reunionCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'dividendCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionpylonlaw', 'reunioncompoundauctioncompoundauctionpylonmark']);

cmd('yieldpylon', 'Hunter guild hall yield-compound-auction-compound-auction pylon precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldpylon', icon: '🎯🏛️👑🎼🔔🗿🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'yieldCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionpylonlaw', 'resonancecompoundauctioncompoundauctionpylonmark']);

cmd('panelpylon', 'Heir-war panel-compound-auction-compound-auction pylon precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelpylon', icon: '🕊️🔏🗿💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionPylonMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionPylonRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PYLON', precedentCounter: 'panelCompoundAuctionCompoundAuctionPylonPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PYLON_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionpylonlaw', 'sunsetcompoundauctioncompoundauctionpylonmark']);
}
