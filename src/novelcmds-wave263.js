// Novel wave-263 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackfortalice, dissentfortalice, lockfortalice, forfeitfortalice, reprievefortalice, royaltyfortalice, reunionfortalice, resonancefortalice, sunsetfortalice.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave263(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 263: buyback fortalices, dissent fortalices, lock
// fortalices, forfeit fortalices, reprieve fortalices, royalty
// fortalices, reunion fortalices, resonance fortalices, sunset
// fortalices.
// Compound-auction-compound-auction fortalice precedents /
// compound-auction fortalice precedents + forgery compounding,
// dissent fortalice precedents + claim compounding, lock fortalice
// precedents + ultimate compounding, forfeit fortalice precedents
// + endowment compounding, reprieve fortalice precedents +
// release compounding, royalty fortalice precedents + graduation
// compounding, reunion fortalice precedents + dividend
// compounding, resonance fortalice precedents + yield
// compounding, sunset fortalice precedents + panel compounding.
// All composed into wave 1–262 state: the fortalice cites the
// wave-261 peletower skim pool by 15%), partner compounding marks
// that peletower skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-261
// peletower skim pools. Fortalice-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice law/mark aliases already
// route to the older commands. No fortalice-family name existed
// before; plain 'fortalice'/'fortalices'/'sectfortalice' stay free.

cmd('buybackfortalice', 'Provenance buyback-compound-auction-compound-auction fortalice precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackfortalice', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionfortalicelaw', 'forgerycompoundauctioncompoundauctionfortalicemark']);

cmd('dissentfortalice', 'Precedent dissent-compound-auction-compound-auction fortalice precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentfortalice', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'claimCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionfortalicelaw', 'claimcompoundauctioncompoundauctionfortalicemark']);

cmd('lockfortalice', 'Raid lock-compound-auction-compound-auction fortalice precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockfortalice', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'lockCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionfortalicelaw', 'ultimatecompoundauctioncompoundauctionfortalicemark']);

cmd('forfeitfortalice', 'Regent forfeit-compound-auction-compound-auction fortalice precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitfortalice', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionfortalicelaw', 'endowmentcompoundauctioncompoundauctionfortalicemark']);

cmd('reprievefortalice', 'Stable league reprieve-compound-auction-compound-auction fortalice precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievefortalice', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionfortalicelaw', 'releasecompoundauctioncompoundauctionfortalicemark']);

cmd('royaltyfortalice', 'Patent royalty-compound-auction-compound-auction fortalice precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyfortalice', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionfortalicelaw', 'graduationcompoundauctioncompoundauctionfortalicemark']);

cmd('reunionfortalice', 'Pet syndicate reunion-compound-auction-compound-auction fortalice precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionfortalice', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionfortalicelaw', 'dividendcompoundauctioncompoundauctionfortalicemark']);

cmd('resonancefortalice', 'Hunter guild hall resonance-compound-auction-compound-auction fortalice precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancefortalice', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionfortalicelaw', 'yieldcompoundauctioncompoundauctionfortalicemark']);

cmd('sunsetfortalice', 'Heir-war sunset-compound-auction-compound-auction fortalice precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetfortalice', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', compoundCounter: 'panelCompoundAuctionCompoundAuctionFortaliceMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionFortaliceRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTALICE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionFortalicePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTALICE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionfortalicelaw', 'panelcompoundauctioncompoundauctionfortalicemark']);
}
