// Novel wave-233 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackpalanka, dissentpalanka, lockpalanka, forfeitpalanka, reprievepalanka, royaltypalanka, reunionpalanka, resonancepalanka, sunsetpalanka.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave233(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 233: buyback palankas, dissent palankas, lock
// palankas, forfeit palankas, reprieve palankas, royalty
// palankas, reunion palankas, resonance palankas, sunset
// palankas.
// Compound-auction-compound-auction palanka precedents /
// compound-auction palanka precedents + forgery compounding,
// dissent palanka precedents + claim compounding, lock palanka
// precedents + ultimate compounding, forfeit palanka precedents
// + endowment compounding, reprieve palanka precedents +
// release compounding, royalty palanka precedents + graduation
// compounding, reunion palanka precedents + dividend
// compounding, resonance palanka precedents + yield
// compounding, sunset palanka precedents + panel compounding.
// All composed into wave 1–232 state: the palanka cites the
// wave-231 fraise skim pool by 15%), partner compounding marks
// that fraise skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-231
// fraise skim pools. Palanka-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka law/mark aliases already
// route to the older commands. No palanka-family name existed
// before; plain 'palanka'/'palankas'/'sectpalanka' stay free.

cmd('buybackpalanka', 'Provenance buyback-compound-auction-compound-auction palanka precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackpalanka', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'buybackCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionpalankalaw', 'forgerycompoundauctioncompoundauctionpalankamark']);

cmd('dissentpalanka', 'Precedent dissent-compound-auction-compound-auction palanka precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentpalanka', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'claimCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'dissentCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionpalankalaw', 'claimcompoundauctioncompoundauctionpalankamark']);

cmd('lockpalanka', 'Raid lock-compound-auction-compound-auction palanka precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockpalanka', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'lockCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionpalankalaw', 'ultimatecompoundauctioncompoundauctionpalankamark']);

cmd('forfeitpalanka', 'Regent forfeit-compound-auction-compound-auction palanka precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitpalanka', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionpalankalaw', 'endowmentcompoundauctioncompoundauctionpalankamark']);

cmd('reprievepalanka', 'Stable league reprieve-compound-auction-compound-auction palanka precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievepalanka', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'releaseCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionpalankalaw', 'releasecompoundauctioncompoundauctionpalankamark']);

cmd('royaltypalanka', 'Patent royalty-compound-auction-compound-auction palanka precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltypalanka', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'graduationCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionpalankalaw', 'graduationcompoundauctioncompoundauctionpalankamark']);

cmd('reunionpalanka', 'Pet syndicate reunion-compound-auction-compound-auction palanka precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionpalanka', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'dividendCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'reunionCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionpalankalaw', 'dividendcompoundauctioncompoundauctionpalankamark']);

cmd('resonancepalanka', 'Hunter guild hall resonance-compound-auction-compound-auction palanka precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancepalanka', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'yieldCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionpalankalaw', 'yieldcompoundauctioncompoundauctionpalankamark']);

cmd('sunsetpalanka', 'Heir-war sunset-compound-auction-compound-auction palanka precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetpalanka', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', compoundCounter: 'panelCompoundAuctionCompoundAuctionPalankaMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionPalankaRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionPalankaPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionpalankalaw', 'panelcompoundauctioncompoundauctionpalankamark']);
}
