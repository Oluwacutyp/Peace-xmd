// Novel wave-247 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackhillfort, dissenthillfort, lockhillfort, forfeithillfort, reprievehillfort, royaltyhillfort, reunionhillfort, resonancehillfort, sunsethillfort.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave247(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 247: buyback hillforts, dissent hillforts, lock
// hillforts, forfeit hillforts, reprieve hillforts, royalty
// hillforts, reunion hillforts, resonance hillforts, sunset
// hillforts.
// Compound-auction-compound-auction hillfort precedents /
// compound-auction hillfort precedents + forgery compounding,
// dissent hillfort precedents + claim compounding, lock hillfort
// precedents + ultimate compounding, forfeit hillfort precedents
// + endowment compounding, reprieve hillfort precedents +
// release compounding, royalty hillfort precedents + graduation
// compounding, reunion hillfort precedents + dividend
// compounding, resonance hillfort precedents + yield
// compounding, sunset hillfort precedents + panel compounding.
// All composed into wave 1–246 state: the hillfort cites the
// wave-245 kraal skim pool by 15%), partner compounding marks
// that kraal skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-245
// kraal skim pools. Hillfort-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort law/mark aliases already
// route to the older commands. No hillfort-family name existed
// before; plain 'hillfort'/'hillforts'/'secthillfort' stay free.

cmd('buybackhillfort', 'Provenance buyback-compound-auction-compound-auction hillfort precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackhillfort', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionhillfortlaw', 'forgerycompoundauctioncompoundauctionhillfortmark']);

cmd('dissenthillfort', 'Precedent dissent-compound-auction-compound-auction hillfort precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenthillfort', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'claimCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionhillfortlaw', 'claimcompoundauctioncompoundauctionhillfortmark']);

cmd('lockhillfort', 'Raid lock-compound-auction-compound-auction hillfort precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockhillfort', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'lockCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionhillfortlaw', 'ultimatecompoundauctioncompoundauctionhillfortmark']);

cmd('forfeithillfort', 'Regent forfeit-compound-auction-compound-auction hillfort precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeithillfort', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionhillfortlaw', 'endowmentcompoundauctioncompoundauctionhillfortmark']);

cmd('reprievehillfort', 'Stable league reprieve-compound-auction-compound-auction hillfort precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievehillfort', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionhillfortlaw', 'releasecompoundauctioncompoundauctionhillfortmark']);

cmd('royaltyhillfort', 'Patent royalty-compound-auction-compound-auction hillfort precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyhillfort', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionhillfortlaw', 'graduationcompoundauctioncompoundauctionhillfortmark']);

cmd('reunionhillfort', 'Pet syndicate reunion-compound-auction-compound-auction hillfort precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionhillfort', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionhillfortlaw', 'dividendcompoundauctioncompoundauctionhillfortmark']);

cmd('resonancehillfort', 'Hunter guild hall resonance-compound-auction-compound-auction hillfort precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancehillfort', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionhillfortlaw', 'yieldcompoundauctioncompoundauctionhillfortmark']);

cmd('sunsethillfort', 'Heir-war sunset-compound-auction-compound-auction hillfort precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsethillfort', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', compoundCounter: 'panelCompoundAuctionCompoundAuctionHillfortMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionHillfortRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HILLFORT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionHillfortPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HILLFORT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionhillfortlaw', 'panelcompoundauctioncompoundauctionhillfortmark']);
}
