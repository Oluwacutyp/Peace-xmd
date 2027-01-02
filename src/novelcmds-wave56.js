// Novel wave-56 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerystele, claimstele, ultimatestele, endowmentstele, releasestele, graduationstele, dividendstele, yieldstele, panelstele.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave56(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 56: forgery steles, claim steles, ultimate steles,
// endowment steles, release steles, graduation steles,
// dividend steles, yield steles, panel steles.
// compound-auction stele precedents + buyback compounding,
// claim stele precedents + dissent compounding, ultimate
// stele precedents + lock compounding, endowment stele
// precedents + forfeit compounding, release stele precedents
// + reprieve compounding, graduation stele precedents +
// royalty compounding, dividend stele precedents + reunion
// compounding, yield stele precedents + resonance
// compounding, panel stele precedents + sunset compounding.
// All composed into wave 1–55 state: the stele cites the
// wave-54 scroll skim pool by 15%), first-in-pair compounding
// marks that scroll skim pool (+10% growth atop each new skim),
// Reuses the wave 23 compoundPrecedentCmd body over wave 54
// wave-51/52 tomes, the scroll-mark/scroll-law aliases to
// wave-53/54 scrolls and the first-in-pair stele-law / partner
// stele-mark aliases to wave-55 steles. Plain

cmd('forgerystele', 'Provenance forgery-compound-auction-compound-auction stele precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerystele', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'buybackCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionstelelaw', 'buybackcompoundauctioncompoundauctionstelemark']);

cmd('claimstele', 'Precedent claim-compound-auction-compound-auction stele precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimstele', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'dissentCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'claimCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionstelelaw', 'dissentcompoundauctioncompoundauctionstelemark']);

cmd('ultimatestele', 'Raid ultimate-compound-auction-compound-auction stele precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatestele', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'lockCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionstelelaw', 'lockcompoundauctioncompoundauctionstelemark']);

cmd('endowmentstele', 'Regent endowment-compound-auction-compound-auction stele precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentstele', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionstelelaw', 'forfeitcompoundauctioncompoundauctionstelemark']);

cmd('releasestele', 'Stable league release-compound-auction-compound-auction stele precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasestele', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'releaseCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionstelelaw', 'reprievecompoundauctioncompoundauctionstelemark']);

cmd('graduationstele', 'Lineage graduation-compound-auction-compound-auction stele precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationstele', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'graduationCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionstelelaw', 'royaltycompoundauctioncompoundauctionstelemark']);

cmd('dividendstele', 'Pet syndicate dividend-compound-auction-compound-auction stele precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendstele', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'reunionCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'dividendCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionstelelaw', 'reunioncompoundauctioncompoundauctionstelemark']);

cmd('yieldstele', 'Hunter guild hall yield-compound-auction-compound-auction stele precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldstele', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'yieldCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionstelelaw', 'resonancecompoundauctioncompoundauctionstelemark']);

cmd('panelstele', 'Heir-war panel-compound-auction-compound-auction stele precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelstele', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionSteleMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionSteleRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STELE', precedentCounter: 'panelCompoundAuctionCompoundAuctionStelePrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_STELE_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionstelelaw', 'sunsetcompoundauctioncompoundauctionstelemark']);
}
