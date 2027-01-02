// Novel wave-172 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybastionette, claimbastionette, ultimatebastionette, endowmentbastionette, releasebastionette, graduationbastionette, dividendbastionette, yieldbastionette, panelbastionette.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave172(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 172: forgery bastionettes, claim bastionettes, ultimate
// bastionettes, endowment bastionettes, release bastionettes, graduation
// bastionettes, dividend bastionettes, yield bastionettes, panel bastionettes.
// compound-auction bastionette precedents + buyback compounding,
// claim bastionette precedents + dissent compounding, ultimate
// bastionette precedents + lock compounding, endowment bastionette
// precedents + forfeit compounding, release bastionette precedents
// + reprieve compounding, graduation bastionette precedents +
// royalty compounding, dividend bastionette precedents + reunion
// compounding, yield bastionette precedents + resonance
// compounding, panel bastionette precedents + sunset compounding.
// All composed into wave 1–171 state: the bastionette cites the
// wave-170 berm skim pool by 15%), first-in-pair compounding
// marks that berm skim pool (+10% growth atop each new
// wave-170 berm skim pools. Bastionette-suffixed law/mark aliases
// and counters complement wave 171's first-in-pair half: the
// route to the older commands. Bastionette-family names complement
// wave 171's first-in-pair half (plain 'tablet' already

cmd('forgerybastionette', 'Provenance forgery-compound-auction-compound-auction bastionette precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybastionette', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbastionettelaw', 'buybackcompoundauctioncompoundauctionbastionettemark']);

cmd('claimbastionette', 'Precedent claim-compound-auction-compound-auction bastionette precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbastionette', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'claimCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbastionettelaw', 'dissentcompoundauctioncompoundauctionbastionettemark']);

cmd('ultimatebastionette', 'Raid ultimate-compound-auction-compound-auction bastionette precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebastionette', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'lockCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbastionettelaw', 'lockcompoundauctioncompoundauctionbastionettemark']);

cmd('endowmentbastionette', 'Regent endowment-compound-auction-compound-auction bastionette precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbastionette', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbastionettelaw', 'forfeitcompoundauctioncompoundauctionbastionettemark']);

cmd('releasebastionette', 'Stable league release-compound-auction-compound-auction bastionette precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebastionette', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbastionettelaw', 'reprievecompoundauctioncompoundauctionbastionettemark']);

cmd('graduationbastionette', 'Lineage graduation-compound-auction-compound-auction bastionette precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbastionette', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbastionettelaw', 'royaltycompoundauctioncompoundauctionbastionettemark']);

cmd('dividendbastionette', 'Pet syndicate dividend-compound-auction-compound-auction bastionette precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbastionette', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbastionettelaw', 'reunioncompoundauctioncompoundauctionbastionettemark']);

cmd('yieldbastionette', 'Hunter guild hall yield-compound-auction-compound-auction bastionette precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbastionette', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbastionettelaw', 'resonancecompoundauctioncompoundauctionbastionettemark']);

cmd('panelbastionette', 'Heir-war panel-compound-auction-compound-auction bastionette precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbastionette', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'panelCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbastionettelaw', 'sunsetcompoundauctioncompoundauctionbastionettemark']);
}
