// Novel wave-331 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybacktowerwall, dissenttowerwall, locktowerwall, forfeittowerwall, reprievetowerwall, royaltytowerwall, reuniontowerwall, resonancetowerwall, sunsettowerwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave331(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 331: buyback towerwalls, dissent towerwalls, lock
// towerwalls, forfeit towerwalls, reprieve towerwalls, royalty
// towerwalls, reunion towerwalls, resonance towerwalls, sunset
// towerwalls.
// Compound-auction-compound-auction towerwall precedents +
// partner compounding: buyback towerwall precedents + forgery
// compounding, dissent towerwall precedents + claim compounding,
// lock towerwall precedents + ultimate compounding, forfeit
// towerwall precedents + endowment compounding, reprieve
// towerwall precedents + release compounding, royalty towerwall
// precedents + graduation compounding, reunion towerwall
// precedents + dividend compounding, resonance towerwall
// precedents + yield compounding, sunset towerwall precedents +
// panel compounding.
// All composed into wave 1–330 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-329 gatewall skim pool by 15%, partner compounding
// marks that gatewall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-329
// gatewall skim pools. Towerwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall/towerwall-suffixed
// law/mark aliases already route to the older commands. No
// towerwall-family name existed before; plain
// 'towerwall'/'towerwalls'/'secttowerwall' stay free.

cmd('buybacktowerwall', 'Provenance buyback-compound-auction-compound-auction towerwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybacktowerwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctiontowerwalllaw', 'forgerycompoundauctioncompoundauctiontowerwallmark']);

cmd('dissenttowerwall', 'Precedent dissent-compound-auction-compound-auction towerwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenttowerwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctiontowerwalllaw', 'claimcompoundauctioncompoundauctiontowerwallmark']);

cmd('locktowerwall', 'Raid lock-compound-auction-compound-auction towerwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'locktowerwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctiontowerwalllaw', 'ultimatecompoundauctioncompoundauctiontowerwallmark']);

cmd('forfeittowerwall', 'Regent forfeit-compound-auction-compound-auction towerwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeittowerwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctiontowerwalllaw', 'endowmentcompoundauctioncompoundauctiontowerwallmark']);

cmd('reprievetowerwall', 'Stable league reprieve-compound-auction-compound-auction towerwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievetowerwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctiontowerwalllaw', 'releasecompoundauctioncompoundauctiontowerwallmark']);

cmd('royaltytowerwall', 'Patent royalty-compound-auction-compound-auction towerwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltytowerwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctiontowerwalllaw', 'graduationcompoundauctioncompoundauctiontowerwallmark']);

cmd('reuniontowerwall', 'Pet syndicate reunion-compound-auction-compound-auction towerwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reuniontowerwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctiontowerwalllaw', 'dividendcompoundauctioncompoundauctiontowerwallmark']);

cmd('resonancetowerwall', 'Hunter guild hall resonance-compound-auction-compound-auction towerwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancetowerwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctiontowerwalllaw', 'yieldcompoundauctioncompoundauctiontowerwallmark']);

cmd('sunsettowerwall', 'Heir-war sunset-compound-auction-compound-auction towerwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsettowerwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionTowerwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTowerwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TOWERWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTowerwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TOWERWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctiontowerwalllaw', 'panelcompoundauctioncompoundauctiontowerwallmark']);
}
