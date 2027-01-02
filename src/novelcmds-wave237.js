// Novel wave-237 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackwagenburg, dissentwagenburg, lockwagenburg, forfeitwagenburg, reprievewagenburg, royaltywagenburg, reunionwagenburg, resonancewagenburg, sunsetwagenburg.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave237(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 237: buyback wagenburgs, dissent wagenburgs, lock
// wagenburgs, forfeit wagenburgs, reprieve wagenburgs, royalty
// wagenburgs, reunion wagenburgs, resonance wagenburgs, sunset
// wagenburgs.
// Compound-auction-compound-auction wagenburg precedents /
// compound-auction wagenburg precedents + forgery compounding,
// dissent wagenburg precedents + claim compounding, lock wagenburg
// precedents + ultimate compounding, forfeit wagenburg precedents
// + endowment compounding, reprieve wagenburg precedents +
// release compounding, royalty wagenburg precedents + graduation
// compounding, reunion wagenburg precedents + dividend
// compounding, resonance wagenburg precedents + yield
// compounding, sunset wagenburg precedents + panel compounding.
// All composed into wave 1–236 state: the wagenburg cites the
// wave-235 tabor skim pool by 15%), partner compounding marks
// that tabor skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-235
// tabor skim pools. Wagenburg-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg law/mark aliases already
// route to the older commands. No wagenburg-family name existed
// before; plain 'wagenburg'/'wagenburgs'/'sectwagenburg' stay free.

cmd('buybackwagenburg', 'Provenance buyback-compound-auction-compound-auction wagenburg precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackwagenburg', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'buybackCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionwagenburglaw', 'forgerycompoundauctioncompoundauctionwagenburgmark']);

cmd('dissentwagenburg', 'Precedent dissent-compound-auction-compound-auction wagenburg precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentwagenburg', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'claimCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'dissentCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionwagenburglaw', 'claimcompoundauctioncompoundauctionwagenburgmark']);

cmd('lockwagenburg', 'Raid lock-compound-auction-compound-auction wagenburg precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockwagenburg', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'lockCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionwagenburglaw', 'ultimatecompoundauctioncompoundauctionwagenburgmark']);

cmd('forfeitwagenburg', 'Regent forfeit-compound-auction-compound-auction wagenburg precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitwagenburg', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionwagenburglaw', 'endowmentcompoundauctioncompoundauctionwagenburgmark']);

cmd('reprievewagenburg', 'Stable league reprieve-compound-auction-compound-auction wagenburg precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievewagenburg', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'releaseCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionwagenburglaw', 'releasecompoundauctioncompoundauctionwagenburgmark']);

cmd('royaltywagenburg', 'Patent royalty-compound-auction-compound-auction wagenburg precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltywagenburg', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'graduationCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionwagenburglaw', 'graduationcompoundauctioncompoundauctionwagenburgmark']);

cmd('reunionwagenburg', 'Pet syndicate reunion-compound-auction-compound-auction wagenburg precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionwagenburg', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'dividendCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'reunionCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionwagenburglaw', 'dividendcompoundauctioncompoundauctionwagenburgmark']);

cmd('resonancewagenburg', 'Hunter guild hall resonance-compound-auction-compound-auction wagenburg precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancewagenburg', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'yieldCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionwagenburglaw', 'yieldcompoundauctioncompoundauctionwagenburgmark']);

cmd('sunsetwagenburg', 'Heir-war sunset-compound-auction-compound-auction wagenburg precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetwagenburg', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'panelCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionwagenburglaw', 'panelcompoundauctioncompoundauctionwagenburgmark']);
}
