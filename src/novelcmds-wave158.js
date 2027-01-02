// Novel wave-158 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybonnet, claimbonnet, ultimatebonnet, endowmentbonnet, releasebonnet, graduationbonnet, dividendbonnet, yieldbonnet, panelbonnet.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave158(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 158: forgery bonnets, claim bonnets, ultimate
// bonnets, endowment bonnets, release bonnets, graduation
// bonnets, dividend bonnets, yield bonnets, panel bonnets.
// compound-auction bonnet precedents + buyback compounding,
// claim bonnet precedents + dissent compounding, ultimate
// bonnet precedents + lock compounding, endowment bonnet
// precedents + forfeit compounding, release bonnet precedents
// + reprieve compounding, graduation bonnet precedents +
// royalty compounding, dividend bonnet precedents + reunion
// compounding, yield bonnet precedents + resonance
// compounding, panel bonnet precedents + sunset compounding.
// All composed into wave 1–157 state: the bonnet cites the
// wave-156 lunette skim pool by 15%), first-in-pair compounding
// marks that lunette skim pool (+10% growth atop each new
// wave-156 lunette skim pools. Bonnet-suffixed law/mark aliases
// and counters complement wave 157's first-in-pair half: the
// route to the older commands. Bonnet-family names complement
// wave 157's first-in-pair half (plain 'tablet' already

cmd('forgerybonnet', 'Provenance forgery-compound-auction-compound-auction bonnet precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybonnet', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbonnetlaw', 'buybackcompoundauctioncompoundauctionbonnetmark']);

cmd('claimbonnet', 'Precedent claim-compound-auction-compound-auction bonnet precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbonnet', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'claimCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbonnetlaw', 'dissentcompoundauctioncompoundauctionbonnetmark']);

cmd('ultimatebonnet', 'Raid ultimate-compound-auction-compound-auction bonnet precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebonnet', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'lockCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbonnetlaw', 'lockcompoundauctioncompoundauctionbonnetmark']);

cmd('endowmentbonnet', 'Regent endowment-compound-auction-compound-auction bonnet precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbonnet', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbonnetlaw', 'forfeitcompoundauctioncompoundauctionbonnetmark']);

cmd('releasebonnet', 'Stable league release-compound-auction-compound-auction bonnet precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebonnet', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbonnetlaw', 'reprievecompoundauctioncompoundauctionbonnetmark']);

cmd('graduationbonnet', 'Lineage graduation-compound-auction-compound-auction bonnet precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbonnet', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbonnetlaw', 'royaltycompoundauctioncompoundauctionbonnetmark']);

cmd('dividendbonnet', 'Pet syndicate dividend-compound-auction-compound-auction bonnet precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbonnet', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbonnetlaw', 'reunioncompoundauctioncompoundauctionbonnetmark']);

cmd('yieldbonnet', 'Hunter guild hall yield-compound-auction-compound-auction bonnet precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbonnet', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbonnetlaw', 'resonancecompoundauctioncompoundauctionbonnetmark']);

cmd('panelbonnet', 'Heir-war panel-compound-auction-compound-auction bonnet precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbonnet', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'panelCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbonnetlaw', 'sunsetcompoundauctioncompoundauctionbonnetmark']);
}
