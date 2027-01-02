// Novel wave-261 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackpeletower, dissentpeletower, lockpeletower, forfeitpeletower, reprievepeletower, royaltypeletower, reunionpeletower, resonancepeletower, sunsetpeletower.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave261(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 261: buyback peletowers, dissent peletowers, lock
// peletowers, forfeit peletowers, reprieve peletowers, royalty
// peletowers, reunion peletowers, resonance peletowers, sunset
// peletowers.
// Compound-auction-compound-auction peletower precedents /
// compound-auction peletower precedents + forgery compounding,
// dissent peletower precedents + claim compounding, lock peletower
// precedents + ultimate compounding, forfeit peletower precedents
// + endowment compounding, reprieve peletower precedents +
// release compounding, royalty peletower precedents + graduation
// compounding, reunion peletower precedents + dividend
// compounding, resonance peletower precedents + yield
// compounding, sunset peletower precedents + panel compounding.
// All composed into wave 1–260 state: the peletower cites the
// wave-259 towerhouse skim pool by 15%), partner compounding marks
// that towerhouse skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-259
// towerhouse skim pools. Peletower-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower law/mark aliases already
// route to the older commands. No peletower-family name existed
// before; plain 'peletower'/'peletowers'/'sectpeletower' stay free.

cmd('buybackpeletower', 'Provenance buyback-compound-auction-compound-auction peletower precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackpeletower', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'buybackCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionpeletowerlaw', 'forgerycompoundauctioncompoundauctionpeletowermark']);

cmd('dissentpeletower', 'Precedent dissent-compound-auction-compound-auction peletower precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentpeletower', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'claimCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'dissentCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionpeletowerlaw', 'claimcompoundauctioncompoundauctionpeletowermark']);

cmd('lockpeletower', 'Raid lock-compound-auction-compound-auction peletower precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockpeletower', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'lockCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionpeletowerlaw', 'ultimatecompoundauctioncompoundauctionpeletowermark']);

cmd('forfeitpeletower', 'Regent forfeit-compound-auction-compound-auction peletower precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitpeletower', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionpeletowerlaw', 'endowmentcompoundauctioncompoundauctionpeletowermark']);

cmd('reprievepeletower', 'Stable league reprieve-compound-auction-compound-auction peletower precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievepeletower', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'releaseCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionpeletowerlaw', 'releasecompoundauctioncompoundauctionpeletowermark']);

cmd('royaltypeletower', 'Patent royalty-compound-auction-compound-auction peletower precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltypeletower', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'graduationCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionpeletowerlaw', 'graduationcompoundauctioncompoundauctionpeletowermark']);

cmd('reunionpeletower', 'Pet syndicate reunion-compound-auction-compound-auction peletower precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionpeletower', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'dividendCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'reunionCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionpeletowerlaw', 'dividendcompoundauctioncompoundauctionpeletowermark']);

cmd('resonancepeletower', 'Hunter guild hall resonance-compound-auction-compound-auction peletower precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancepeletower', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'yieldCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionpeletowerlaw', 'yieldcompoundauctioncompoundauctionpeletowermark']);

cmd('sunsetpeletower', 'Heir-war sunset-compound-auction-compound-auction peletower precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetpeletower', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', compoundCounter: 'panelCompoundAuctionCompoundAuctionPeletowerMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionPeletowerRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PELETOWER', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionPeletowerPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PELETOWER_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionpeletowerlaw', 'panelcompoundauctioncompoundauctionpeletowermark']);
}
