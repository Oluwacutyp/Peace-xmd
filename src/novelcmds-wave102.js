// Novel wave-102 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybailey, claimbailey, ultimatebailey, endowmentbailey, releasebailey, graduationbailey, dividendbailey, yieldbailey, panelbailey.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave102(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 102: forgery baileys, claim baileys, ultimate
// baileys, endowment baileys, release baileys, graduation
// baileys, dividend baileys, yield baileys, panel baileys.
// compound-auction bailey precedents + buyback compounding,
// claim bailey precedents + dissent compounding, ultimate
// bailey precedents + lock compounding, endowment bailey
// precedents + forfeit compounding, release bailey precedents
// + reprieve compounding, graduation bailey precedents +
// royalty compounding, dividend bailey precedents + reunion
// compounding, yield bailey precedents + resonance
// compounding, panel bailey precedents + sunset compounding.
// All composed into wave 1–101 state: the bailey cites the
// wave-100 motte skim pool by 15%), first-in-pair compounding
// marks that motte skim pool (+10% growth atop each new
// wave 100 motte skim pools. Bailey-suffixed law/mark aliases
// and counters complement wave 101's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte law/mark aliases already
// in the registry before wave 101 (plain 'tablet' already

cmd('forgerybailey', 'Provenance forgery-compound-auction-compound-auction bailey precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybailey', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbaileylaw', 'buybackcompoundauctioncompoundauctionbaileymark']);

cmd('claimbailey', 'Precedent claim-compound-auction-compound-auction bailey precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbailey', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'claimCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbaileylaw', 'dissentcompoundauctioncompoundauctionbaileymark']);

cmd('ultimatebailey', 'Raid ultimate-compound-auction-compound-auction bailey precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebailey', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'lockCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbaileylaw', 'lockcompoundauctioncompoundauctionbaileymark']);

cmd('endowmentbailey', 'Regent endowment-compound-auction-compound-auction bailey precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbailey', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbaileylaw', 'forfeitcompoundauctioncompoundauctionbaileymark']);

cmd('releasebailey', 'Stable league release-compound-auction-compound-auction bailey precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebailey', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbaileylaw', 'reprievecompoundauctioncompoundauctionbaileymark']);

cmd('graduationbailey', 'Lineage graduation-compound-auction-compound-auction bailey precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbailey', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbaileylaw', 'royaltycompoundauctioncompoundauctionbaileymark']);

cmd('dividendbailey', 'Pet syndicate dividend-compound-auction-compound-auction bailey precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbailey', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbaileylaw', 'reunioncompoundauctioncompoundauctionbaileymark']);

cmd('yieldbailey', 'Hunter guild hall yield-compound-auction-compound-auction bailey precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbailey', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbaileylaw', 'resonancecompoundauctioncompoundauctionbaileymark']);

cmd('panelbailey', 'Heir-war panel-compound-auction-compound-auction bailey precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbailey', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBaileyMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBaileyRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BAILEY', precedentCounter: 'panelCompoundAuctionCompoundAuctionBaileyPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BAILEY_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbaileylaw', 'sunsetcompoundauctioncompoundauctionbaileymark']);
}
