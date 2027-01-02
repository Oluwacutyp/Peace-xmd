// Novel wave-329 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackgatewall, dissentgatewall, lockgatewall, forfeitgatewall, reprievegatewall, royaltygatewall, reuniongatewall, resonancegatewall, sunsetgatewall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave329(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 329: buyback gatewalls, dissent gatewalls, lock
// gatewalls, forfeit gatewalls, reprieve gatewalls, royalty
// gatewalls, reunion gatewalls, resonance gatewalls, sunset
// gatewalls.
// Compound-auction-compound-auction gatewall precedents +
// partner compounding: buyback gatewall precedents + forgery
// compounding, dissent gatewall precedents + claim compounding,
// lock gatewall precedents + ultimate compounding, forfeit
// gatewall precedents + endowment compounding, reprieve
// gatewall precedents + release compounding, royalty gatewall
// precedents + graduation compounding, reunion gatewall
// precedents + dividend compounding, resonance gatewall
// precedents + yield compounding, sunset gatewall precedents +
// panel compounding.
// All composed into wave 1–328 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-327 outerwall skim pool by 15%, partner compounding
// marks that outerwall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-327
// outerwall skim pools. Gatewall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall-suffixed
// law/mark aliases already route to the older commands. No
// gatewall-family name existed before; plain
// 'gatewall'/'gatewalls'/'sectgatewall' stay free.

cmd('buybackgatewall', 'Provenance buyback-compound-auction-compound-auction gatewall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackgatewall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiongatewalllaw', 'forgerycompoundauctioncompoundauctiongatewallmark']);

cmd('dissentgatewall', 'Precedent dissent-compound-auction-compound-auction gatewall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentgatewall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiongatewalllaw', 'claimcompoundauctioncompoundauctiongatewallmark']);

cmd('lockgatewall', 'Raid lock-compound-auction-compound-auction gatewall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockgatewall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiongatewalllaw', 'ultimatecompoundauctioncompoundauctiongatewallmark']);

cmd('forfeitgatewall', 'Regent forfeit-compound-auction-compound-auction gatewall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitgatewall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiongatewalllaw', 'endowmentcompoundauctioncompoundauctiongatewallmark']);

cmd('reprievegatewall', 'Stable league reprieve-compound-auction-compound-auction gatewall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievegatewall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiongatewalllaw', 'releasecompoundauctioncompoundauctiongatewallmark']);

cmd('royaltygatewall', 'Patent royalty-compound-auction-compound-auction gatewall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltygatewall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiongatewalllaw', 'graduationcompoundauctioncompoundauctiongatewallmark']);

cmd('reuniongatewall', 'Pet syndicate reunion-compound-auction-compound-auction gatewall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniongatewall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiongatewalllaw', 'dividendcompoundauctioncompoundauctiongatewallmark']);

cmd('resonancegatewall', 'Hunter guild hall resonance-compound-auction-compound-auction gatewall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancegatewall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiongatewalllaw', 'yieldcompoundauctioncompoundauctiongatewallmark']);

cmd('sunsetgatewall', 'Heir-war sunset-compound-auction-compound-auction gatewall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetgatewall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionGatewallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionGatewallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-GATEWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionGatewallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_GATEWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiongatewalllaw', 'panelcompoundauctioncompoundauctiongatewallmark']);
}
