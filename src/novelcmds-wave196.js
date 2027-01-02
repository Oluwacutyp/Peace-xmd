// Novel wave-196 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryescarp, claimescarp, ultimateescarp, endowmentescarp, releaseescarp, graduationescarp, dividendescarp, yieldescarp, panelescarp.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave196(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 196: forgery escarps, claim escarps, ultimate
// escarps, endowment escarps, release escarps, graduation
// escarps, dividend escarps, yield escarps, panel escarps.
// compound-auction escarp precedents + buyback compounding,
// claim escarp precedents + dissent compounding, ultimate
// escarp precedents + lock compounding, endowment escarp
// precedents + forfeit compounding, release escarp precedents
// + reprieve compounding, graduation escarp precedents +
// royalty compounding, dividend escarp precedents + reunion
// compounding, yield escarp precedents + resonance
// compounding, panel escarp precedents + sunset compounding.
// All composed into wave 1–195 state: the escarp cites the
// wave-194 fosse skim pool by 15%), first-in-pair compounding
// marks that fosse skim pool (+10% growth atop each new
// wave-194 fosse skim pools. Escarp-suffixed law/mark aliases
// and counters complement wave 195's first-in-pair half: the
// route to the older commands. Escarp-family names complement
// wave 195's first-in-pair half (plain 'tablet' already

cmd('forgeryescarp', 'Provenance forgery-compound-auction-compound-auction escarp precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryescarp', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'buybackCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionescarplaw', 'buybackcompoundauctioncompoundauctionescarpmark']);

cmd('claimescarp', 'Precedent claim-compound-auction-compound-auction escarp precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimescarp', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'dissentCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'claimCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionescarplaw', 'dissentcompoundauctioncompoundauctionescarpmark']);

cmd('ultimateescarp', 'Raid ultimate-compound-auction-compound-auction escarp precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateescarp', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'lockCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionescarplaw', 'lockcompoundauctioncompoundauctionescarpmark']);

cmd('endowmentescarp', 'Regent endowment-compound-auction-compound-auction escarp precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentescarp', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionescarplaw', 'forfeitcompoundauctioncompoundauctionescarpmark']);

cmd('releaseescarp', 'Stable league release-compound-auction-compound-auction escarp precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseescarp', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'releaseCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionescarplaw', 'reprievecompoundauctioncompoundauctionescarpmark']);

cmd('graduationescarp', 'Lineage graduation-compound-auction-compound-auction escarp precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationescarp', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'graduationCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionescarplaw', 'royaltycompoundauctioncompoundauctionescarpmark']);

cmd('dividendescarp', 'Pet syndicate dividend-compound-auction-compound-auction escarp precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendescarp', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'reunionCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'dividendCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionescarplaw', 'reunioncompoundauctioncompoundauctionescarpmark']);

cmd('yieldescarp', 'Hunter guild hall yield-compound-auction-compound-auction escarp precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldescarp', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'yieldCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionescarplaw', 'resonancecompoundauctioncompoundauctionescarpmark']);

cmd('panelescarp', 'Heir-war panel-compound-auction-compound-auction escarp precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelescarp', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionEscarpMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionEscarpRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ESCARP', precedentCounter: 'panelCompoundAuctionCompoundAuctionEscarpPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ESCARP_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionescarplaw', 'sunsetcompoundauctioncompoundauctionescarpmark']);
}
