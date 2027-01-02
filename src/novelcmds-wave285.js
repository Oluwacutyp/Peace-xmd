// Novel wave-285 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcurtainwall, dissentcurtainwall, lockcurtainwall, forfeitcurtainwall, reprievecurtainwall, royaltycurtainwall, reunioncurtainwall, resonancecurtainwall, sunsetcurtainwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave285(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 285: buyback curtainwalls, dissent curtainwalls, lock
// curtainwalls, forfeit curtainwalls, reprieve curtainwalls, royalty
// curtainwalls, reunion curtainwalls, resonance curtainwalls, sunset
// curtainwalls.
// Compound-auction-compound-auction curtainwall precedents +
// partner compounding: buyback curtainwall precedents + forgery
// compounding, dissent curtainwall precedents + claim compounding,
// lock curtainwall precedents + ultimate compounding, forfeit
// curtainwall precedents + endowment compounding, reprieve
// curtainwall precedents + release compounding, royalty curtainwall
// precedents + graduation compounding, reunion curtainwall
// precedents + dividend compounding, resonance curtainwall
// precedents + yield compounding, sunset curtainwall precedents +
// panel compounding.
// All composed into wave 1–284 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-283 baileykeep skim pool by 15%, partner compounding
// marks that baileykeep skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-283
// baileykeep skim pools. Curtainwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall-suffixed
// law/mark aliases already route to the older commands. No
// curtainwall-family name existed before; plain
// 'curtainwall'/'curtainwalls'/'sectcurtainwall' stay free.

cmd('buybackcurtainwall', 'Provenance buyback-compound-auction-compound-auction curtainwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcurtainwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncurtainwalllaw', 'forgerycompoundauctioncompoundauctioncurtainwallmark']);

cmd('dissentcurtainwall', 'Precedent dissent-compound-auction-compound-auction curtainwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcurtainwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncurtainwalllaw', 'claimcompoundauctioncompoundauctioncurtainwallmark']);

cmd('lockcurtainwall', 'Raid lock-compound-auction-compound-auction curtainwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcurtainwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncurtainwalllaw', 'ultimatecompoundauctioncompoundauctioncurtainwallmark']);

cmd('forfeitcurtainwall', 'Regent forfeit-compound-auction-compound-auction curtainwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcurtainwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncurtainwalllaw', 'endowmentcompoundauctioncompoundauctioncurtainwallmark']);

cmd('reprievecurtainwall', 'Stable league reprieve-compound-auction-compound-auction curtainwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecurtainwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncurtainwalllaw', 'releasecompoundauctioncompoundauctioncurtainwallmark']);

cmd('royaltycurtainwall', 'Patent royalty-compound-auction-compound-auction curtainwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycurtainwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncurtainwalllaw', 'graduationcompoundauctioncompoundauctioncurtainwallmark']);

cmd('reunioncurtainwall', 'Pet syndicate reunion-compound-auction-compound-auction curtainwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncurtainwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncurtainwalllaw', 'dividendcompoundauctioncompoundauctioncurtainwallmark']);

cmd('resonancecurtainwall', 'Hunter guild hall resonance-compound-auction-compound-auction curtainwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecurtainwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncurtainwalllaw', 'yieldcompoundauctioncompoundauctioncurtainwallmark']);

cmd('sunsetcurtainwall', 'Heir-war sunset-compound-auction-compound-auction curtainwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcurtainwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionCurtainwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCurtainwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAINWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCurtainwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAINWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncurtainwalllaw', 'panelcompoundauctioncompoundauctioncurtainwallmark']);
}
