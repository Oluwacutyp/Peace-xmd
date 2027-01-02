// Novel wave-337 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackkeepwall, dissentkeepwall, lockkeepwall, forfeitkeepwall, reprievekeepwall, royaltykeepwall, reunionkeepwall, resonancekeepwall, sunsetkeepwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave337(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 337: buyback keepwalls, dissent keepwalls, lock
// keepwalls, forfeit keepwalls, reprieve keepwalls, royalty
// keepwalls, reunion keepwalls, resonance keepwalls, sunset
// keepwalls.
// Compound-auction-compound-auction keepwall precedents +
// partner compounding: buyback keepwall precedents + forgery
// compounding, dissent keepwall precedents + claim compounding,
// lock keepwall precedents + ultimate compounding, forfeit
// keepwall precedents + endowment compounding, reprieve
// keepwall precedents + release compounding, royalty keepwall
// precedents + graduation compounding, reunion keepwall
// precedents + dividend compounding, resonance keepwall
// precedents + yield compounding, sunset keepwall precedents +
// panel compounding.
// All composed into wave 1–336 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-335 castlewall skim pool by 15%, partner compounding
// marks that castlewall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-335
// castlewall skim pools. Keepwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall/towerwall/fortwall/castlewall/keepwall-suffixed
// law/mark aliases already route to the older commands. No
// keepwall-family name existed before; plain
// 'keepwall'/'keepwalls'/'sectkeepwall' stay free.

cmd('buybackkeepwall', 'Provenance buyback-compound-auction-compound-auction keepwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackkeepwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionkeepwalllaw', 'forgerycompoundauctioncompoundauctionkeepwallmark']);

cmd('dissentkeepwall', 'Precedent dissent-compound-auction-compound-auction keepwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentkeepwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionkeepwalllaw', 'claimcompoundauctioncompoundauctionkeepwallmark']);

cmd('lockkeepwall', 'Raid lock-compound-auction-compound-auction keepwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockkeepwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionkeepwalllaw', 'ultimatecompoundauctioncompoundauctionkeepwallmark']);

cmd('forfeitkeepwall', 'Regent forfeit-compound-auction-compound-auction keepwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitkeepwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionkeepwalllaw', 'endowmentcompoundauctioncompoundauctionkeepwallmark']);

cmd('reprievekeepwall', 'Stable league reprieve-compound-auction-compound-auction keepwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievekeepwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionkeepwalllaw', 'releasecompoundauctioncompoundauctionkeepwallmark']);

cmd('royaltykeepwall', 'Patent royalty-compound-auction-compound-auction keepwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltykeepwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionkeepwalllaw', 'graduationcompoundauctioncompoundauctionkeepwallmark']);

cmd('reunionkeepwall', 'Pet syndicate reunion-compound-auction-compound-auction keepwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionkeepwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionkeepwalllaw', 'dividendcompoundauctioncompoundauctionkeepwallmark']);

cmd('resonancekeepwall', 'Hunter guild hall resonance-compound-auction-compound-auction keepwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancekeepwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionkeepwalllaw', 'yieldcompoundauctioncompoundauctionkeepwallmark']);

cmd('sunsetkeepwall', 'Heir-war sunset-compound-auction-compound-auction keepwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetkeepwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionKeepwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionKeepwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionKeepwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionkeepwalllaw', 'panelcompoundauctioncompoundauctionkeepwallmark']);
}
