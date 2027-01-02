// Novel wave-287 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackouterbailey, dissentouterbailey, lockouterbailey, forfeitouterbailey, reprieveouterbailey, royaltyouterbailey, reunionouterbailey, resonanceouterbailey, sunsetouterbailey.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave287(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 287: buyback outerbaileys, dissent outerbaileys, lock
// outerbaileys, forfeit outerbaileys, reprieve outerbaileys, royalty
// outerbaileys, reunion outerbaileys, resonance outerbaileys, sunset
// outerbaileys.
// Compound-auction-compound-auction outerbailey precedents +
// partner compounding: buyback outerbailey precedents + forgery
// compounding, dissent outerbailey precedents + claim compounding,
// lock outerbailey precedents + ultimate compounding, forfeit
// outerbailey precedents + endowment compounding, reprieve
// outerbailey precedents + release compounding, royalty outerbailey
// precedents + graduation compounding, reunion outerbailey
// precedents + dividend compounding, resonance outerbailey
// precedents + yield compounding, sunset outerbailey precedents +
// panel compounding.
// All composed into wave 1–286 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-285 curtainwall skim pool by 15%, partner compounding
// marks that curtainwall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-285
// curtainwall skim pools. Outerbailey-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey-suffixed
// law/mark aliases already route to the older commands. No
// outerbailey-family name existed before; plain
// 'outerbailey'/'outerbaileys'/'sectouterbailey' stay free.

cmd('buybackouterbailey', 'Provenance buyback-compound-auction-compound-auction outerbailey precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackouterbailey', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'buybackCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionouterbaileylaw', 'forgerycompoundauctioncompoundauctionouterbaileymark']);

cmd('dissentouterbailey', 'Precedent dissent-compound-auction-compound-auction outerbailey precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentouterbailey', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'claimCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'dissentCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionouterbaileylaw', 'claimcompoundauctioncompoundauctionouterbaileymark']);

cmd('lockouterbailey', 'Raid lock-compound-auction-compound-auction outerbailey precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockouterbailey', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'lockCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionouterbaileylaw', 'ultimatecompoundauctioncompoundauctionouterbaileymark']);

cmd('forfeitouterbailey', 'Regent forfeit-compound-auction-compound-auction outerbailey precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitouterbailey', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionouterbaileylaw', 'endowmentcompoundauctioncompoundauctionouterbaileymark']);

cmd('reprieveouterbailey', 'Stable league reprieve-compound-auction-compound-auction outerbailey precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveouterbailey', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'releaseCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionouterbaileylaw', 'releasecompoundauctioncompoundauctionouterbaileymark']);

cmd('royaltyouterbailey', 'Patent royalty-compound-auction-compound-auction outerbailey precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyouterbailey', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'graduationCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionouterbaileylaw', 'graduationcompoundauctioncompoundauctionouterbaileymark']);

cmd('reunionouterbailey', 'Pet syndicate reunion-compound-auction-compound-auction outerbailey precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionouterbailey', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'dividendCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'reunionCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionouterbaileylaw', 'dividendcompoundauctioncompoundauctionouterbaileymark']);

cmd('resonanceouterbailey', 'Hunter guild hall resonance-compound-auction-compound-auction outerbailey precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceouterbailey', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'yieldCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionouterbaileylaw', 'yieldcompoundauctioncompoundauctionouterbaileymark']);

cmd('sunsetouterbailey', 'Heir-war sunset-compound-auction-compound-auction outerbailey precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetouterbailey', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', compoundCounter: 'panelCompoundAuctionCompoundAuctionOuterbaileyMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionOuterbaileyRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERBAILEY', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionOuterbaileyPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERBAILEY_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionouterbaileylaw', 'panelcompoundauctioncompoundauctionouterbaileymark']);
}
