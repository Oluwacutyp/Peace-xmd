// Novel wave-197 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacksalient, dissentsalient, locksalient, forfeitsalient, reprievesalient, royaltysalient, reunionsalient, resonancesalient, sunsetsalient.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave197(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 197: buyback salients, dissent salients, lock
// salients, forfeit salients, reprieve salients, royalty
// salients, reunion salients, resonance salients, sunset
// salients.
// Compound-auction-compound-auction salient precedents /
// compound-auction salient precedents + forgery compounding,
// dissent salient precedents + claim compounding, lock salient
// precedents + ultimate compounding, forfeit salient precedents
// + endowment compounding, reprieve salient precedents +
// release compounding, royalty salient precedents + graduation
// compounding, reunion salient precedents + dividend
// compounding, resonance salient precedents + yield
// compounding, sunset salient precedents + panel compounding.
// All composed into wave 1–196 state: the salient cites the
// wave-195 escarp skim pool by 15%), partner compounding marks
// that escarp skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-195
// escarp skim pools. Salient-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient law/mark aliases already
// route to the older commands. No salient-family name existed
// 'salient'/'salients'/'sectsalient' stay free.

cmd('buybacksalient', 'Provenance buyback-compound-auction-compound-auction salient precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacksalient', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionsalientlaw', 'forgerycompoundauctioncompoundauctionsalientmark']);

cmd('dissentsalient', 'Precedent dissent-compound-auction-compound-auction salient precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentsalient', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'claimCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionsalientlaw', 'claimcompoundauctioncompoundauctionsalientmark']);

cmd('locksalient', 'Raid lock-compound-auction-compound-auction salient precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locksalient', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'lockCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionsalientlaw', 'ultimatecompoundauctioncompoundauctionsalientmark']);

cmd('forfeitsalient', 'Regent forfeit-compound-auction-compound-auction salient precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitsalient', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionsalientlaw', 'endowmentcompoundauctioncompoundauctionsalientmark']);

cmd('reprievesalient', 'Stable league reprieve-compound-auction-compound-auction salient precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievesalient', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionsalientlaw', 'releasecompoundauctioncompoundauctionsalientmark']);

cmd('royaltysalient', 'Patent royalty-compound-auction-compound-auction salient precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltysalient', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionsalientlaw', 'graduationcompoundauctioncompoundauctionsalientmark']);

cmd('reunionsalient', 'Pet syndicate reunion-compound-auction-compound-auction salient precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionsalient', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionsalientlaw', 'dividendcompoundauctioncompoundauctionsalientmark']);

cmd('resonancesalient', 'Hunter guild hall resonance-compound-auction-compound-auction salient precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancesalient', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionsalientlaw', 'yieldcompoundauctioncompoundauctionsalientmark']);

cmd('sunsetsalient', 'Heir-war sunset-compound-auction-compound-auction salient precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetsalient', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', compoundCounter: 'panelCompoundAuctionCompoundAuctionSalientMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionSalientRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SALIENT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionSalientPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SALIENT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionsalientlaw', 'panelcompoundauctioncompoundauctionsalientmark']);
}
