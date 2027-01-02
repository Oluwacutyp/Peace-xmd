// Novel wave-327 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackouterwall, dissentouterwall, lockouterwall, forfeitouterwall, reprieveouterwall, royaltyouterwall, reunionouterwall, resonanceouterwall, sunsetouterwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave327(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 327: buyback outerwalls, dissent outerwalls, lock
// outerwalls, forfeit outerwalls, reprieve outerwalls, royalty
// outerwalls, reunion outerwalls, resonance outerwalls, sunset
// outerwalls.
// Compound-auction-compound-auction outerwall precedents +
// partner compounding: buyback outerwall precedents + forgery
// compounding, dissent outerwall precedents + claim compounding,
// lock outerwall precedents + ultimate compounding, forfeit
// outerwall precedents + endowment compounding, reprieve
// outerwall precedents + release compounding, royalty outerwall
// precedents + graduation compounding, reunion outerwall
// precedents + dividend compounding, resonance outerwall
// precedents + yield compounding, sunset outerwall precedents +
// panel compounding.
// All composed into wave 1–326 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-325 innerwall skim pool by 15%, partner compounding
// marks that innerwall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-325
// innerwall skim pools. Outerwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall-suffixed
// law/mark aliases already route to the older commands. No
// outerwall-family name existed before; plain
// 'outerwall'/'outerwalls'/'sectouterwall' stay free.

cmd('buybackouterwall', 'Provenance buyback-compound-auction-compound-auction outerwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackouterwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionouterwalllaw', 'forgerycompoundauctioncompoundauctionouterwallmark']);

cmd('dissentouterwall', 'Precedent dissent-compound-auction-compound-auction outerwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentouterwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionouterwalllaw', 'claimcompoundauctioncompoundauctionouterwallmark']);

cmd('lockouterwall', 'Raid lock-compound-auction-compound-auction outerwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockouterwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionouterwalllaw', 'ultimatecompoundauctioncompoundauctionouterwallmark']);

cmd('forfeitouterwall', 'Regent forfeit-compound-auction-compound-auction outerwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitouterwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionouterwalllaw', 'endowmentcompoundauctioncompoundauctionouterwallmark']);

cmd('reprieveouterwall', 'Stable league reprieve-compound-auction-compound-auction outerwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveouterwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionouterwalllaw', 'releasecompoundauctioncompoundauctionouterwallmark']);

cmd('royaltyouterwall', 'Patent royalty-compound-auction-compound-auction outerwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyouterwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionouterwalllaw', 'graduationcompoundauctioncompoundauctionouterwallmark']);

cmd('reunionouterwall', 'Pet syndicate reunion-compound-auction-compound-auction outerwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionouterwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionouterwalllaw', 'dividendcompoundauctioncompoundauctionouterwallmark']);

cmd('resonanceouterwall', 'Hunter guild hall resonance-compound-auction-compound-auction outerwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceouterwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionouterwalllaw', 'yieldcompoundauctioncompoundauctionouterwallmark']);

cmd('sunsetouterwall', 'Heir-war sunset-compound-auction-compound-auction outerwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetouterwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionOuterwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionOuterwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-OUTERWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionOuterwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_OUTERWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionouterwalllaw', 'panelcompoundauctioncompoundauctionouterwallmark']);
}
