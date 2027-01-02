// Novel wave-177 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackorillon, dissentorillon, lockorillon, forfeitorillon, reprieveorillon, royaltyorillon, reunionorillon, resonanceorillon, sunsetorillon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave177(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 177: buyback orillons, dissent orillons, lock
// orillons, forfeit orillons, reprieve orillons, royalty
// orillons, reunion orillons, resonance orillons, sunset
// orillons.
// Compound-auction-compound-auction orillon precedents /
// compound-auction orillon precedents + forgery compounding,
// dissent orillon precedents + claim compounding, lock orillon
// precedents + ultimate compounding, forfeit orillon precedents
// + endowment compounding, reprieve orillon precedents +
// release compounding, royalty orillon precedents + graduation
// compounding, reunion orillon precedents + dividend
// compounding, resonance orillon precedents + yield
// compounding, sunset orillon precedents + panel compounding.
// All composed into wave 1–176 state: the orillon cites the
// wave-175 cavalier skim pool by 15%), partner compounding marks
// that cavalier skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-175
// cavalier skim pools. Orillon-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon law/mark aliases already
// route to the older commands. No orillon-family name existed
// 'orillon'/'orillons'/'sectorillon' stay free.

cmd('buybackorillon', 'Provenance buyback-compound-auction-compound-auction orillon precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackorillon', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'buybackCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionorillonlaw', 'forgerycompoundauctioncompoundauctionorillonmark']);

cmd('dissentorillon', 'Precedent dissent-compound-auction-compound-auction orillon precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentorillon', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'claimCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'dissentCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionorillonlaw', 'claimcompoundauctioncompoundauctionorillonmark']);

cmd('lockorillon', 'Raid lock-compound-auction-compound-auction orillon precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockorillon', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'lockCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionorillonlaw', 'ultimatecompoundauctioncompoundauctionorillonmark']);

cmd('forfeitorillon', 'Regent forfeit-compound-auction-compound-auction orillon precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitorillon', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionorillonlaw', 'endowmentcompoundauctioncompoundauctionorillonmark']);

cmd('reprieveorillon', 'Stable league reprieve-compound-auction-compound-auction orillon precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveorillon', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'releaseCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionorillonlaw', 'releasecompoundauctioncompoundauctionorillonmark']);

cmd('royaltyorillon', 'Patent royalty-compound-auction-compound-auction orillon precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyorillon', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'graduationCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionorillonlaw', 'graduationcompoundauctioncompoundauctionorillonmark']);

cmd('reunionorillon', 'Pet syndicate reunion-compound-auction-compound-auction orillon precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionorillon', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'dividendCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'reunionCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionorillonlaw', 'dividendcompoundauctioncompoundauctionorillonmark']);

cmd('resonanceorillon', 'Hunter guild hall resonance-compound-auction-compound-auction orillon precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceorillon', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'yieldCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionorillonlaw', 'yieldcompoundauctioncompoundauctionorillonmark']);

cmd('sunsetorillon', 'Heir-war sunset-compound-auction-compound-auction orillon precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetorillon', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', compoundCounter: 'panelCompoundAuctionCompoundAuctionOrillonMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionOrillonRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ORILLON', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionOrillonPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ORILLON_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionorillonlaw', 'panelcompoundauctioncompoundauctionorillonmark']);
}
