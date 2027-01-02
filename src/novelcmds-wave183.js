// Novel wave-183 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktalus, dissenttalus, locktalus, forfeittalus, reprievetalus, royaltytalus, reuniontalus, resonancetalus, sunsettalus.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave183(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 183: buyback taluses, dissent taluses, lock
// taluses, forfeit taluses, reprieve taluses, royalty
// taluses, reunion taluses, resonance taluses, sunset
// taluses.
// Compound-auction-compound-auction talus precedents /
// compound-auction talus precedents + forgery compounding,
// dissent talus precedents + claim compounding, lock talus
// precedents + ultimate compounding, forfeit talus precedents
// + endowment compounding, reprieve talus precedents +
// release compounding, royalty talus precedents + graduation
// compounding, reunion talus precedents + dividend
// compounding, resonance talus precedents + yield
// compounding, sunset talus precedents + panel compounding.
// All composed into wave 1–182 state: the talus cites the
// wave-181 covertway skim pool by 15%), partner compounding marks
// that covertway skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-181
// covertway skim pools. Talus-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus law/mark aliases already
// route to the older commands. No talus-family name existed
// 'talus'/'taluses'/'secttalus' stay free.

cmd('buybacktalus', 'Provenance buyback-compound-auction-compound-auction talus precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktalus', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontaluslaw', 'forgerycompoundauctioncompoundauctiontalusmark']);

cmd('dissenttalus', 'Precedent dissent-compound-auction-compound-auction talus precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttalus', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'claimCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontaluslaw', 'claimcompoundauctioncompoundauctiontalusmark']);

cmd('locktalus', 'Raid lock-compound-auction-compound-auction talus precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktalus', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'lockCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontaluslaw', 'ultimatecompoundauctioncompoundauctiontalusmark']);

cmd('forfeittalus', 'Regent forfeit-compound-auction-compound-auction talus precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittalus', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontaluslaw', 'endowmentcompoundauctioncompoundauctiontalusmark']);

cmd('reprievetalus', 'Stable league reprieve-compound-auction-compound-auction talus precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetalus', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontaluslaw', 'releasecompoundauctioncompoundauctiontalusmark']);

cmd('royaltytalus', 'Patent royalty-compound-auction-compound-auction talus precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytalus', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontaluslaw', 'graduationcompoundauctioncompoundauctiontalusmark']);

cmd('reuniontalus', 'Pet syndicate reunion-compound-auction-compound-auction talus precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontalus', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontaluslaw', 'dividendcompoundauctioncompoundauctiontalusmark']);

cmd('resonancetalus', 'Hunter guild hall resonance-compound-auction-compound-auction talus precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetalus', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontaluslaw', 'yieldcompoundauctioncompoundauctiontalusmark']);

cmd('sunsettalus', 'Heir-war sunset-compound-auction-compound-auction talus precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettalus', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', compoundCounter: 'panelCompoundAuctionCompoundAuctionTalusMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTalusRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TALUS', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTalusPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TALUS_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontaluslaw', 'panelcompoundauctioncompoundauctiontalusmark']);
}
