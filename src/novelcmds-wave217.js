// Novel wave-217 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackgabion, dissentgabion, lockgabion, forfeitgabion, reprievegabion, royaltygabion, reuniongabion, resonancegabion, sunsetgabion.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave217(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 217: buyback gabions, dissent gabions, lock
// gabions, forfeit gabions, reprieve gabions, royalty
// gabions, reunion gabions, resonance gabions, sunset
// gabions.
// Compound-auction-compound-auction gabion precedents /
// compound-auction gabion precedents + forgery compounding,
// dissent gabion precedents + claim compounding, lock gabion
// precedents + ultimate compounding, forfeit gabion precedents
// + endowment compounding, reprieve gabion precedents +
// release compounding, royalty gabion precedents + graduation
// compounding, reunion gabion precedents + dividend
// compounding, resonance gabion precedents + yield
// compounding, sunset gabion precedents + panel compounding.
// All composed into wave 1–216 state: the gabion cites the
// wave-215 abatis skim pool by 15%), partner compounding marks
// that abatis skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-215
// abatis skim pools. Gabion-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion law/mark aliases already
// route to the older commands. No gabion-family name existed
// 'gabion'/'gabions'/'sectgabion' stay free.

cmd('buybackgabion', 'Provenance buyback-compound-auction-compound-auction gabion precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackgabion', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'buybackCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiongabionlaw', 'forgerycompoundauctioncompoundauctiongabionmark']);

cmd('dissentgabion', 'Precedent dissent-compound-auction-compound-auction gabion precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentgabion', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'claimCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'dissentCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiongabionlaw', 'claimcompoundauctioncompoundauctiongabionmark']);

cmd('lockgabion', 'Raid lock-compound-auction-compound-auction gabion precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockgabion', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'lockCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiongabionlaw', 'ultimatecompoundauctioncompoundauctiongabionmark']);

cmd('forfeitgabion', 'Regent forfeit-compound-auction-compound-auction gabion precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitgabion', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiongabionlaw', 'endowmentcompoundauctioncompoundauctiongabionmark']);

cmd('reprievegabion', 'Stable league reprieve-compound-auction-compound-auction gabion precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievegabion', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'releaseCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiongabionlaw', 'releasecompoundauctioncompoundauctiongabionmark']);

cmd('royaltygabion', 'Patent royalty-compound-auction-compound-auction gabion precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltygabion', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'graduationCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiongabionlaw', 'graduationcompoundauctioncompoundauctiongabionmark']);

cmd('reuniongabion', 'Pet syndicate reunion-compound-auction-compound-auction gabion precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniongabion', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'dividendCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'reunionCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiongabionlaw', 'dividendcompoundauctioncompoundauctiongabionmark']);

cmd('resonancegabion', 'Hunter guild hall resonance-compound-auction-compound-auction gabion precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancegabion', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'yieldCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiongabionlaw', 'yieldcompoundauctioncompoundauctiongabionmark']);

cmd('sunsetgabion', 'Heir-war sunset-compound-auction-compound-auction gabion precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetgabion', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', compoundCounter: 'panelCompoundAuctionCompoundAuctionGabionMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionGabionRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GABION', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionGabionPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GABION_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiongabionlaw', 'panelcompoundauctioncompoundauctiongabionmark']);
}
