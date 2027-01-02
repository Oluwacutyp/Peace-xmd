// Novel wave-315 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackseawall, dissentseawall, lockseawall, forfeitseawall, reprieveseawall, royaltyseawall, reunionseawall, resonanceseawall, sunsetseawall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave315(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 315: buyback seawalls, dissent seawalls, lock
// seawalls, forfeit seawalls, reprieve seawalls, royalty
// seawalls, reunion seawalls, resonance seawalls, sunset
// seawalls.
// Compound-auction-compound-auction seawall precedents +
// partner compounding: buyback seawall precedents + forgery
// compounding, dissent seawall precedents + claim compounding,
// lock seawall precedents + ultimate compounding, forfeit
// seawall precedents + endowment compounding, reprieve
// seawall precedents + release compounding, royalty seawall
// precedents + graduation compounding, reunion seawall
// precedents + dividend compounding, resonance seawall
// precedents + yield compounding, sunset seawall precedents +
// panel compounding.
// All composed into wave 1–314 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-313 watchkeep skim pool by 15%, partner compounding
// marks that watchkeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-313
// watchkeep skim pools. Seawall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall-suffixed
// law/mark aliases already route to the older commands. No
// seawall-family name existed before; plain
// 'seawall'/'seawalls'/'sectseawall' stay free.

cmd('buybackseawall', 'Provenance buyback-compound-auction-compound-auction seawall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackseawall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionseawalllaw', 'forgerycompoundauctioncompoundauctionseawallmark']);

cmd('dissentseawall', 'Precedent dissent-compound-auction-compound-auction seawall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentseawall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionseawalllaw', 'claimcompoundauctioncompoundauctionseawallmark']);

cmd('lockseawall', 'Raid lock-compound-auction-compound-auction seawall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockseawall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionseawalllaw', 'ultimatecompoundauctioncompoundauctionseawallmark']);

cmd('forfeitseawall', 'Regent forfeit-compound-auction-compound-auction seawall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitseawall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionseawalllaw', 'endowmentcompoundauctioncompoundauctionseawallmark']);

cmd('reprieveseawall', 'Stable league reprieve-compound-auction-compound-auction seawall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveseawall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionseawalllaw', 'releasecompoundauctioncompoundauctionseawallmark']);

cmd('royaltyseawall', 'Patent royalty-compound-auction-compound-auction seawall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyseawall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionseawalllaw', 'graduationcompoundauctioncompoundauctionseawallmark']);

cmd('reunionseawall', 'Pet syndicate reunion-compound-auction-compound-auction seawall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionseawall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionseawalllaw', 'dividendcompoundauctioncompoundauctionseawallmark']);

cmd('resonanceseawall', 'Hunter guild hall resonance-compound-auction-compound-auction seawall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceseawall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionseawalllaw', 'yieldcompoundauctioncompoundauctionseawallmark']);

cmd('sunsetseawall', 'Heir-war sunset-compound-auction-compound-auction seawall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetseawall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionSeawallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionSeawallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SEAWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionSeawallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SEAWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionseawalllaw', 'panelcompoundauctioncompoundauctionseawallmark']);
}
