// Novel wave-239 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacklaager, dissentlaager, locklaager, forfeitlaager, reprievelaager, royaltylaager, reunionlaager, resonancelaager, sunsetlaager.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave239(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 239: buyback laagers, dissent laagers, lock
// laagers, forfeit laagers, reprieve laagers, royalty
// laagers, reunion laagers, resonance laagers, sunset
// laagers.
// Compound-auction-compound-auction laager precedents /
// compound-auction laager precedents + forgery compounding,
// dissent laager precedents + claim compounding, lock laager
// precedents + ultimate compounding, forfeit laager precedents
// + endowment compounding, reprieve laager precedents +
// release compounding, royalty laager precedents + graduation
// compounding, reunion laager precedents + dividend
// compounding, resonance laager precedents + yield
// compounding, sunset laager precedents + panel compounding.
// All composed into wave 1–238 state: the laager cites the
// wave-237 wagenburg skim pool by 15%), partner compounding marks
// that wagenburg skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-237
// wagenburg skim pools. Laager-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager law/mark aliases already
// route to the older commands. No laager-family name existed
// before; plain 'laager'/'laagers'/'sectlaager' stay free.

cmd('buybacklaager', 'Provenance buyback-compound-auction-compound-auction laager precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacklaager', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'buybackCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionlaagerlaw', 'forgerycompoundauctioncompoundauctionlaagermark']);

cmd('dissentlaager', 'Precedent dissent-compound-auction-compound-auction laager precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentlaager', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'claimCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'dissentCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionlaagerlaw', 'claimcompoundauctioncompoundauctionlaagermark']);

cmd('locklaager', 'Raid lock-compound-auction-compound-auction laager precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locklaager', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'lockCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionlaagerlaw', 'ultimatecompoundauctioncompoundauctionlaagermark']);

cmd('forfeitlaager', 'Regent forfeit-compound-auction-compound-auction laager precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitlaager', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionlaagerlaw', 'endowmentcompoundauctioncompoundauctionlaagermark']);

cmd('reprievelaager', 'Stable league reprieve-compound-auction-compound-auction laager precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievelaager', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'releaseCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionlaagerlaw', 'releasecompoundauctioncompoundauctionlaagermark']);

cmd('royaltylaager', 'Patent royalty-compound-auction-compound-auction laager precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltylaager', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'graduationCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionlaagerlaw', 'graduationcompoundauctioncompoundauctionlaagermark']);

cmd('reunionlaager', 'Pet syndicate reunion-compound-auction-compound-auction laager precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionlaager', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'dividendCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'reunionCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionlaagerlaw', 'dividendcompoundauctioncompoundauctionlaagermark']);

cmd('resonancelaager', 'Hunter guild hall resonance-compound-auction-compound-auction laager precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancelaager', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'yieldCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionlaagerlaw', 'yieldcompoundauctioncompoundauctionlaagermark']);

cmd('sunsetlaager', 'Heir-war sunset-compound-auction-compound-auction laager precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetlaager', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', compoundCounter: 'panelCompoundAuctionCompoundAuctionLaagerMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionLaagerRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-LAAGER', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionLaagerPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_LAAGER_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionlaagerlaw', 'panelcompoundauctioncompoundauctionlaagermark']);
}
