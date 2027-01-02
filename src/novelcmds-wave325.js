// Novel wave-325 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackinnerwall, dissentinnerwall, lockinnerwall, forfeitinnerwall, reprieveinnerwall, royaltyinnerwall, reunioninnerwall, resonanceinnerwall, sunsetinnerwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave325(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 325: buyback innerwalls, dissent innerwalls, lock
// innerwalls, forfeit innerwalls, reprieve innerwalls, royalty
// innerwalls, reunion innerwalls, resonance innerwalls, sunset
// innerwalls.
// Compound-auction-compound-auction innerwall precedents +
// partner compounding: buyback innerwall precedents + forgery
// compounding, dissent innerwall precedents + claim compounding,
// lock innerwall precedents + ultimate compounding, forfeit
// innerwall precedents + endowment compounding, reprieve
// innerwall precedents + release compounding, royalty innerwall
// precedents + graduation compounding, reunion innerwall
// precedents + dividend compounding, resonance innerwall
// precedents + yield compounding, sunset innerwall precedents +
// panel compounding.
// All composed into wave 1–324 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-323 highwall skim pool by 15%, partner compounding
// marks that highwall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-323
// highwall skim pools. Innerwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall-suffixed
// law/mark aliases already route to the older commands. No
// innerwall-family name existed before; plain
// 'innerwall'/'innerwalls'/'sectinnerwall' stay free.

cmd('buybackinnerwall', 'Provenance buyback-compound-auction-compound-auction innerwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackinnerwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioninnerwalllaw', 'forgerycompoundauctioncompoundauctioninnerwallmark']);

cmd('dissentinnerwall', 'Precedent dissent-compound-auction-compound-auction innerwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentinnerwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioninnerwalllaw', 'claimcompoundauctioncompoundauctioninnerwallmark']);

cmd('lockinnerwall', 'Raid lock-compound-auction-compound-auction innerwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockinnerwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioninnerwalllaw', 'ultimatecompoundauctioncompoundauctioninnerwallmark']);

cmd('forfeitinnerwall', 'Regent forfeit-compound-auction-compound-auction innerwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitinnerwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioninnerwalllaw', 'endowmentcompoundauctioncompoundauctioninnerwallmark']);

cmd('reprieveinnerwall', 'Stable league reprieve-compound-auction-compound-auction innerwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveinnerwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioninnerwalllaw', 'releasecompoundauctioncompoundauctioninnerwallmark']);

cmd('royaltyinnerwall', 'Patent royalty-compound-auction-compound-auction innerwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyinnerwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioninnerwalllaw', 'graduationcompoundauctioncompoundauctioninnerwallmark']);

cmd('reunioninnerwall', 'Pet syndicate reunion-compound-auction-compound-auction innerwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioninnerwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioninnerwalllaw', 'dividendcompoundauctioncompoundauctioninnerwallmark']);

cmd('resonanceinnerwall', 'Hunter guild hall resonance-compound-auction-compound-auction innerwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceinnerwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioninnerwalllaw', 'yieldcompoundauctioncompoundauctioninnerwallmark']);

cmd('sunsetinnerwall', 'Heir-war sunset-compound-auction-compound-auction innerwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetinnerwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionInnerwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionInnerwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionInnerwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioninnerwalllaw', 'panelcompoundauctioncompoundauctioninnerwallmark']);
}
