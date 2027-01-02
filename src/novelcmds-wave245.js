// Novel wave-245 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackkraal, dissentkraal, lockkraal, forfeitkraal, reprievekraal, royaltykraal, reunionkraal, resonancekraal, sunsetkraal.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave245(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 245: buyback kraals, dissent kraals, lock
// kraals, forfeit kraals, reprieve kraals, royalty
// kraals, reunion kraals, resonance kraals, sunset
// kraals.
// Compound-auction-compound-auction kraal precedents /
// compound-auction kraal precedents + forgery compounding,
// dissent kraal precedents + claim compounding, lock kraal
// precedents + ultimate compounding, forfeit kraal precedents
// + endowment compounding, reprieve kraal precedents +
// release compounding, royalty kraal precedents + graduation
// compounding, reunion kraal precedents + dividend
// compounding, resonance kraal precedents + yield
// compounding, sunset kraal precedents + panel compounding.
// All composed into wave 1–244 state: the kraal cites the
// wave-243 boma skim pool by 15%), partner compounding marks
// that boma skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-243
// boma skim pools. Kraal-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal law/mark aliases already
// route to the older commands. No kraal-family name existed
// before; plain 'kraal'/'kraals'/'sectkraal' stay free.

cmd('buybackkraal', 'Provenance buyback-compound-auction-compound-auction kraal precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackkraal', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionkraallaw', 'forgerycompoundauctioncompoundauctionkraalmark']);

cmd('dissentkraal', 'Precedent dissent-compound-auction-compound-auction kraal precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentkraal', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'claimCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionkraallaw', 'claimcompoundauctioncompoundauctionkraalmark']);

cmd('lockkraal', 'Raid lock-compound-auction-compound-auction kraal precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockkraal', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'lockCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionkraallaw', 'ultimatecompoundauctioncompoundauctionkraalmark']);

cmd('forfeitkraal', 'Regent forfeit-compound-auction-compound-auction kraal precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitkraal', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionkraallaw', 'endowmentcompoundauctioncompoundauctionkraalmark']);

cmd('reprievekraal', 'Stable league reprieve-compound-auction-compound-auction kraal precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievekraal', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionkraallaw', 'releasecompoundauctioncompoundauctionkraalmark']);

cmd('royaltykraal', 'Patent royalty-compound-auction-compound-auction kraal precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltykraal', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionkraallaw', 'graduationcompoundauctioncompoundauctionkraalmark']);

cmd('reunionkraal', 'Pet syndicate reunion-compound-auction-compound-auction kraal precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionkraal', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionkraallaw', 'dividendcompoundauctioncompoundauctionkraalmark']);

cmd('resonancekraal', 'Hunter guild hall resonance-compound-auction-compound-auction kraal precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancekraal', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionkraallaw', 'yieldcompoundauctioncompoundauctionkraalmark']);

cmd('sunsetkraal', 'Heir-war sunset-compound-auction-compound-auction kraal precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetkraal', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', compoundCounter: 'panelCompoundAuctionCompoundAuctionKraalMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionKraalRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KRAAL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionKraalPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_KRAAL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionkraallaw', 'panelcompoundauctioncompoundauctionkraalmark']);
}
