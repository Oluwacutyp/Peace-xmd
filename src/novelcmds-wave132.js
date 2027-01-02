// Novel wave-132 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybarbette, claimbarbette, ultimatebarbette, endowmentbarbette, releasebarbette, graduationbarbette, dividendbarbette, yieldbarbette, panelbarbette.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave132(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 132: forgery barbettes, claim barbettes, ultimate
// barbettes, endowment barbettes, release barbettes, graduation
// barbettes, dividend barbettes, yield barbettes, panel barbettes.
// compound-auction barbette precedents + buyback compounding,
// claim barbette precedents + dissent compounding, ultimate
// barbette precedents + lock compounding, endowment barbette
// precedents + forfeit compounding, release barbette precedents
// + reprieve compounding, graduation barbette precedents +
// royalty compounding, dividend barbette precedents + reunion
// compounding, yield barbette precedents + resonance
// compounding, panel barbette precedents + sunset compounding.
// All composed into wave 1–131 state: the barbette cites the
// wave-130 curtain skim pool by 15%), first-in-pair compounding
// marks that barbette skim pool (+10% growth atop each new
// wave-130 curtain skim pools. Barbette-suffixed law/mark aliases
// and counters complement wave 131's first-in-pair half: the
// route to the older commands. Barbette-family names complement
// wave 131's first-in-pair half (plain 'tablet' already

cmd('forgerybarbette', 'Provenance forgery-compound-auction-compound-auction barbette precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybarbette', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbarbettelaw', 'buybackcompoundauctioncompoundauctionbarbettemark']);

cmd('claimbarbette', 'Precedent claim-compound-auction-compound-auction barbette precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbarbette', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'claimCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbarbettelaw', 'dissentcompoundauctioncompoundauctionbarbettemark']);

cmd('ultimatebarbette', 'Raid ultimate-compound-auction-compound-auction barbette precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebarbette', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'lockCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbarbettelaw', 'lockcompoundauctioncompoundauctionbarbettemark']);

cmd('endowmentbarbette', 'Regent endowment-compound-auction-compound-auction barbette precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbarbette', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbarbettelaw', 'forfeitcompoundauctioncompoundauctionbarbettemark']);

cmd('releasebarbette', 'Stable league release-compound-auction-compound-auction barbette precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebarbette', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbarbettelaw', 'reprievecompoundauctioncompoundauctionbarbettemark']);

cmd('graduationbarbette', 'Lineage graduation-compound-auction-compound-auction barbette precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbarbette', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbarbettelaw', 'royaltycompoundauctioncompoundauctionbarbettemark']);

cmd('dividendbarbette', 'Pet syndicate dividend-compound-auction-compound-auction barbette precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbarbette', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbarbettelaw', 'reunioncompoundauctioncompoundauctionbarbettemark']);

cmd('yieldbarbette', 'Hunter guild hall yield-compound-auction-compound-auction barbette precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbarbette', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbarbettelaw', 'resonancecompoundauctioncompoundauctionbarbettemark']);

cmd('panelbarbette', 'Heir-war panel-compound-auction-compound-auction barbette precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbarbette', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'panelCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbarbettelaw', 'sunsetcompoundauctioncompoundauctionbarbettemark']);
}
