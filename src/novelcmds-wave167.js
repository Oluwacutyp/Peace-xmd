// Novel wave-167 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackditch, dissentditch, lockditch, forfeitditch, reprieveditch, royaltyditch, reunionditch, resonanceditch, sunsetditch.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave167(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 167: buyback ditches, dissent ditches, lock
// ditches, forfeit ditches, reprieve ditches, royalty
// ditches, reunion ditches, resonance ditches, sunset
// ditches.
// Compound-auction-compound-auction ditch precedents /
// compound-auction ditch precedents + forgery compounding,
// dissent ditch precedents + claim compounding, lock ditch
// precedents + ultimate compounding, forfeit ditch precedents
// + endowment compounding, reprieve ditch precedents +
// release compounding, royalty ditch precedents + graduation
// compounding, reunion ditch precedents + dividend
// compounding, resonance ditch precedents + yield
// compounding, sunset ditch precedents + panel compounding.
// All composed into wave 1–166 state: the ditch cites the
// wave-165 scarp skim pool by 15%), partner compounding marks
// that scarp skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-165
// scarp skim pools. Ditch-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterditch/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch law/mark aliases already
// route to the older commands. No ditch-family name existed
// 'ditch'/'ditches'/'sectditch' stay free.

cmd('buybackditch', 'Provenance buyback-compound-auction-compound-auction ditch precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackditch', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'buybackCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionditchlaw', 'forgerycompoundauctioncompoundauctionditchmark']);

cmd('dissentditch', 'Precedent dissent-compound-auction-compound-auction ditch precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentditch', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'claimCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'dissentCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionditchlaw', 'claimcompoundauctioncompoundauctionditchmark']);

cmd('lockditch', 'Raid lock-compound-auction-compound-auction ditch precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockditch', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'lockCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionditchlaw', 'ultimatecompoundauctioncompoundauctionditchmark']);

cmd('forfeitditch', 'Regent forfeit-compound-auction-compound-auction ditch precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitditch', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionditchlaw', 'endowmentcompoundauctioncompoundauctionditchmark']);

cmd('reprieveditch', 'Stable league reprieve-compound-auction-compound-auction ditch precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveditch', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'releaseCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionditchlaw', 'releasecompoundauctioncompoundauctionditchmark']);

cmd('royaltyditch', 'Patent royalty-compound-auction-compound-auction ditch precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyditch', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'graduationCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionditchlaw', 'graduationcompoundauctioncompoundauctionditchmark']);

cmd('reunionditch', 'Pet syndicate reunion-compound-auction-compound-auction ditch precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionditch', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'dividendCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'reunionCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionditchlaw', 'dividendcompoundauctioncompoundauctionditchmark']);

cmd('resonanceditch', 'Hunter guild hall resonance-compound-auction-compound-auction ditch precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceditch', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'yieldCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionditchlaw', 'yieldcompoundauctioncompoundauctionditchmark']);

cmd('sunsetditch', 'Heir-war sunset-compound-auction-compound-auction ditch precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetditch', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'panelCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionditchlaw', 'panelcompoundauctioncompoundauctionditchmark']);
}
