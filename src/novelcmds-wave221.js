// Novel wave-221 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackblockhouse, dissentblockhouse, lockblockhouse, forfeitblockhouse, reprieveblockhouse, royaltyblockhouse, reunionblockhouse, resonanceblockhouse, sunsetblockhouse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave221(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 221: buyback blockhouses, dissent blockhouses, lock
// blockhouses, forfeit blockhouses, reprieve blockhouses, royalty
// blockhouses, reunion blockhouses, resonance blockhouses, sunset
// blockhouses.
// Compound-auction-compound-auction blockhouse precedents /
// compound-auction blockhouse precedents + forgery compounding,
// dissent blockhouse precedents + claim compounding, lock blockhouse
// precedents + ultimate compounding, forfeit blockhouse precedents
// + endowment compounding, reprieve blockhouse precedents +
// release compounding, royalty blockhouse precedents + graduation
// compounding, reunion blockhouse precedents + dividend
// compounding, resonance blockhouse precedents + yield
// compounding, sunset blockhouse precedents + panel compounding.
// All composed into wave 1–220 state: the blockhouse cites the
// wave-219 fascine skim pool by 15%), partner compounding marks
// that fascine skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-219
// fascine skim pools. Blockhouse-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse law/mark aliases already
// route to the older commands. No blockhouse-family name existed
// 'blockhouse'/'blockhouses'/'sectblockhouse' stay free.

cmd('buybackblockhouse', 'Provenance buyback-compound-auction-compound-auction blockhouse precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackblockhouse', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionblockhouselaw', 'forgerycompoundauctioncompoundauctionblockhousemark']);

cmd('dissentblockhouse', 'Precedent dissent-compound-auction-compound-auction blockhouse precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentblockhouse', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'claimCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionblockhouselaw', 'claimcompoundauctioncompoundauctionblockhousemark']);

cmd('lockblockhouse', 'Raid lock-compound-auction-compound-auction blockhouse precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockblockhouse', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'lockCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionblockhouselaw', 'ultimatecompoundauctioncompoundauctionblockhousemark']);

cmd('forfeitblockhouse', 'Regent forfeit-compound-auction-compound-auction blockhouse precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitblockhouse', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionblockhouselaw', 'endowmentcompoundauctioncompoundauctionblockhousemark']);

cmd('reprieveblockhouse', 'Stable league reprieve-compound-auction-compound-auction blockhouse precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveblockhouse', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionblockhouselaw', 'releasecompoundauctioncompoundauctionblockhousemark']);

cmd('royaltyblockhouse', 'Patent royalty-compound-auction-compound-auction blockhouse precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyblockhouse', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionblockhouselaw', 'graduationcompoundauctioncompoundauctionblockhousemark']);

cmd('reunionblockhouse', 'Pet syndicate reunion-compound-auction-compound-auction blockhouse precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionblockhouse', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionblockhouselaw', 'dividendcompoundauctioncompoundauctionblockhousemark']);

cmd('resonanceblockhouse', 'Hunter guild hall resonance-compound-auction-compound-auction blockhouse precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceblockhouse', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionblockhouselaw', 'yieldcompoundauctioncompoundauctionblockhousemark']);

cmd('sunsetblockhouse', 'Heir-war sunset-compound-auction-compound-auction blockhouse precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetblockhouse', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', compoundCounter: 'panelCompoundAuctionCompoundAuctionBlockhouseMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBlockhouseRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BLOCKHOUSE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBlockhousePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BLOCKHOUSE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionblockhouselaw', 'panelcompoundauctioncompoundauctionblockhousemark']);
}
