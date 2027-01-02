// Novel wave-319 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackshieldwall, dissentshieldwall, lockshieldwall, forfeitshieldwall, reprieveshieldwall, royaltyshieldwall, reunionshieldwall, resonanceshieldwall, sunsetshieldwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave319(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 319: buyback shieldwalls, dissent shieldwalls, lock
// shieldwalls, forfeit shieldwalls, reprieve shieldwalls, royalty
// shieldwalls, reunion shieldwalls, resonance shieldwalls, sunset
// shieldwalls.
// Compound-auction-compound-auction shieldwall precedents +
// partner compounding: buyback shieldwall precedents + forgery
// compounding, dissent shieldwall precedents + claim compounding,
// lock shieldwall precedents + ultimate compounding, forfeit
// shieldwall precedents + endowment compounding, reprieve
// shieldwall precedents + release compounding, royalty shieldwall
// precedents + graduation compounding, reunion shieldwall
// precedents + dividend compounding, resonance shieldwall
// precedents + yield compounding, sunset shieldwall precedents +
// panel compounding.
// All composed into wave 1–318 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-317 ringwall skim pool by 15%, partner compounding
// marks that ringwall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-317
// ringwall skim pools. Shieldwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall-suffixed
// law/mark aliases already route to the older commands. No
// shieldwall-family name existed before; plain
// 'shieldwall'/'shieldwalls'/'sectshieldwall' stay free.

cmd('buybackshieldwall', 'Provenance buyback-compound-auction-compound-auction shieldwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackshieldwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionshieldwalllaw', 'forgerycompoundauctioncompoundauctionshieldwallmark']);

cmd('dissentshieldwall', 'Precedent dissent-compound-auction-compound-auction shieldwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentshieldwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionshieldwalllaw', 'claimcompoundauctioncompoundauctionshieldwallmark']);

cmd('lockshieldwall', 'Raid lock-compound-auction-compound-auction shieldwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockshieldwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionshieldwalllaw', 'ultimatecompoundauctioncompoundauctionshieldwallmark']);

cmd('forfeitshieldwall', 'Regent forfeit-compound-auction-compound-auction shieldwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitshieldwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionshieldwalllaw', 'endowmentcompoundauctioncompoundauctionshieldwallmark']);

cmd('reprieveshieldwall', 'Stable league reprieve-compound-auction-compound-auction shieldwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveshieldwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionshieldwalllaw', 'releasecompoundauctioncompoundauctionshieldwallmark']);

cmd('royaltyshieldwall', 'Patent royalty-compound-auction-compound-auction shieldwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyshieldwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionshieldwalllaw', 'graduationcompoundauctioncompoundauctionshieldwallmark']);

cmd('reunionshieldwall', 'Pet syndicate reunion-compound-auction-compound-auction shieldwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionshieldwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionshieldwalllaw', 'dividendcompoundauctioncompoundauctionshieldwallmark']);

cmd('resonanceshieldwall', 'Hunter guild hall resonance-compound-auction-compound-auction shieldwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceshieldwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionshieldwalllaw', 'yieldcompoundauctioncompoundauctionshieldwallmark']);

cmd('sunsetshieldwall', 'Heir-war sunset-compound-auction-compound-auction shieldwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetshieldwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionShieldwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionShieldwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SHIELDWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionShieldwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SHIELDWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionshieldwalllaw', 'panelcompoundauctioncompoundauctionshieldwallmark']);
}
