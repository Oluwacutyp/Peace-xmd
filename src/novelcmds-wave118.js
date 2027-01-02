// Novel wave-118 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryturret, claimturret, ultimateturret, endowmentturret, releaseturret, graduationturret, dividendturret, yieldturret, panelturret.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave118(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 118: forgery turrets, claim turrets, ultimate
// turrets, endowment turrets, release turrets,
// graduation turrets, dividend turrets, yield turrets,
// panel turrets.
// compound-auction turret precedents + buyback compounding,
// claim turret precedents + dissent compounding, ultimate
// turret precedents + lock compounding, endowment turret
// precedents + forfeit compounding, release turret precedents
// + reprieve compounding, graduation turret precedents +
// royalty compounding, dividend turret precedents + reunion
// compounding, yield turret precedents + resonance
// compounding, panel turret precedents + sunset compounding.
// All composed into wave 1–117 state: the turret cites the
// wave-116 crenellation skim pool by 15%), first-in-pair compounding
// marks that crenellation skim pool (+10% growth atop each new
// wave 116 crenellation skim pools. Turret-suffixed law/mark aliases
// and counters complement wave 117's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/turret law/mark aliases already
// route to the older commands. Turret-family names complement
// wave 117's first-in-pair half (plain 'tablet' already

cmd('forgeryturret', 'Provenance forgery-compound-auction-compound-auction turret precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryturret', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionturretlaw', 'buybackcompoundauctioncompoundauctionturretmark']);

cmd('claimturret', 'Precedent claim-compound-auction-compound-auction turret precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimturret', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'claimCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionturretlaw', 'dissentcompoundauctioncompoundauctionturretmark']);

cmd('ultimateturret', 'Raid ultimate-compound-auction-compound-auction turret precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateturret', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'lockCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionturretlaw', 'lockcompoundauctioncompoundauctionturretmark']);

cmd('endowmentturret', 'Regent endowment-compound-auction-compound-auction turret precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentturret', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionturretlaw', 'forfeitcompoundauctioncompoundauctionturretmark']);

cmd('releaseturret', 'Stable league release-compound-auction-compound-auction turret precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseturret', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionturretlaw', 'reprievecompoundauctioncompoundauctionturretmark']);

cmd('graduationturret', 'Lineage graduation-compound-auction-compound-auction turret precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationturret', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionturretlaw', 'royaltycompoundauctioncompoundauctionturretmark']);

cmd('dividendturret', 'Pet syndicate dividend-compound-auction-compound-auction turret precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendturret', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionturretlaw', 'reunioncompoundauctioncompoundauctionturretmark']);

cmd('yieldturret', 'Hunter guild hall yield-compound-auction-compound-auction turret precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldturret', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionturretlaw', 'resonancecompoundauctioncompoundauctionturretmark']);

cmd('panelturret', 'Heir-war panel-compound-auction-compound-auction turret precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelturret', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'panelCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionturretlaw', 'sunsetcompoundauctioncompoundauctionturretmark']);
}
