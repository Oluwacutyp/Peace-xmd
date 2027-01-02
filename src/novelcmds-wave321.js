// Novel wave-321 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackstonewall, dissentstonewall, lockstonewall, forfeitstonewall, reprievestonewall, royaltystonewall, reunionstonewall, resonancestonewall, sunsetstonewall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave321(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 321: buyback stonewalls, dissent stonewalls, lock
// stonewalls, forfeit stonewalls, reprieve stonewalls, royalty
// stonewalls, reunion stonewalls, resonance stonewalls, sunset
// stonewalls.
// Compound-auction-compound-auction stonewall precedents +
// partner compounding: buyback stonewall precedents + forgery
// compounding, dissent stonewall precedents + claim compounding,
// lock stonewall precedents + ultimate compounding, forfeit
// stonewall precedents + endowment compounding, reprieve
// stonewall precedents + release compounding, royalty stonewall
// precedents + graduation compounding, reunion stonewall
// precedents + dividend compounding, resonance stonewall
// precedents + yield compounding, sunset stonewall precedents +
// panel compounding.
// All composed into wave 1–320 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-319 shieldwall skim pool by 15%, partner compounding
// marks that shieldwall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-319
// shieldwall skim pools. Stonewall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall-suffixed
// law/mark aliases already route to the older commands. No
// stonewall-family name existed before; plain
// 'stonewall'/'stonewalls'/'sectstonewall' stay free.

cmd('buybackstonewall', 'Provenance buyback-compound-auction-compound-auction stonewall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackstonewall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionstonewalllaw', 'forgerycompoundauctioncompoundauctionstonewallmark']);

cmd('dissentstonewall', 'Precedent dissent-compound-auction-compound-auction stonewall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentstonewall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionstonewalllaw', 'claimcompoundauctioncompoundauctionstonewallmark']);

cmd('lockstonewall', 'Raid lock-compound-auction-compound-auction stonewall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockstonewall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionstonewalllaw', 'ultimatecompoundauctioncompoundauctionstonewallmark']);

cmd('forfeitstonewall', 'Regent forfeit-compound-auction-compound-auction stonewall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitstonewall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionstonewalllaw', 'endowmentcompoundauctioncompoundauctionstonewallmark']);

cmd('reprievestonewall', 'Stable league reprieve-compound-auction-compound-auction stonewall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievestonewall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionstonewalllaw', 'releasecompoundauctioncompoundauctionstonewallmark']);

cmd('royaltystonewall', 'Patent royalty-compound-auction-compound-auction stonewall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltystonewall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionstonewalllaw', 'graduationcompoundauctioncompoundauctionstonewallmark']);

cmd('reunionstonewall', 'Pet syndicate reunion-compound-auction-compound-auction stonewall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionstonewall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionstonewalllaw', 'dividendcompoundauctioncompoundauctionstonewallmark']);

cmd('resonancestonewall', 'Hunter guild hall resonance-compound-auction-compound-auction stonewall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancestonewall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionstonewalllaw', 'yieldcompoundauctioncompoundauctionstonewallmark']);

cmd('sunsetstonewall', 'Heir-war sunset-compound-auction-compound-auction stonewall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetstonewall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionStonewallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionStonewallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STONEWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionStonewallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STONEWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionstonewalllaw', 'panelcompoundauctioncompoundauctionstonewallmark']);
}
