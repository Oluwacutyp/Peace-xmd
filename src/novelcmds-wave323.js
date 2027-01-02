// Novel wave-323 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackhighwall, dissenthighwall, lockhighwall, forfeithighwall, reprievehighwall, royaltyhighwall, reunionhighwall, resonancehighwall, sunsethighwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave323(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 323: buyback highwalls, dissent highwalls, lock
// highwalls, forfeit highwalls, reprieve highwalls, royalty
// highwalls, reunion highwalls, resonance highwalls, sunset
// highwalls.
// Compound-auction-compound-auction highwall precedents +
// partner compounding: buyback highwall precedents + forgery
// compounding, dissent highwall precedents + claim compounding,
// lock highwall precedents + ultimate compounding, forfeit
// highwall precedents + endowment compounding, reprieve
// highwall precedents + release compounding, royalty highwall
// precedents + graduation compounding, reunion highwall
// precedents + dividend compounding, resonance highwall
// precedents + yield compounding, sunset highwall precedents +
// panel compounding.
// All composed into wave 1–322 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-321 stonewall skim pool by 15%, partner compounding
// marks that stonewall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-321
// stonewall skim pools. Highwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall-suffixed
// law/mark aliases already route to the older commands. No
// highwall-family name existed before; plain
// 'highwall'/'highwalls'/'secthighwall' stay free.

cmd('buybackhighwall', 'Provenance buyback-compound-auction-compound-auction highwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackhighwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionhighwalllaw', 'forgerycompoundauctioncompoundauctionhighwallmark']);

cmd('dissenthighwall', 'Precedent dissent-compound-auction-compound-auction highwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissenthighwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionhighwalllaw', 'claimcompoundauctioncompoundauctionhighwallmark']);

cmd('lockhighwall', 'Raid lock-compound-auction-compound-auction highwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockhighwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionhighwalllaw', 'ultimatecompoundauctioncompoundauctionhighwallmark']);

cmd('forfeithighwall', 'Regent forfeit-compound-auction-compound-auction highwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeithighwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionhighwalllaw', 'endowmentcompoundauctioncompoundauctionhighwallmark']);

cmd('reprievehighwall', 'Stable league reprieve-compound-auction-compound-auction highwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievehighwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionhighwalllaw', 'releasecompoundauctioncompoundauctionhighwallmark']);

cmd('royaltyhighwall', 'Patent royalty-compound-auction-compound-auction highwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyhighwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionhighwalllaw', 'graduationcompoundauctioncompoundauctionhighwallmark']);

cmd('reunionhighwall', 'Pet syndicate reunion-compound-auction-compound-auction highwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionhighwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionhighwalllaw', 'dividendcompoundauctioncompoundauctionhighwallmark']);

cmd('resonancehighwall', 'Hunter guild hall resonance-compound-auction-compound-auction highwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancehighwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionhighwalllaw', 'yieldcompoundauctioncompoundauctionhighwallmark']);

cmd('sunsethighwall', 'Heir-war sunset-compound-auction-compound-auction highwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsethighwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionHighwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionHighwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-HIGHWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionHighwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_HIGHWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionhighwalllaw', 'panelcompoundauctioncompoundauctionhighwallmark']);
}
