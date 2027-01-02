// Novel wave-317 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackringwall, dissentringwall, lockringwall, forfeitringwall, reprieveringwall, royaltyringwall, reunionringwall, resonanceringwall, sunsetringwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave317(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 317: buyback ringwalls, dissent ringwalls, lock
// ringwalls, forfeit ringwalls, reprieve ringwalls, royalty
// ringwalls, reunion ringwalls, resonance ringwalls, sunset
// ringwalls.
// Compound-auction-compound-auction ringwall precedents +
// partner compounding: buyback ringwall precedents + forgery
// compounding, dissent ringwall precedents + claim compounding,
// lock ringwall precedents + ultimate compounding, forfeit
// ringwall precedents + endowment compounding, reprieve
// ringwall precedents + release compounding, royalty ringwall
// precedents + graduation compounding, reunion ringwall
// precedents + dividend compounding, resonance ringwall
// precedents + yield compounding, sunset ringwall precedents +
// panel compounding.
// All composed into wave 1–316 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-315 seawall skim pool by 15%, partner compounding
// marks that seawall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-315
// seawall skim pools. Ringwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall-suffixed
// law/mark aliases already route to the older commands. No
// ringwall-family name existed before; plain
// 'ringwall'/'ringwalls'/'sectringwall' stay free.

cmd('buybackringwall', 'Provenance buyback-compound-auction-compound-auction ringwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackringwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionringwalllaw', 'forgerycompoundauctioncompoundauctionringwallmark']);

cmd('dissentringwall', 'Precedent dissent-compound-auction-compound-auction ringwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentringwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionringwalllaw', 'claimcompoundauctioncompoundauctionringwallmark']);

cmd('lockringwall', 'Raid lock-compound-auction-compound-auction ringwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockringwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionringwalllaw', 'ultimatecompoundauctioncompoundauctionringwallmark']);

cmd('forfeitringwall', 'Regent forfeit-compound-auction-compound-auction ringwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitringwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionringwalllaw', 'endowmentcompoundauctioncompoundauctionringwallmark']);

cmd('reprieveringwall', 'Stable league reprieve-compound-auction-compound-auction ringwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveringwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionringwalllaw', 'releasecompoundauctioncompoundauctionringwallmark']);

cmd('royaltyringwall', 'Patent royalty-compound-auction-compound-auction ringwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyringwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionringwalllaw', 'graduationcompoundauctioncompoundauctionringwallmark']);

cmd('reunionringwall', 'Pet syndicate reunion-compound-auction-compound-auction ringwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionringwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionringwalllaw', 'dividendcompoundauctioncompoundauctionringwallmark']);

cmd('resonanceringwall', 'Hunter guild hall resonance-compound-auction-compound-auction ringwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceringwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionringwalllaw', 'yieldcompoundauctioncompoundauctionringwallmark']);

cmd('sunsetringwall', 'Heir-war sunset-compound-auction-compound-auction ringwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetringwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionRingwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRingwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-RINGWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionRingwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_RINGWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionringwalllaw', 'panelcompoundauctioncompoundauctionringwallmark']);
}
