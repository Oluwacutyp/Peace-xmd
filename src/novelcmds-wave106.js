// Novel wave-106 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerydonjon, claimdonjon, ultimatedonjon, endowmentdonjon, releasedonjon, graduationdonjon, dividenddonjon, yielddonjon, paneldonjon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave106(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 106: forgery donjons, claim donjons, ultimate
// donjons, endowment donjons, release donjons, graduation
// donjons, dividend donjons, yield donjons, panel donjons.
// compound-auction donjon precedents + buyback compounding,
// claim donjon precedents + dissent compounding, ultimate donjon
// precedents + lock compounding, endowment donjon precedents
// + forfeit compounding, release donjon precedents +
// reprieve compounding, graduation donjon precedents + royalty
// compounding, dividend donjon precedents + reunion
// compounding, yield donjon precedents + resonance
// compounding, panel donjon precedents + sunset compounding.
// All composed into wave 1–105 state: the donjon cites the
// wave-104 keep skim pool by 15%), first-in-pair compounding
// marks that keep skim pool (+10% growth atop each new
// wave 104 keep skim pools. Donjon-suffixed law/mark aliases
// and counters complement wave 105's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep law/mark aliases already
// route to the older commands. Donjon-family names complement
// wave 105's first-in-pair half (plain 'tablet' already

cmd('forgerydonjon', 'Provenance forgery-compound-auction-compound-auction donjon precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerydonjon', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'buybackCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiondonjonlaw', 'buybackcompoundauctioncompoundauctiondonjonmark']);

cmd('claimdonjon', 'Precedent claim-compound-auction-compound-auction donjon precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimdonjon', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'dissentCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'claimCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiondonjonlaw', 'dissentcompoundauctioncompoundauctiondonjonmark']);

cmd('ultimatedonjon', 'Raid ultimate-compound-auction-compound-auction donjon precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatedonjon', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'lockCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiondonjonlaw', 'lockcompoundauctioncompoundauctiondonjonmark']);

cmd('endowmentdonjon', 'Regent endowment-compound-auction-compound-auction donjon precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentdonjon', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiondonjonlaw', 'forfeitcompoundauctioncompoundauctiondonjonmark']);

cmd('releasedonjon', 'Stable league release-compound-auction-compound-auction donjon precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasedonjon', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'releaseCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiondonjonlaw', 'reprievecompoundauctioncompoundauctiondonjonmark']);

cmd('graduationdonjon', 'Lineage graduation-compound-auction-compound-auction donjon precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationdonjon', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'graduationCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiondonjonlaw', 'royaltycompoundauctioncompoundauctiondonjonmark']);

cmd('dividenddonjon', 'Pet syndicate dividend-compound-auction-compound-auction donjon precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividenddonjon', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'reunionCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'dividendCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiondonjonlaw', 'reunioncompoundauctioncompoundauctiondonjonmark']);

cmd('yielddonjon', 'Hunter guild hall yield-compound-auction-compound-auction donjon precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yielddonjon', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'yieldCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiondonjonlaw', 'resonancecompoundauctioncompoundauctiondonjonmark']);

cmd('paneldonjon', 'Heir-war panel-compound-auction-compound-auction donjon precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneldonjon', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionDonjonMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionDonjonRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DONJON', precedentCounter: 'panelCompoundAuctionCompoundAuctionDonjonPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DONJON_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiondonjonlaw', 'sunsetcompoundauctioncompoundauctiondonjonmark']);
}
