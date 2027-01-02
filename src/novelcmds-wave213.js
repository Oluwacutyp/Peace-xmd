// Novel wave-213 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackpalisade, dissentpalisade, lockpalisade, forfeitpalisade, reprievepalisade, royaltypalisade, reunionpalisade, resonancepalisade, sunsetpalisade.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave213(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 213: buyback palisades, dissent palisades, lock
// palisades, forfeit palisades, reprieve palisades, royalty
// palisades, reunion palisades, resonance palisades, sunset
// palisades.
// Compound-auction-compound-auction palisade precedents /
// compound-auction palisade precedents + forgery compounding,
// dissent palisade precedents + claim compounding, lock palisade
// precedents + ultimate compounding, forfeit palisade precedents
// + endowment compounding, reprieve palisade precedents +
// release compounding, royalty palisade precedents + graduation
// compounding, reunion palisade precedents + dividend
// compounding, resonance palisade precedents + yield
// compounding, sunset palisade precedents + panel compounding.
// All composed into wave 1–212 state: the palisade cites the
// wave-211 stockade skim pool by 15%), partner compounding marks
// that stockade skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-211
// stockade skim pools. Palisade-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade law/mark aliases already
// route to the older commands. No palisade-family name existed
// 'palisade'/'palisades'/'sectpalisade' stay free.

cmd('buybackpalisade', 'Provenance buyback-compound-auction-compound-auction palisade precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackpalisade', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionpalisadelaw', 'forgerycompoundauctioncompoundauctionpalisademark']);

cmd('dissentpalisade', 'Precedent dissent-compound-auction-compound-auction palisade precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentpalisade', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'claimCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionpalisadelaw', 'claimcompoundauctioncompoundauctionpalisademark']);

cmd('lockpalisade', 'Raid lock-compound-auction-compound-auction palisade precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockpalisade', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'lockCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionpalisadelaw', 'ultimatecompoundauctioncompoundauctionpalisademark']);

cmd('forfeitpalisade', 'Regent forfeit-compound-auction-compound-auction palisade precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitpalisade', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionpalisadelaw', 'endowmentcompoundauctioncompoundauctionpalisademark']);

cmd('reprievepalisade', 'Stable league reprieve-compound-auction-compound-auction palisade precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievepalisade', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionpalisadelaw', 'releasecompoundauctioncompoundauctionpalisademark']);

cmd('royaltypalisade', 'Patent royalty-compound-auction-compound-auction palisade precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltypalisade', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionpalisadelaw', 'graduationcompoundauctioncompoundauctionpalisademark']);

cmd('reunionpalisade', 'Pet syndicate reunion-compound-auction-compound-auction palisade precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionpalisade', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionpalisadelaw', 'dividendcompoundauctioncompoundauctionpalisademark']);

cmd('resonancepalisade', 'Hunter guild hall resonance-compound-auction-compound-auction palisade precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancepalisade', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionpalisadelaw', 'yieldcompoundauctioncompoundauctionpalisademark']);

cmd('sunsetpalisade', 'Heir-war sunset-compound-auction-compound-auction palisade precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetpalisade', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', compoundCounter: 'panelCompoundAuctionCompoundAuctionPalisadeMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionPalisadeRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALISADE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionPalisadePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PALISADE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionpalisadelaw', 'panelcompoundauctioncompoundauctionpalisademark']);
}
