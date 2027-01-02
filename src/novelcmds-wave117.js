// Novel wave-117 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackturret, dissentturret, lockturret, forfeitturret, reprieveturret, royaltyturret, reunionturret, resonanceturret, sunsetturret.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave117(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 117: buyback turrets, dissent turrets, lock
// turrets, forfeit turrets, reprieve turrets, royalty
// turrets, reunion turrets, resonance turrets, sunset
// turrets.
// Compound-auction-compound-auction turret precedents /
// compound-auction turret precedents + forgery compounding,
// dissent turret precedents + claim compounding, lock turret
// precedents + ultimate compounding, forfeit turret precedents
// + endowment compounding, reprieve turret precedents +
// release compounding, royalty turret precedents + graduation
// compounding, reunion turret precedents + dividend
// compounding, resonance turret precedents + yield
// compounding, sunset turret precedents + panel compounding.
// All composed into wave 1–116 state: the turret cites the
// wave-115 crenellation skim pool by 15%), partner compounding marks
// that crenellation skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 117
// crenellation skim pools. Turret-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation law/mark aliases already
// route to the older commands. No turret-family name existed
// 'turret'/'turrets'/'sectturret' stay free.

cmd('buybackturret', 'Provenance buyback-compound-auction-compound-auction turret precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackturret', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionturretlaw', 'forgerycompoundauctioncompoundauctionturretmark']);

cmd('dissentturret', 'Precedent dissent-compound-auction-compound-auction turret precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentturret', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'claimCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionturretlaw', 'claimcompoundauctioncompoundauctionturretmark']);

cmd('lockturret', 'Raid lock-compound-auction-compound-auction turret precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockturret', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'lockCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionturretlaw', 'ultimatecompoundauctioncompoundauctionturretmark']);

cmd('forfeitturret', 'Regent forfeit-compound-auction-compound-auction turret precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitturret', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionturretlaw', 'endowmentcompoundauctioncompoundauctionturretmark']);

cmd('reprieveturret', 'Stable league reprieve-compound-auction-compound-auction turret precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveturret', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionturretlaw', 'releasecompoundauctioncompoundauctionturretmark']);

cmd('royaltyturret', 'Patent royalty-compound-auction-compound-auction turret precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyturret', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionturretlaw', 'graduationcompoundauctioncompoundauctionturretmark']);

cmd('reunionturret', 'Pet syndicate reunion-compound-auction-compound-auction turret precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionturret', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionturretlaw', 'dividendcompoundauctioncompoundauctionturretmark']);

cmd('resonanceturret', 'Hunter guild hall resonance-compound-auction-compound-auction turret precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceturret', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionturretlaw', 'yieldcompoundauctioncompoundauctionturretmark']);

cmd('sunsetturret', 'Heir-war sunset-compound-auction-compound-auction turret precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetturret', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', compoundCounter: 'panelCompoundAuctionCompoundAuctionTurretMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTurretRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TURRET', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTurretPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TURRET_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionturretlaw', 'panelcompoundauctioncompoundauctionturretmark']);
}
