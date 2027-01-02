// Novel wave-335 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcastlewall, dissentcastlewall, lockcastlewall, forfeitcastlewall, reprievecastlewall, royaltycastlewall, reunioncastlewall, resonancecastlewall, sunsetcastlewall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave335(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 335: buyback castlewalls, dissent castlewalls, lock
// castlewalls, forfeit castlewalls, reprieve castlewalls, royalty
// castlewalls, reunion castlewalls, resonance castlewalls, sunset
// castlewalls.
// Compound-auction-compound-auction castlewall precedents +
// partner compounding: buyback castlewall precedents + forgery
// compounding, dissent castlewall precedents + claim compounding,
// lock castlewall precedents + ultimate compounding, forfeit
// castlewall precedents + endowment compounding, reprieve
// castlewall precedents + release compounding, royalty castlewall
// precedents + graduation compounding, reunion castlewall
// precedents + dividend compounding, resonance castlewall
// precedents + yield compounding, sunset castlewall precedents +
// panel compounding.
// All composed into wave 1–334 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-333 fortwall skim pool by 15%, partner compounding
// marks that fortwall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-333
// fortwall skim pools. Castlewall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall/towerwall/fortwall/castlewall-suffixed
// law/mark aliases already route to the older commands. No
// castlewall-family name existed before; plain
// 'castlewall'/'castlewalls'/'sectcastlewall' stay free.

cmd('buybackcastlewall', 'Provenance buyback-compound-auction-compound-auction castlewall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcastlewall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncastlewalllaw', 'forgerycompoundauctioncompoundauctioncastlewallmark']);

cmd('dissentcastlewall', 'Precedent dissent-compound-auction-compound-auction castlewall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcastlewall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncastlewalllaw', 'claimcompoundauctioncompoundauctioncastlewallmark']);

cmd('lockcastlewall', 'Raid lock-compound-auction-compound-auction castlewall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcastlewall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncastlewalllaw', 'ultimatecompoundauctioncompoundauctioncastlewallmark']);

cmd('forfeitcastlewall', 'Regent forfeit-compound-auction-compound-auction castlewall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcastlewall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncastlewalllaw', 'endowmentcompoundauctioncompoundauctioncastlewallmark']);

cmd('reprievecastlewall', 'Stable league reprieve-compound-auction-compound-auction castlewall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecastlewall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncastlewalllaw', 'releasecompoundauctioncompoundauctioncastlewallmark']);

cmd('royaltycastlewall', 'Patent royalty-compound-auction-compound-auction castlewall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycastlewall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncastlewalllaw', 'graduationcompoundauctioncompoundauctioncastlewallmark']);

cmd('reunioncastlewall', 'Pet syndicate reunion-compound-auction-compound-auction castlewall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncastlewall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncastlewalllaw', 'dividendcompoundauctioncompoundauctioncastlewallmark']);

cmd('resonancecastlewall', 'Hunter guild hall resonance-compound-auction-compound-auction castlewall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecastlewall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncastlewalllaw', 'yieldcompoundauctioncompoundauctioncastlewallmark']);

cmd('sunsetcastlewall', 'Heir-war sunset-compound-auction-compound-auction castlewall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcastlewall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionCastlewallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCastlewallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASTLEWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCastlewallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASTLEWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncastlewalllaw', 'panelcompoundauctioncompoundauctioncastlewallmark']);
}
