// Novel wave-163 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackterreplein, dissentterreplein, lockterreplein, forfeitterreplein, reprieveterreplein, royaltyterreplein, reunionterreplein, resonanceterreplein, sunsetterreplein.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave163(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 163: buyback terrepleins, dissent terrepleins, lock
// terrepleins, forfeit terrepleins, reprieve terrepleins, royalty
// terrepleins, reunion terrepleins, resonance terrepleins, sunset
// terrepleins.
// Compound-auction-compound-auction terreplein precedents /
// compound-auction terreplein precedents + forgery compounding,
// dissent terreplein precedents + claim compounding, lock terreplein
// precedents + ultimate compounding, forfeit terreplein precedents
// + endowment compounding, reprieve terreplein precedents +
// release compounding, royalty terreplein precedents + graduation
// compounding, reunion terreplein precedents + dividend
// compounding, resonance terreplein precedents + yield
// compounding, sunset terreplein precedents + panel compounding.
// All composed into wave 1–162 state: the terreplein cites the
// wave-161 banquette skim pool by 15%), partner compounding marks
// that banquette skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-161
// banquette skim pools. Terreplein-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein law/mark aliases already
// route to the older commands. No terreplein-family name existed
// 'terreplein'/'terrepleins'/'sectterreplein' stay free.

cmd('buybackterreplein', 'Provenance buyback-compound-auction-compound-auction terreplein precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackterreplein', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionterrepleinlaw', 'forgerycompoundauctioncompoundauctionterrepleinmark']);

cmd('dissentterreplein', 'Precedent dissent-compound-auction-compound-auction terreplein precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentterreplein', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'claimCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionterrepleinlaw', 'claimcompoundauctioncompoundauctionterrepleinmark']);

cmd('lockterreplein', 'Raid lock-compound-auction-compound-auction terreplein precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockterreplein', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'lockCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionterrepleinlaw', 'ultimatecompoundauctioncompoundauctionterrepleinmark']);

cmd('forfeitterreplein', 'Regent forfeit-compound-auction-compound-auction terreplein precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitterreplein', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionterrepleinlaw', 'endowmentcompoundauctioncompoundauctionterrepleinmark']);

cmd('reprieveterreplein', 'Stable league reprieve-compound-auction-compound-auction terreplein precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveterreplein', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionterrepleinlaw', 'releasecompoundauctioncompoundauctionterrepleinmark']);

cmd('royaltyterreplein', 'Patent royalty-compound-auction-compound-auction terreplein precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyterreplein', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionterrepleinlaw', 'graduationcompoundauctioncompoundauctionterrepleinmark']);

cmd('reunionterreplein', 'Pet syndicate reunion-compound-auction-compound-auction terreplein precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionterreplein', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionterrepleinlaw', 'dividendcompoundauctioncompoundauctionterrepleinmark']);

cmd('resonanceterreplein', 'Hunter guild hall resonance-compound-auction-compound-auction terreplein precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceterreplein', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionterrepleinlaw', 'yieldcompoundauctioncompoundauctionterrepleinmark']);

cmd('sunsetterreplein', 'Heir-war sunset-compound-auction-compound-auction terreplein precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetterreplein', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'panelCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionterrepleinlaw', 'panelcompoundauctioncompoundauctionterrepleinmark']);
}
