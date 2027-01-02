// Novel wave-210 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybulwark, claimbulwark, ultimatebulwark, endowmentbulwark, releasebulwark, graduationbulwark, dividendbulwark, yieldbulwark, panelbulwark.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave210(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 210: forgery bulwarks, claim bulwarks, ultimate
// bulwarks, endowment bulwarks, release bulwarks, graduation
// bulwarks, dividend bulwarks, yield bulwarks, panel bulwarks.
// compound-auction bulwark precedents + buyback compounding,
// claim bulwark precedents + dissent compounding, ultimate
// bulwark precedents + lock compounding, endowment bulwark
// precedents + forfeit compounding, release bulwark precedents
// + reprieve compounding, graduation bulwark precedents +
// royalty compounding, dividend bulwark precedents + reunion
// compounding, yield bulwark precedents + resonance
// compounding, panel bulwark precedents + sunset compounding.
// All composed into wave 1–209 state: the bulwark cites the
// wave-208 rampart skim pool by 15%), first-in-pair compounding
// marks that rampart skim pool (+10% growth atop each new
// wave-208 rampart skim pools. Bulwark-suffixed law/mark aliases
// and counters complement wave 209's first-in-pair half: the
// route to the older commands. Bulwark-family names complement
// wave 209's first-in-pair half, closing the bulwark family
// (plain 'tablet' already

cmd('forgerybulwark', 'Provenance forgery-compound-auction-compound-auction bulwark precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybulwark', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbulwarklaw', 'buybackcompoundauctioncompoundauctionbulwarkmark']);

cmd('claimbulwark', 'Precedent claim-compound-auction-compound-auction bulwark precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbulwark', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'claimCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbulwarklaw', 'dissentcompoundauctioncompoundauctionbulwarkmark']);

cmd('ultimatebulwark', 'Raid ultimate-compound-auction-compound-auction bulwark precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebulwark', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'lockCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbulwarklaw', 'lockcompoundauctioncompoundauctionbulwarkmark']);

cmd('endowmentbulwark', 'Regent endowment-compound-auction-compound-auction bulwark precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbulwark', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbulwarklaw', 'forfeitcompoundauctioncompoundauctionbulwarkmark']);

cmd('releasebulwark', 'Stable league release-compound-auction-compound-auction bulwark precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebulwark', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbulwarklaw', 'reprievecompoundauctioncompoundauctionbulwarkmark']);

cmd('graduationbulwark', 'Lineage graduation-compound-auction-compound-auction bulwark precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbulwark', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbulwarklaw', 'royaltycompoundauctioncompoundauctionbulwarkmark']);

cmd('dividendbulwark', 'Pet syndicate dividend-compound-auction-compound-auction bulwark precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbulwark', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbulwarklaw', 'reunioncompoundauctioncompoundauctionbulwarkmark']);

cmd('yieldbulwark', 'Hunter guild hall yield-compound-auction-compound-auction bulwark precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbulwark', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbulwarklaw', 'resonancecompoundauctioncompoundauctionbulwarkmark']);

cmd('panelbulwark', 'Heir-war panel-compound-auction-compound-auction bulwark precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbulwark', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBulwarkMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBulwarkRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BULWARK', precedentCounter: 'panelCompoundAuctionCompoundAuctionBulwarkPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BULWARK_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbulwarklaw', 'sunsetcompoundauctioncompoundauctionbulwarkmark']);
}
