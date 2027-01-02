// Novel wave-271 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackgatehouse, dissentgatehouse, lockgatehouse, forfeitgatehouse, reprievegatehouse, royaltygatehouse, reuniongatehouse, resonancegatehouse, sunsetgatehouse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave271(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 271: buyback gatehouses, dissent gatehouses, lock
// gatehouses, forfeit gatehouses, reprieve gatehouses, royalty
// gatehouses, reunion gatehouses, resonance gatehouses, sunset
// gatehouses.
// Compound-auction-compound-auction gatehouse precedents +
// partner compounding: buyback gatehouse precedents + forgery
// compounding, dissent gatehouse precedents + claim compounding,
// lock gatehouse precedents + ultimate compounding, forfeit
// gatehouse precedents + endowment compounding, reprieve
// gatehouse precedents + release compounding, royalty gatehouse
// precedents + graduation compounding, reunion gatehouse
// precedents + dividend compounding, resonance gatehouse
// precedents + yield compounding, sunset gatehouse precedents +
// panel compounding.
// All composed into wave 1–270 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-269 fortkeep skim pool by 15%, partner compounding
// marks that fortkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-269
// fortkeep skim pools. Gatehouse-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse-suffixed
// law/mark aliases already route to the older commands. No
// gatehouse-family name existed before; plain
// 'gatehouse'/'gatehouses'/'sectgatehouse' stay free.

cmd('buybackgatehouse', 'Provenance buyback-compound-auction-compound-auction gatehouse precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackgatehouse', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiongatehouselaw', 'forgerycompoundauctioncompoundauctiongatehousemark']);

cmd('dissentgatehouse', 'Precedent dissent-compound-auction-compound-auction gatehouse precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentgatehouse', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'claimCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiongatehouselaw', 'claimcompoundauctioncompoundauctiongatehousemark']);

cmd('lockgatehouse', 'Raid lock-compound-auction-compound-auction gatehouse precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockgatehouse', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'lockCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiongatehouselaw', 'ultimatecompoundauctioncompoundauctiongatehousemark']);

cmd('forfeitgatehouse', 'Regent forfeit-compound-auction-compound-auction gatehouse precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitgatehouse', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiongatehouselaw', 'endowmentcompoundauctioncompoundauctiongatehousemark']);

cmd('reprievegatehouse', 'Stable league reprieve-compound-auction-compound-auction gatehouse precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievegatehouse', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiongatehouselaw', 'releasecompoundauctioncompoundauctiongatehousemark']);

cmd('royaltygatehouse', 'Patent royalty-compound-auction-compound-auction gatehouse precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltygatehouse', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiongatehouselaw', 'graduationcompoundauctioncompoundauctiongatehousemark']);

cmd('reuniongatehouse', 'Pet syndicate reunion-compound-auction-compound-auction gatehouse precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniongatehouse', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiongatehouselaw', 'dividendcompoundauctioncompoundauctiongatehousemark']);

cmd('resonancegatehouse', 'Hunter guild hall resonance-compound-auction-compound-auction gatehouse precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancegatehouse', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiongatehouselaw', 'yieldcompoundauctioncompoundauctiongatehousemark']);

cmd('sunsetgatehouse', 'Heir-war sunset-compound-auction-compound-auction gatehouse precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetgatehouse', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', compoundCounter: 'panelCompoundAuctionCompoundAuctionGatehouseMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionGatehouseRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEHOUSE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionGatehousePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEHOUSE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiongatehouselaw', 'panelcompoundauctioncompoundauctiongatehousemark']);
}
