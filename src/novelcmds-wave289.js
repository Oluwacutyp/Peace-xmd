// Novel wave-289 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackinnerbailey, dissentinnerbailey, lockinnerbailey, forfeitinnerbailey, reprieveinnerbailey, royaltyinnerbailey, reunioninnerbailey, resonanceinnerbailey, sunsetinnerbailey.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave289(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 289: buyback innerbaileys, dissent innerbaileys, lock
// innerbaileys, forfeit innerbaileys, reprieve innerbaileys, royalty
// innerbaileys, reunion innerbaileys, resonance innerbaileys, sunset
// innerbaileys.
// Compound-auction-compound-auction innerbailey precedents +
// partner compounding: buyback innerbailey precedents + forgery
// compounding, dissent innerbailey precedents + claim compounding,
// lock innerbailey precedents + ultimate compounding, forfeit
// innerbailey precedents + endowment compounding, reprieve
// innerbailey precedents + release compounding, royalty innerbailey
// precedents + graduation compounding, reunion innerbailey
// precedents + dividend compounding, resonance innerbailey
// precedents + yield compounding, sunset innerbailey precedents +
// panel compounding.
// All composed into wave 1–288 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-287 outerbailey skim pool by 15%, partner compounding
// marks that outerbailey skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-287
// outerbailey skim pools. Innerbailey-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey-suffixed
// law/mark aliases already route to the older commands. No
// innerbailey-family name existed before; plain
// 'innerbailey'/'innerbaileys'/'sectinnerbailey' stay free.

cmd('buybackinnerbailey', 'Provenance buyback-compound-auction-compound-auction innerbailey precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackinnerbailey', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'buybackCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioninnerbaileylaw', 'forgerycompoundauctioncompoundauctioninnerbaileymark']);

cmd('dissentinnerbailey', 'Precedent dissent-compound-auction-compound-auction innerbailey precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentinnerbailey', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'claimCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'dissentCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioninnerbaileylaw', 'claimcompoundauctioncompoundauctioninnerbaileymark']);

cmd('lockinnerbailey', 'Raid lock-compound-auction-compound-auction innerbailey precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockinnerbailey', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'lockCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioninnerbaileylaw', 'ultimatecompoundauctioncompoundauctioninnerbaileymark']);

cmd('forfeitinnerbailey', 'Regent forfeit-compound-auction-compound-auction innerbailey precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitinnerbailey', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioninnerbaileylaw', 'endowmentcompoundauctioncompoundauctioninnerbaileymark']);

cmd('reprieveinnerbailey', 'Stable league reprieve-compound-auction-compound-auction innerbailey precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveinnerbailey', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'releaseCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioninnerbaileylaw', 'releasecompoundauctioncompoundauctioninnerbaileymark']);

cmd('royaltyinnerbailey', 'Patent royalty-compound-auction-compound-auction innerbailey precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyinnerbailey', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'graduationCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioninnerbaileylaw', 'graduationcompoundauctioncompoundauctioninnerbaileymark']);

cmd('reunioninnerbailey', 'Pet syndicate reunion-compound-auction-compound-auction innerbailey precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioninnerbailey', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'dividendCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'reunionCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioninnerbaileylaw', 'dividendcompoundauctioncompoundauctioninnerbaileymark']);

cmd('resonanceinnerbailey', 'Hunter guild hall resonance-compound-auction-compound-auction innerbailey precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceinnerbailey', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'yieldCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioninnerbaileylaw', 'yieldcompoundauctioncompoundauctioninnerbaileymark']);

cmd('sunsetinnerbailey', 'Heir-war sunset-compound-auction-compound-auction innerbailey precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetinnerbailey', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'panelCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioninnerbaileylaw', 'panelcompoundauctioncompoundauctioninnerbaileymark']);
}
