// Novel wave-174 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerydemilune, claimdemilune, ultimatedemilune, endowmentdemilune, releasedemilune, graduationdemilune, dividenddemilune, yielddemilune, paneldemilune.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave174(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 174: forgery demilunes, claim demilunes, ultimate
// demilunes, endowment demilunes, release demilunes, graduation
// demilunes, dividend demilunes, yield demilunes, panel demilunes.
// compound-auction demilune precedents + buyback compounding,
// claim demilune precedents + dissent compounding, ultimate
// demilune precedents + lock compounding, endowment demilune
// precedents + forfeit compounding, release demilune precedents
// + reprieve compounding, graduation demilune precedents +
// royalty compounding, dividend demilune precedents + reunion
// compounding, yield demilune precedents + resonance
// compounding, panel demilune precedents + sunset compounding.
// All composed into wave 1–173 state: the demilune cites the
// wave-172 bastionette skim pool by 15%), first-in-pair compounding
// marks that bastionette skim pool (+10% growth atop each new
// wave-172 bastionette skim pools. Demilune-suffixed law/mark aliases
// and counters complement wave 173's first-in-pair half: the
// route to the older commands. Demilune-family names complement
// wave 173's first-in-pair half (plain 'tablet' already

cmd('forgerydemilune', 'Provenance forgery-compound-auction-compound-auction demilune precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerydemilune', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiondemilunelaw', 'buybackcompoundauctioncompoundauctiondemilunemark']);

cmd('claimdemilune', 'Precedent claim-compound-auction-compound-auction demilune precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimdemilune', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'claimCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiondemilunelaw', 'dissentcompoundauctioncompoundauctiondemilunemark']);

cmd('ultimatedemilune', 'Raid ultimate-compound-auction-compound-auction demilune precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatedemilune', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'lockCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiondemilunelaw', 'lockcompoundauctioncompoundauctiondemilunemark']);

cmd('endowmentdemilune', 'Regent endowment-compound-auction-compound-auction demilune precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentdemilune', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiondemilunelaw', 'forfeitcompoundauctioncompoundauctiondemilunemark']);

cmd('releasedemilune', 'Stable league release-compound-auction-compound-auction demilune precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasedemilune', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiondemilunelaw', 'reprievecompoundauctioncompoundauctiondemilunemark']);

cmd('graduationdemilune', 'Lineage graduation-compound-auction-compound-auction demilune precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationdemilune', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiondemilunelaw', 'royaltycompoundauctioncompoundauctiondemilunemark']);

cmd('dividenddemilune', 'Pet syndicate dividend-compound-auction-compound-auction demilune precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividenddemilune', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiondemilunelaw', 'reunioncompoundauctioncompoundauctiondemilunemark']);

cmd('yielddemilune', 'Hunter guild hall yield-compound-auction-compound-auction demilune precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yielddemilune', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiondemilunelaw', 'resonancecompoundauctioncompoundauctiondemilunemark']);

cmd('paneldemilune', 'Heir-war panel-compound-auction-compound-auction demilune precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneldemilune', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionDemiluneMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionDemiluneRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DEMILUNE', precedentCounter: 'panelCompoundAuctionCompoundAuctionDemilunePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DEMILUNE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiondemilunelaw', 'sunsetcompoundauctioncompoundauctiondemilunemark']);
}
