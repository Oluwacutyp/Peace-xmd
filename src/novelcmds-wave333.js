// Novel wave-333 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackfortwall, dissentfortwall, lockfortwall, forfeitfortwall, reprievefortwall, royaltyfortwall, reunionfortwall, resonancefortwall, sunsetfortwall.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave333(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 333: buyback fortwalls, dissent fortwalls, lock
// fortwalls, forfeit fortwalls, reprieve fortwalls, royalty
// fortwalls, reunion fortwalls, resonance fortwalls, sunset
// fortwalls.
// Compound-auction-compound-auction fortwall precedents +
// partner compounding: buyback fortwall precedents + forgery
// compounding, dissent fortwall precedents + claim compounding,
// lock fortwall precedents + ultimate compounding, forfeit
// fortwall precedents + endowment compounding, reprieve
// fortwall precedents + release compounding, royalty fortwall
// precedents + graduation compounding, reunion fortwall
// precedents + dividend compounding, resonance fortwall
// precedents + yield compounding, sunset fortwall precedents +
// panel compounding.
// All composed into wave 1–332 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-331 towerwall skim pool by 15%, partner compounding
// marks that towerwall skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-331
// towerwall skim pools. Fortwall-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey/gatekeep/towerkeep/castlekeep/outerkeep/innerkeep/highkeep/stonekeep/ironkeep/hillkeep/cliffkeep/watchkeep/seawall/ringwall/shieldwall/stonewall/highwall/innerwall/outerwall/gatewall/towerwall/fortwall-suffixed
// law/mark aliases already route to the older commands. No
// fortwall-family name existed before; plain
// 'fortwall'/'fortwalls'/'sectfortwall' stay free.

cmd('buybackfortwall', 'Provenance buyback-compound-auction-compound-auction fortwall precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackfortwall', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'buybackCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionfortwalllaw', 'forgerycompoundauctioncompoundauctionfortwallmark']);

cmd('dissentfortwall', 'Precedent dissent-compound-auction-compound-auction fortwall precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentfortwall', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'claimCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'dissentCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionfortwalllaw', 'claimcompoundauctioncompoundauctionfortwallmark']);

cmd('lockfortwall', 'Raid lock-compound-auction-compound-auction fortwall precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockfortwall', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'lockCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionfortwalllaw', 'ultimatecompoundauctioncompoundauctionfortwallmark']);

cmd('forfeitfortwall', 'Regent forfeit-compound-auction-compound-auction fortwall precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitfortwall', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionfortwalllaw', 'endowmentcompoundauctioncompoundauctionfortwallmark']);

cmd('reprievefortwall', 'Stable league reprieve-compound-auction-compound-auction fortwall precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievefortwall', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'releaseCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionfortwalllaw', 'releasecompoundauctioncompoundauctionfortwallmark']);

cmd('royaltyfortwall', 'Patent royalty-compound-auction-compound-auction fortwall precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyfortwall', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'graduationCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionfortwalllaw', 'graduationcompoundauctioncompoundauctionfortwallmark']);

cmd('reunionfortwall', 'Pet syndicate reunion-compound-auction-compound-auction fortwall precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionfortwall', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'dividendCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'reunionCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionfortwalllaw', 'dividendcompoundauctioncompoundauctionfortwallmark']);

cmd('resonancefortwall', 'Hunter guild hall resonance-compound-auction-compound-auction fortwall precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancefortwall', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'yieldCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionfortwalllaw', 'yieldcompoundauctioncompoundauctionfortwallmark']);

cmd('sunsetfortwall', 'Heir-war sunset-compound-auction-compound-auction fortwall precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetfortwall', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', compoundCounter: 'panelCompoundAuctionCompoundAuctionFortwallMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionFortwallRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FORTWALL', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionFortwallPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FORTWALL_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionfortwalllaw', 'panelcompoundauctioncompoundauctionfortwallmark']);
}
