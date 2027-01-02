// Novel wave-16 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryroyalty, dissentroyalty, lockbreak, forfeitprecedent, reprievepool, lineageschool, reuniondividend, resonancetier, sunsetprecedent.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave16(cmd, deps) {
  const { DISSENT_PRECEDENT_ROYALTY, FORFEIT_PRECEDENT_ROYALTY, FORGERY_PRECEDENT_ROYALTY, HALL_UPGRADES, OVERRIDE_LOCK_BREAK_VOTES, PANEL_PRECEDENT_ROYALTY, POISON_STRAINS, R, RAID_CURSES, REGALIA, REGIONS, REPRIEVE_POOL_MIN, ROYALTY_PRECEDENT_ROYALTY, SUNSET_PRECEDENT_BONUS_DAYS, SUNSET_PRECEDENT_ROYALTY, ULTIMATE_CHARGE, capstoneCount, capstoneSynergyRate, comboChainCashout, compoundClaimBonusFor, counterBidAuctionNet, dowryCompoundTierInterest, energyWall, ensureJ, ensureNovel, escrowGate, feeAuctionRoyalty, fmt, forfeitAppealRefundFor, lockBreakVotesFor, poisonResistanceFor, poolSolvencyGrade, poolSolvencyRatio, regaliaPower, reprievePoolReturn, reunionDividend, royaltyCompoundGrowth, royaltyGate, spendEnergy, syndicateWeightFor, treatyFinePts, whistleProtected, whistleStipendFor, world } = deps;
// ── Wave 16: forgery royalties, dissent royalties, lock breaks, ─────
// forfeit precedents, reprieve pools, lineage schools, reunion
// dividends, resonance tiers, sunset precedents.
// Forgery-precedent royalties + counter-bid auctions, dissent-
// precedent royalties + compound-pool claims, override-lock breaks
// + combo-chain cashouts, forfeit-appeal precedents + stipend
// tiers, reprieve-bond pools + dowry tier-3, royalty-precedent
// royalties + lineage schools, reunion dividends + lending-fee
// auctions, resonance tiers + yield compounding, sunset-appeal
// precedents + panel-royalty compounding. All composed into wave
// 1–15 state: citations pay precedent authors, counter-bid auctions
// pass sets whole, compound claims pay their bonus, broken locks
// restore veto law, chains cash out, cited forfeit law refunds
// deeper, stipend tiers pay more, bond pools settle in the race,
// tier-3 dowries release deeper, schools resist, reunion dividends
// split across reunited seats, fee auctions lend seats, resonance
// tiers fatten claim bonds, compounded yields deepen dividends,
// cited sunset law restores a further day, panel pools compound.
// body levels.

// ── Forgery-precedent royalties + counter-bid auctions ───────────────────
cmd('forgeryroyalty', 'Provenance forgery-precedent royalties + counter-bid auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.forgeryAppealPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑🏺⚖️↩️📜💎 No forgery-precedent royalties wait in your name. Citations of your forgery law pay ${FORGERY_PRECEDENT_ROYALTY} stones each into its pool: .forgeryprecedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.forgeryRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`👑🏺⚖️↩️📜💎 ${ctx.u.name} claimed forgery-precedent royalties`);
    return R(`👑🏺⚖️↩️📜💎✨ *FORGERY-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited forgery precedent${mine.length === 1 ? '' : 's'} (${FORGERY_PRECEDENT_ROYALTY} a citation — .forgeryprecedent cite composes the royalty), fame +2. Restored chains pay their restorer.`,
      ['.forgeryprecedent cite', '.forgeryappeal']);
  }
  if (sub === 'auction' || sub === 'close') {
    const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot)
      return R('Usage: .forgeryroyalty auction <lot#> — the seller closes a standing counter-bid as an auction. Lots: .forgeryprecedent');
    if (lot.seller !== ctx.from)
      return R(`👑🏺🔨↩️🔨 Only the seller (${lot.sellerName}) closes the counter-bid auction on lot #${lot.id}.`);
    if (!lot.counterBid || !lot.counterBidder)
      return R(`👑🏺🔨↩️🔨 No counter-bid stands on lot #${lot.id} to auction. Counter-bids: .forgeryprecedent counterbid ${lot.id} <stones>`);
    const winner = ctx.peace.db.users[lot.counterBidder];
    if (!winner) return R('👑🏺🔨↩️🔨 The counter-bidder has left Galaxy.');
    if (lot.bidder && lot.bidder !== lot.counterBidder) {
      const prev = ctx.peace.db.users[lot.bidder];
      if (prev) ensureJ(prev).stones += lot.price;
    }
    const price = lot.counterBid;
    const net = counterBidAuctionNet(price);
    // Wave 17 counter-bid buybacks (.forgerycompound) answer this.
    w.counterBidAuctionSales ??= [];
    w.counterBidAuctionSales.push({ lot: lot.id, seller: ctx.from,
      sellerName: ctx.u.name, winner: lot.counterBidder,
      winnerName: winner.name, pieces: [...lot.pieces], price,
      at: Date.now() });
    w.relicSetAuctions = w.relicSetAuctions.filter(x => x !== lot);
    j.stones += net; n.fame += 6; n.counterBidAuctions++;
    const wn = ensureNovel(winner);
    wn.relicProvenance ??= {};
    for (const id of lot.pieces) {
      if (!wn.regalia.includes(id)) wn.regalia.push(id);
      const chain = [...(lot.provenance[id] || [lot.sellerName])];
      if (chain.at(-1) !== winner.name) chain.push(winner.name);
      wn.relicProvenance[id] = chain;
    }
    wn.relicsWon += lot.pieces.length; wn.fame += 8;
    w.chronicle2.unshift(`👑🏺🔨↩️🔨 ${winner.name} won a counter-bid auction`);
    return R(`👑🏺🔨↩️🔨✨ *COUNTER-BID AUCTION CLOSED — ${lot.pieces.map(id => REGALIA[id][1]).join(' · ')} pass whole to ${winner.name}* at their ${price}-stone counter-bid (seller ${ctx.u.name} nets ${net}${lot.bidder && lot.bidder !== lot.counterBidder ? `, ${lot.bidderName}'s bid refunded whole` : ''}). Regalia power ${regaliaPower(wn)} — heir duels compose it, provenance chains pass with every piece. The counter-bid was not a shield; it was the price.`,
      ['.relicprovenance', '.sectregalia']);
  }
  const royalties = w.forgeryAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🏺⚖️↩️📜💎🔨 *FORGERY ROYALTIES / COUNTER-BID AUCTIONS* — precedents on record ${w.forgeryAppealPrecedents.length} · royalties collected ${n.forgeryRoyalties} stones · counter-bid auctions closed ${n.counterBidAuctions}\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.holderName}'s ${REGALIA[x.piece][1]} law royalty pool ${x.royaltyPool} — holder claims: .forgeryroyalty royalty`).join('\n') + '\n'
      : '') +
    (w.relicSetAuctions.filter(l => l.counterBid).length
      ? w.relicSetAuctions.filter(l => l.counterBid).map(l => `🔨 Lot #${l.id} counter-bid ${l.counterBid} by ${l.counterBidderName} — seller closes: .forgeryroyalty auction ${l.id}`).join('\n') + '\n'
      : '') +
    `Claim forgery royalties: .forgeryroyalty royalty · close a counter-bid auction (seller): .forgeryroyalty auction <lot>`,
    ['.forgeryroyalty royalty', '.forgeryprecedent']);
}, ['forgerylawroyalty', 'counterbidauction']);

// ── Dissent-precedent royalties + compound-pool claims ───────────────────
cmd('dissentroyalty', 'Precedent dissent-precedent royalties + compound-pool claims', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.dissentAppealPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.dissenter === ctx.from || x.dissenterName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑⚖️📜↩️💎 No dissent-precedent royalties wait in your name. Citations of your restored dissent pay ${DISSENT_PRECEDENT_ROYALTY} stones each into its pool: .dissentprecedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.dissentRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️📜↩️💎 ${ctx.u.name} claimed dissent-precedent royalties`);
    return R(`👑⚖️📜↩️💎✨ *DISSENT-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited dissent precedent${mine.length === 1 ? '' : 's'} (${DISSENT_PRECEDENT_ROYALTY} a citation — .dissentprecedent cite composes the royalty), fame +2. The minority opinion earns.`,
      ['.dissentprecedent cite', '.dissentappeal']);
  }
  if (sub === 'compoundclaim' || sub === 'claimpool' || sub === 'compound') {
    const lotId = parseInt(ctx.args[1]);
    const mine = w.precedents.filter(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.appellant === ctx.from || x.appellantName === ctx.u.name)
      && (!lotId || x.lot === lotId));
    const pool = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!pool)
      return R('Usage: .dissentroyalty compoundclaim [lot#] — claim a compound-marked chain pool with its 10% compound bonus. Compound one: .dissentprecedent compound [lot]');
    // Wave 17 compound-claim precedents (.dissentcompound): a
    // cited precedent raises the bonus to 15%; the claim writes
    // fresh precedent law.
    const bonus = compoundClaimBonusFor(pool,
      n.compoundClaimPrecedentCited);
    n.compoundClaimPrecedentCited = false;
    w.compoundClaimPrecedents ??= [];
    w.compoundClaimPrecedents.push({ appellant: ctx.from,
      appellantName: ctx.u.name, pool, bonus, at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += pool + bonus;
    n.compoundPoolClaims++; n.chainRoyalties += pool + bonus; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️⛓️💎📈 ${ctx.u.name} claimed a compound royalty pool`);
    return R(`👑⚖️⛓️💎📈✨ *COMPOUND-POOL CLAIM — ${ctx.u.name} collects ${pool + bonus} stones* (${pool} pool + ${bonus} compound bonus at 10% — .dissentprecedent compound grew it on every citation), fame +2. Law left compounding pays twice.`,
      ['.dissentprecedent compound', '.dissentappeal royalty']);
  }
  const pools = w.precedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑⚖️📜↩️💎⛓️📈 *DISSENT ROYALTIES / COMPOUND CLAIMS* — precedents on record ${w.dissentAppealPrecedents.length} · royalties collected ${n.dissentRoyalties} stones · compound pools claimed ${n.compoundPoolClaims}\n` +
    (pools.length
      ? pools.map(x => `⛓️ Chain law lot #${x.lot} pool ${x.royaltyPool} for ${x.appellantName}${x.royaltyCompound ? ' 📈 compounding — claim with bonus: .dissentroyalty compoundclaim ' + x.lot : ''}`).join('\n') + '\n'
      : '') +
    `Claim dissent royalties: .dissentroyalty royalty · claim a compound pool (+10% bonus): .dissentroyalty compoundclaim [lot]`,
    ['.dissentroyalty royalty', '.dissentprecedent']);
}, ['dissentlawroyalty', 'compoundclaim']);

// ── Override-lock breaks + combo-chain cashouts ──────────────────────────
cmd('lockbreak', 'Raid override-lock breaks + combo-chain cashouts', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'break' || sub === 'unlock') {
    if (!raid) return R('🏷️🌕↩️🔒💥 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️🔒💥 Lock breaks land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️🔒💥 Only party members break locks. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .lockbreak break <' + Object.keys(RAID_CURSES).join('|') + '> — break an override lock with two party voices');
    raid.lockedCurses ??= [];
    if (!raid.lockedCurses.includes(id))
      return R(`🏷️🌕↩️🔒💥 The ${curse[1]} carries no override lock to break. Locks: .overridelock lock ${id}`);
    raid.lockBreakVotes ??= {};
    raid.lockBreakVotes[id] ??= {};
    if (raid.lockBreakVotes[id][ctx.from])
      return R(`🏷️🌕↩️🔒💥 Your break voice already stands on the ${curse[1]} (${Object.keys(raid.lockBreakVotes[id]).length}/${OVERRIDE_LOCK_BREAK_VOTES}).`);
    raid.lockBreakVotes[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.lockBreakVotes[id]).length;
    // Wave 17 lock-break precedents (.lockprecedent): a cited
    // precedent lets one voice break the lock.
    if (votes < lockBreakVotesFor(raid.lockBreakPrecedentCited))
      return R(`🗳️🌕↩️🔒💥 *LOCK-BREAK VOICE — ${ctx.u.name} moves to break the lock on the ${curse[1]}* (${votes}/${OVERRIDE_LOCK_BREAK_VOTES}). One more party member breaks it: .lockbreak break ${id}`,
        ['.lockbreak break ' + id, '.overridelock']);
    raid.lockedCurses = raid.lockedCurses.filter(x => x !== id);
    delete raid.lockBreakVotes[id];
    raid.lockBreakPrecedentCited = false;
    w.lockBreakPrecedents ??= [];
    w.lockBreakPrecedents.push({ curse: id, breaker: ctx.from,
      breakerName: ctx.u.name, at: Date.now() });
    n.overrideLockBreaks++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️🔒💥 Override lock broken: the ${curse[1]} answers vetoes again`);
    return R(`🏷️🌕↩️🔒💥✨ *OVERRIDE LOCK BROKEN — the ${curse[1]} is unlocked!* ${OVERRIDE_LOCK_BREAK_VOTES} party voices broke the seal: veto (.curseveto) and counter-veto (.counterveto) law answers it again, breaker fame +2. No seal is forever.`,
      ['.counterveto counter ' + id, '.curseveto veto ' + id]);
  }
  if (sub === 'cashout' || sub === 'cash') {
    if (!raid) return R('🏷️🌟⛓️💎 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟⛓️💎 Only party members cash out the chain. Join: .guildraid join');
    const chain = raid.comboChain || 0;
    if (!chain)
      return R('🏷️🌟⛓️💎 No combo chain stands to cash out. Prime a combo and unleash an ultimate to build one: .curseoverride combo → .raiddraft ultimate');
    const payout = comboChainCashout(chain);
    raid.comboChain = 0;
    j.stones += payout; n.comboChainCashouts++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌟⛓️💎 ${ctx.u.name} cashed out a ${chain}-link combo chain`);
    return R(`🏷️🌟⛓️💎✨ *COMBO-CHAIN CASHOUT — ${ctx.u.name} cashes the ${chain}-link chain for ${payout} stones* (25 a link; the chain ends instead of riding the next ultimate at +${Math.min(15, chain * 3)}% — .raiddraft ultimate composes a standing chain), fame +2. Momentum, banked.`,
      ['.raiddraft ultimate', '.overridelock chain']);
  }
  return R(`🏷️🌕↩️🔒💥🌟⛓️💎 *LOCK BREAKS / CHAIN CASHOUTS* — locks broken by you ${n.overrideLockBreaks} · chains cashed ${n.comboChainCashouts}\n` +
    (raid?.draft
      ? `Draft: 🔒 locked ${(raid.lockedCurses || []).join(', ') || 'none'} · combo chain ${raid.comboChain || 0} link(s) (cashout ${comboChainCashout(raid.comboChain || 0)} stones) · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Break a lock (${OVERRIDE_LOCK_BREAK_VOTES} party voices): .lockbreak break <id> · cash out the chain (25/link): .lockbreak cashout`,
    ['.lockbreak cashout', '.overridelock']);
}, ['unlockcurse', 'chaincashout']);

// ── Forfeit-appeal precedents + stipend tiers ────────────────────────────
cmd('forfeitprecedent', 'Regent forfeit-appeal precedents + whistleblower stipend tiers', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.forfeitAppealPrecedents.length)
      return R('🏛️👑⚖️💎🔥↩️📜 No forfeit-appeal precedent stands to cite. An upheld forfeit appeal writes one: .forfeitappeal appeal');
    const record = town.lastBondForfeit;
    if (!record || record.regent !== ctx.from)
      return R('🏛️👑⚖️💎🔥↩️📜 Precedent citation deepens a forfeited regent\'s refund. Your forfeit must stand first: .bondforfeit forfeit');
    // Wave 17 forfeit-precedent royalties (.forfeitroyalty):
    // citing forfeit law pays its regent a royalty.
    if (j.stones < FORFEIT_PRECEDENT_ROYALTY)
      return royaltyGate(j, FORFEIT_PRECEDENT_ROYALTY, 'Citing forfeit precedent (royalty to its regent)', '.forfeitprecedent cite');
    j.stones -= FORFEIT_PRECEDENT_ROYALTY;
    const latestForfeit = w.forfeitAppealPrecedents.at(-1);
    latestForfeit.royaltyPool = (latestForfeit.royaltyPool || 0)
      + FORFEIT_PRECEDENT_ROYALTY
      // Wave 18 forfeit-royalty compounding (.forfeitcompound).
      + (latestForfeit.royaltyCompound
          ? royaltyCompoundGrowth(latestForfeit.royaltyPool || 0) : 0);
    if (record.appeal) record.appeal.cited = true;
    else n.forfeitPrecedentCited = true;
    n.forfeitPrecedents++; n.fame += 2;
    return R(`🏛️👑⚖️💎🔥↩️📜✨ *FORFEIT-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.forfeitAppealPrecedents.length} upheld forfeit appeal${w.forfeitAppealPrecedents.length === 1 ? '' : 's'}* (latest ${w.forfeitAppealPrecedents.at(-1).regentName}). An upheld appeal now refunds 60% (${forfeitAppealRefundFor(record.forfeit, true)} of ${record.forfeit} stones — .forfeitappeal vote composes the citation), fame +2.`,
      ['.forfeitappeal appeal', '.bondforfeit']);
  }
  if (sub === 'stipend' || sub === 'tier') {
    if (!whistleProtected(town, ctx.from))
      return R('🏛️👑📖🔔💎⬆️ Stipend tiers stand on protection. Blow the whistle and claim protection first: .removalbond whistle → .bondforfeit protect');
    const tier = town.whistleStipendTier || 1;
    if (tier >= 3)
      return R(`🏛️👑📖🔔💎⬆️ Your stipend already stands at tier 3 (${whistleStipendFor(town)} stones daily — .forfeitappeal stipend composes the tier).`);
    if (n.whistleStipends < tier)
      return R(`🏛️👑📖🔔💎⬆️ Tier ${tier + 1} needs ${tier} stipend${tier === 1 ? '' : 's'} taken (you ${n.whistleStipends}). Claim daily: .forfeitappeal stipend`);
    town.whistleStipendTier = tier + 1;
    n.stipendTiers++; n.citizen.pts += 2; n.citizen.lifetime += 2;
    return R(`🏛️👑📖🔔💎⬆️✨ *STIPEND TIER ${tier + 1} — ${REGIONS[region].name} raises ${ctx.u.name}'s whistleblower stipend to ${whistleStipendFor(town)} stones daily* (treasury ${fmt(treasury.balance)} — .forfeitappeal stipend composes the tier), citizen pts +2. Sustained truth-telling is senior town work.`,
      ['.forfeitappeal stipend', '.bondforfeit protect']);
  }
  return R(`🏛️👑⚖️💎🔥↩️📜🔔⬆️ *FORFEIT PRECEDENTS / STIPEND TIERS — ${REGIONS[region].name}* · treasury ${fmt(treasury.balance)} · precedents on record ${w.forfeitAppealPrecedents.length} · cited by you ${n.forfeitPrecedents} · stipend tier ${town.whistleStipendTier || 1} (${whistleStipendFor(town)}/day) · tiers raised ${n.stipendTiers}\n` +
    `Cite precedent (forfeited regents, refund 60%): .forfeitprecedent cite · raise stipend tier (protected): .forfeitprecedent stipend tier`,
    ['.forfeitprecedent cite', '.forfeitappeal stipend']);
}, ['forfeitlaw', 'stipendtier']);

// ── Reprieve-bond pools + dowry tier-3 ───────────────────────────────────
cmd('reprievepool', 'Stable league reprieve-bond pools + dowry tier-3', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'pool' || sub === 'back') {
    const riderId = ctx.mentions[0];
    const rider = riderId ? ctx.peace.db.users[riderId] : null;
    const amount = parseInt(ctx.args.find(a => /^\d+$/.test(a)));
    if (!rider || !amount || amount < REPRIEVE_POOL_MIN)
      return R(`Usage: .reprievepool pool @rider <stones ${REPRIEVE_POOL_MIN}+> — pool escrowed stones behind a relegated rider's reprieve`);
    const rn = ensureNovel(rider);
    if (!rn.reprievePending)
      return R(`🐎⬆️🕊️💎🤝 ${rider.name} carries no pending reprieve to back. Relegation writes one: .playoffrelegation race`);
    if (j.stones < amount)
      return escrowGate(j, amount, `The bond pool`, '.reprievepool');
    j.stones -= amount;
    w.reprieveBondPools ??= {};
    const bondPool = (w.reprieveBondPools[riderId] ??=
      { total: 0, contributors: {}, riderName: rider.name });
    bondPool.total += amount;
    bondPool.contributors[ctx.from] =
      (bondPool.contributors[ctx.from] || 0) + amount;
    n.reprieveBondPools++; n.fame += 2;
    return R(`🐎⬆️🕊️💎🤝✨ *REPRIEVE-BOND POOL — ${ctx.u.name} pools ${amount} stones behind ${rider.name}'s reprieve* (pool ${bondPool.total} from ${Object.keys(bondPool.contributors).length} backer${Object.keys(bondPool.contributors).length === 1 ? '' : 's'}). A reprieve win returns every backer +10% (your ${amount} → ${reprievePoolReturn(amount)} — .reprieve race composes the pool); a loss halves the pool into the next reprieve pool, fame +2.`,
      ['.reprieve join', '.reprievebond bond 100']);
  }
  if (sub === 'dowry' || sub === 'tier3' || sub === 'tier') {
    const mine = w.dowryEscrows[ctx.from];
    const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
    const esc = mine || waiting;
    if (!esc)
      return R('🧎💍💰📈⬆️⬆️ No dowry escrow touches your house to raise to tier 3. Escrow, compound and tier one: .leagueplayoff dowry escrow <stones> → .reprieve dowry compound → .reprievebond dowry tier');
    if ((esc.compoundTier || 1) < 2)
      return R(`🧎💍💰📈⬆️⬆️ Tier 3 stands on tier 2. Raise it first: .reprievebond dowry tier`);
    if ((esc.compoundTier || 1) >= 3)
      return R(`🧎💍💰📈⬆️⬆️ The ${esc.amount}-stone dowry already compounds at tier 3 (accrued ${dowryCompoundTierInterest(esc.amount, esc.at, 3)} stones, 2%/day cap 40% — release pays it: .leagueplayoff dowry release).`);
    esc.compoundTier = 3; n.dowryTier3s++;
    return R(`🧎💍💰📈⬆️⬆️✨ *DOWRY TIER 3 — the ${esc.amount}-stone escrow from ${esc.fromHouse} to ${esc.toHouse} now compounds at 2% a day, capped 40%* (accrued ${dowryCompoundTierInterest(esc.amount, esc.at, 3)} stones vs ${dowryCompoundTierInterest(esc.amount, esc.at, 2)} at tier 2). Release pays the deepest interest into the dowry total household training reads: .leagueplayoff dowry release`,
      ['.leagueplayoff dowry release', '.reprievebond dowry tier']);
  }
  const pools = Object.entries(w.reprieveBondPools || {});
  return R(`🐎⬆️🕊️💎🤝🧎💍📈⬆️ *REPRIEVE POOLS / DOWRY TIER-3* — your ${n.leaguePts} league pts${n.reprievePending ? ` · 🕊️ reprieve pending +${n.reprievePending} pts` : ''} · pools backed by you ${n.reprieveBondPools} · tier-3 dowries ${n.dowryTier3s}\n` +
    (pools.length
      ? pools.map(([, bp]) => `🤝 Pool ${bp.total} stones behind ${bp.riderName} (${Object.keys(bp.contributors).length} backers)`).join('\n') + '\n'
      : '') +
    `Pool behind a rider (${REPRIEVE_POOL_MIN}+, win +10%): .reprievepool pool @rider <stones> · raise a tier-2 dowry to tier 3 (2%/day cap 40%): .reprievepool dowry tier3`,
    ['.reprievepool pool', '.reprieve join']);
}, ['bondpool', 'dowrytier3']);

// ── Royalty-precedent royalties + lineage schools ────────────────────────
cmd('lineageschool', 'Patent royalty-precedent royalties + master lineage schools', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.royaltyAppealPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`☠️📜⚖️↩️💎 No royalty-precedent royalties wait in your name. Citations of your royalty law pay ${ROYALTY_PRECEDENT_ROYALTY} stones each into its pool: .royaltyprecedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.royaltyRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`☠️📜⚖️↩️💎 ${ctx.u.name} claimed royalty-precedent royalties`);
    return R(`☠️📜⚖️↩️💎✨ *ROYALTY-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited royalty precedent${mine.length === 1 ? '' : 's'} (${ROYALTY_PRECEDENT_ROYALTY} a citation — .royaltyprecedent cite composes the royalty), fame +2.`,
      ['.royaltyprecedent cite', '.royaltyappeal']);
  }
  if (sub === 'school' || sub === 'found' || sub === 'join') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    if (!strain)
      return R('Usage: .lineageschool school <' + Object.keys(POISON_STRAINS).join('|') + '> — found your strain school (master/lineage) or take a seat in the standing one');
    const variant = POISON_STRAINS[strain];
    w.lineageSchools ??= {};
    const school = w.lineageSchools[strain];
    n.vaccine.school ??= {};
    if (n.vaccine.school[strain])
      return R(`💉🧬👑🎓🏫 You already hold a ${variant[1]} school seat (${n.vaccine.school[strain].founderName}'s school; resistance ${Math.round(poisonResistanceFor(n, strain) * 100)}% total — .poisoncraft strike composes it).`);
    if (!school) {
      if (!n.vaccine.masters?.[strain] && !n.vaccine.lineage?.[strain])
        return R(`💉🧬👑🎓🏫 Founding a ${variant[1]} school needs mastery or lineage. Master the course (.royaltysuit master ${strain}) or be taught (.royaltyappeal teach) first.`);
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Found a school');
      w.lineageSchools[strain] = { founder: ctx.from,
        founderName: ctx.u.name, students: { [ctx.from]: ctx.u.name },
        at: Date.now() };
      n.vaccine.school[strain] = { founder: ctx.from,
        founderName: ctx.u.name, at: Date.now() };
      n.lineageSchools++; n.fame += 5;
      w.chronicle2.unshift(`💉🧬👑🎓🏫 ${ctx.u.name} founded the ${variant[1]} lineage school`);
      return R(`💉🧬👑🎓🏫✨ *LINEAGE SCHOOL FOUNDED — ${ctx.u.name} opens the ${variant[1]} school!* Your seat deepens resistance against ${variant[1]}-coated weapons to ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (+1% school — .poisoncraft strike composes it); students take seats: .lineageschool school ${strain}, fame +5. A lineage becomes an institution.`,
        ['.lineageschool school ' + strain, '.royaltyprecedent lineage']);
    }
    if (!n.vaccine.level)
      return R(`💉🧬👑🎓🏫 A school seat roots in a vaccine course. Vaccinate first: .patentsuit vaccine`);
    if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Take a school seat');
    school.students[ctx.from] = ctx.u.name;
    n.vaccine.school[strain] = { founder: school.founder,
      founderName: school.founderName, at: Date.now() };
    n.lineageSchools++; n.fame += 3;
    return R(`💉🧬👑🎓🏫✨ *SCHOOL SEAT TAKEN — ${ctx.u.name} joins ${school.founderName}'s ${variant[1]} lineage school* (${Object.keys(school.students).length} seats). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (+1% school — .poisoncraft strike composes it), fame +3.`,
      ['.poisoncraft', '.royaltyprecedent lineage']);
  }
  const schools = Object.entries(w.lineageSchools || {});
  return R(`☠️📜⚖️↩️💎💉🧬🏫 *ROYALTY ROYALTIES / LINEAGE SCHOOLS* — precedents on record ${w.royaltyAppealPrecedents.length} · royalties collected ${n.royaltyRoyalties} stones · school seats ${n.lineageSchools}\n` +
    (schools.length
      ? schools.map(([id, sc]) => `🏫 ${POISON_STRAINS[id][1]} school by ${sc.founderName} (${Object.keys(sc.students).length} seats) — join: .lineageschool school ${id}`).join('\n') + '\n'
      : 'No lineage school stands yet — a master founds one.\n') +
    `Claim royalty royalties: .lineageschool royalty · found/join a school: .lineageschool school <strain>`,
    ['.lineageschool royalty', '.lineageschool school venom']);
}, ['royaltylawroyalty', 'schoolhouse']);

// ── Reunion dividends + lending-fee auctions ─────────────────────────────
cmd('reuniondividend', 'Pet syndicate reunion dividends + seat lending-fee auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'dividend' || sub === 'pay') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from] && x.reunited
          && !x.reunionDividendPaid);
    if (!lot)
      return R('Usage: .reuniondividend dividend <syndicateLot#> — pay a reunited syndicate\'s reunion dividend. Reunions: .splitreunion reunite <lot>');
    if (!lot.members[ctx.from])
      return R(`🐾🤝↩️💎 You hold no seat in syndicate #${lot.id}. Buy in: .gen10syndicate join ${lot.id}`);
    if (!lot.reunited || lot.reunionDividendPaid)
      return R(`🐾🤝↩️💎 Syndicate #${lot.id} carries no unpaid reunion dividend. A split-off reunion writes one: .splitreunion reunite <splitLot>`);
    const members = Object.keys(lot.members);
    const total = reunionDividend(lot.dividendPool || 0);
    const share = Math.floor(total / Math.max(1, members.length));
    if (share < 1)
      return R(`🐾🤝↩️💎 The dividend pool (${lot.dividendPool || 0}) is too thin for a reunion dividend. Hires fill it: .gen10syndicate hire ${lot.id}`);
    lot.dividendPool -= share * members.length;
    lot.reunionDividendPaid = true;
    for (const id of members) {
      const member = ctx.peace.db.users[id];
      if (!member) continue;
      // Wave 17 reunion-dividend reinvestment (.reunionreinvest):
      // a marked seat folds its share into reinvested weight.
      if (lot.reunionReinvestBy?.[id]) {
        lot.reinvested ??= {};
        lot.reinvested[id] = (lot.reinvested[id] || 0) + share;
      } else ensureJ(member).stones += share;
    }
    n.reunionDividends += share; n.fame += 3;
    w.chronicle2.unshift(`🐾🤝↩️💎 Syndicate #${lot.id} paid its reunion dividend`);
    return R(`🐾🤝↩️💎✨ *REUNION DIVIDEND — syndicate #${lot.id} (${lot.stud.name}) pays ${share} stones to each of ${members.length} reunited shareholders* (10% of the pool; remainder ${lot.dividendPool} stays pooled — hire splits compose the reunited seats), fame +3. Coming home pays.`,
      ['.gen10syndicate hire ' + lot.id, '.splitreunion']);
  }
  if (sub === 'auction' || sub === 'feeauction') {
    const action = (ctx.args[1] || '').toLowerCase();
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[2]));
    if (!lot || !['open', 'bid', 'close'].includes(action))
      return R('Usage: .reuniondividend auction open|bid|close <syndicateLot#> [stones] — auction a seat loan; the winning bid pays the lender as the lending fee');
    lot.seatLoanAuction ??= null;
    if (action === 'open') {
      if (!lot.members[ctx.from])
        return R(`🐾🤝🪑🔨 You hold no seat in syndicate #${lot.id} to auction. Buy in: .gen10syndicate join ${lot.id}`);
      lot.seatLoans ??= {};
      if (lot.seatLoans[ctx.from])
        return R(`🐾🤝🪑🔨 Your seat in syndicate #${lot.id} already stands lent to ${lot.seatLoans[ctx.from].borrowerName}.`);
      if (lot.seatLoanAuction)
        return R(`🐾🤝🪑🔨 A seat-loan auction already stands on syndicate #${lot.id} (${lot.seatLoanAuction.lenderName}'s seat). Bid: .reuniondividend auction bid ${lot.id} <stones>`);
      lot.seatLoanAuction = { lender: ctx.from, lenderName: ctx.u.name,
        bids: {}, at: Date.now() };
      n.lendingFeeAuctions++; n.fame += 2;
      return R(`🐾🤝🪑🔨✨ *LENDING-FEE AUCTION OPEN — ${ctx.u.name}'s syndicate #${lot.id} seat (${lot.stud.name}, weight ×${syndicateWeightFor(lot, ctx.from)}) stands for loan auction.* Non-members bid escrowed stones: .reuniondividend auction bid ${lot.id} <stones> · lender closes: .reuniondividend auction close ${lot.id}. The winning bid pays the lender as the lending fee; the winner borrows the seat fee-marked for the next hire.`,
        ['.reuniondividend auction bid ' + lot.id + ' 100', '.splitreunion']);
    }
    const auction = lot.seatLoanAuction;
    if (!auction)
      return R(`🐾🤝🪑🔨 No seat-loan auction stands on syndicate #${lot.id}. A seat holder opens one: .reuniondividend auction open ${lot.id}`);
    if (action === 'bid') {
      const amount = parseInt(ctx.args[3]);
      if (!amount || amount < 10)
        return R(`Usage: .reuniondividend auction bid ${lot.id} <stones 10+>`);
      if (lot.members[ctx.from])
        return R(`🐾🤝🪑🔨 Seat holders do not bid for a loan of their own syndicate #${lot.id}.`);
      const credit = auction.bids[ctx.from]?.amount || 0;
      if (j.stones < amount - credit)
        return escrowGate(j, amount - credit, `The bid (escrows ${amount}${credit ? `, your ${credit} standing bid credited` : ''})`, '.reuniondividend');
      j.stones -= amount - credit;
      auction.bids[ctx.from] = { amount, name: ctx.u.name };
      return R(`🐾🤝🪑🔨 *LENDING-FEE BID — ${ctx.u.name} bids ${amount} stones* for ${auction.lenderName}'s syndicate #${lot.id} seat loan (${Object.keys(auction.bids).length} bidder${Object.keys(auction.bids).length === 1 ? '' : 's'}). Lender closes: .reuniondividend auction close ${lot.id}`,
        ['.reuniondividend auction close ' + lot.id]);
    }
    // close
    if (auction.lender !== ctx.from)
      return R(`🐾🤝🪑🔨 Only the lender (${auction.lenderName}) closes the seat-loan auction on syndicate #${lot.id}.`);
    const bids = Object.entries(auction.bids)
      .sort((a, b) => b[1].amount - a[1].amount);
    if (!bids.length) {
      lot.seatLoanAuction = null;
      return R(`🐾🤝🪑🔨 The seat-loan auction on syndicate #${lot.id} closes unbid — the seat stays home. Lend it direct: .splitreunion lendfee ${lot.id} @borrower`);
    }
    const [winnerId, winning] = bids[0];
    for (const [id, bid] of bids.slice(1)) {
      const loser = ctx.peace.db.users[id];
      if (loser) ensureJ(loser).stones += bid.amount;
    }
    lot.seatLoanAuction = null;
    // Wave 17 fee-auction royalties (.reunionreinvest): the winner
    // pays 5% atop the bid into a seat-holder royalty pool.
    const royalty = feeAuctionRoyalty(winning.amount);
    const winnerUser = ctx.peace.db.users[winnerId];
    const royaltyPaid = winnerUser
      ? Math.min(ensureJ(winnerUser).stones, royalty) : 0;
    if (winnerUser) ensureJ(winnerUser).stones -= royaltyPaid;
    lot.feeRoyaltyPool = (lot.feeRoyaltyPool || 0) + royaltyPaid;
    lot.seatLoans ??= {};
    lot.seatLoans[ctx.from] = { borrower: winnerId,
      borrowerName: winning.name, fee: true, auction: true,
      at: Date.now() };
    j.stones += winning.amount;
    n.seatLendingFees += winning.amount; n.seatLoans++; n.fame += 3;
    w.chronicle2.unshift(`🐾🤝🪑🔨 ${winning.name} won a seat-loan auction on syndicate #${lot.id}`);
    return R(`🐾🤝🪑🔨✨ *LENDING-FEE AUCTION CLOSED — ${winning.name} wins ${ctx.u.name}'s syndicate #${lot.id} seat loan at ${winning.amount} stones*, paid to the lender as the lending fee (losers refunded whole). The next hire's split pays ${winning.name} minus the 10% fee skimmed back to ${ctx.u.name} (both hire paths compose the fee-marked loan), fame +3. Buyers: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate hire ' + lot.id, '.splitreunion']);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝↩️💎🪑🔨 *REUNION DIVIDENDS / FEE AUCTIONS* — reunion dividends taken ${n.reunionDividends} stones · fee auctions opened ${n.lendingFeeAuctions} · lending fees earned ${n.seatLendingFees}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · pool ${l.dividendPool || 0}${l.reunited && !l.reunionDividendPaid ? ` · 🤝 reunion dividend ${reunionDividend(l.dividendPool || 0)} unpaid — pay: .reuniondividend dividend ${l.id}` : ''}${l.seatLoanAuction ? ` · 🔨 seat-loan auction by ${l.seatLoanAuction.lenderName}` : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Pay a reunion dividend: .reuniondividend dividend <lot> · auction a seat loan: .reuniondividend auction open|bid|close <lot> [stones]`,
    ['.reuniondividend dividend', '.splitreunion']);
}, ['reunionpay', 'feeauction']);

// ── Resonance tiers + yield compounding ──────────────────────────────────
cmd('resonancetier', 'Hunter guild hall resonance tiers + reinvestment yield compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'tier' || sub === 'deepen' || sub === 'resonate') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼🔔⬆️ Resonance tiers are guild work. Join: .hunterguild join');
    if (!hall.capstoneResonance)
      return R('🎯🏛️👑🎼🔔⬆️ Tier 2 stands on resonance. Wake it first: .synergyresonance resonate');
    if ((hall.capstoneResonanceTier || 1) >= 2)
      return R(`🎯🏛️👑🎼🔔⬆️ The hall already resonates at tier 2 (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus — .vendettaboard claim composes it).`);
    hall.capstoneResonanceTier = 2;
    n.resonanceTiers++; n.hunterPts += 8; w.hunterGuild.pts += 8;
    w.chronicle2.unshift('🎯🏛️👑🎼🔔⬆️ Guild hall resonance deepened to tier 2');
    return R(`🎯🏛️👑🎼🔔⬆️✨ *RESONANCE TIER 2 — the Lv${hall.level} guild hall's chord deepens!* Claimed hunts now bank +20% bond bonus (was +15% resonating — .vendettaboard claim composes the tier). Hunter standing +8.`,
      ['.hallcapstone', '.synergyresonance']);
  }
  if (sub === 'compound' || sub === 'yield') {
    const stake = pool.contributors?.[ctx.from] || 0;
    const prior = pool.reinvestedBy?.[ctx.from] || 0;
    if (!stake)
      return R('🎯🛡️💎📈📈 Only pool contributors compound yields. Fund the pool: .hallpool pool contribute <stones>');
    if (prior < 1)
      return R('🎯🛡️💎📈📈 Yield compounding stands on a prior reinvestment. Reinvest a dividend first: .synergytier reinvest');
    pool.yieldCompoundBy ??= {};
    if (pool.yieldCompoundBy[ctx.from])
      return R(`🎯🛡️💎📈📈 Your yield already compounds (${prior} reinvestment${prior === 1 ? '' : 's'} — the next dividend yields +${Math.round((Math.pow(1.1, prior) - 1) * 100)}% — .synergytier reinvest / .capstonesynergy dividend compose it).`);
    pool.yieldCompoundBy[ctx.from] = 1;
    n.yieldCompounds++; n.hunterPts += 4; w.hunterGuild.pts += 4;
    return R(`🎯🛡️💎📈📈✨ *YIELD COMPOUNDING — ${ctx.u.name}'s reinvestment yield now compounds* across ${prior} prior reinvestment${prior === 1 ? '' : 's'}: the next dividend yields +${Math.round((Math.pow(1.1, prior) - 1) * 100)}% instead of a flat +10%, drawn or folded (.capstonesynergy dividend / .synergytier reinvest compose it). Standing +4.`,
      ['.synergytier reinvest', '.capstonesynergy dividend']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🔔⬆️🛡️💎📈📈 *RESONANCE TIERS / YIELD COMPOUNDING* — hall Lv${hall.level}/5 · capstones ${capstoneCount(hall)}/${Object.keys(HALL_UPGRADES).length} · synergy ${hall.capstoneSynergy ? `tier ${hall.capstoneSynergyTier || 1}${hall.capstoneResonance ? ` 🔔 RESONATING tier ${hall.capstoneResonanceTier || 1}` : ''} (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus)` : 'silent (.capstonesynergy synergy)'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0} · reinvestments ${pool.reinvestedBy?.[ctx.from] || 0}${pool.yieldCompoundBy?.[ctx.from] ? ' 📈 yield compounding' : ''} · yields earned ${n.reinvestmentYields}\n` +
    `Deepen resonance to tier 2 (+20%): .resonancetier tier · compound your yield: .resonancetier compound`,
    ['.resonancetier tier', '.resonancetier compound', '.synergyresonance']);
}, ['deepenresonance', 'yieldcompound']);

// ── Sunset-appeal precedents + panel-royalty compounding ─────────────────
cmd('sunsetprecedent', 'Heir-war sunset-appeal precedents + panel-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.sunsetAppealPrecedents.length)
      return R('👑🌑🕊️🔄📜🌇↩️📜 No sunset-appeal precedent stands to cite. An upheld sunset appeal writes one: .sunsetappeal appeal');
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty?.lastRenewalSunset || treaty.renewalRatified)
      return R('👑🌑🕊️🔄📜🌇↩️📜 Precedent citation deepens a sunset appeal. A sunset renewal must stand first: .renewalsunset sunset');
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄📜🌇↩️📜 Sunset precedents are succession-camp business. Join: .heirfaction join true|rival');
    if (treaty.sunsetPrecedentCited)
      return R('👑🌑🕊️🔄📜🌇↩️📜 Sunset precedent already cited on this sunset — both camps appeal to restore it plus a further day: .sunsetappeal appeal');
    // Wave 17 sunset-precedent royalties (.sunsetroyalty).
    if (j.stones < SUNSET_PRECEDENT_ROYALTY)
      return royaltyGate(j, SUNSET_PRECEDENT_ROYALTY, 'Citing sunset precedent (royalty to its camps)', '.sunsetprecedent cite');
    j.stones -= SUNSET_PRECEDENT_ROYALTY;
    const latestSunset = w.sunsetAppealPrecedents.at(-1);
    latestSunset.royaltyPool = (latestSunset.royaltyPool || 0)
      + SUNSET_PRECEDENT_ROYALTY
      // Wave 18 sunset-royalty compounding (.sunsetcompound).
      + (latestSunset.royaltyCompound
          ? royaltyCompoundGrowth(latestSunset.royaltyPool || 0) : 0);
    treaty.sunsetPrecedentCited = true;
    n.sunsetPrecedents++; n.fame += 2;
    return R(`👑🌑🕊️🔄📜🌇↩️📜✨ *SUNSET-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.sunsetAppealPrecedents.length} upheld sunset appeal${w.sunsetAppealPrecedents.length === 1 ? '' : 's'}* (latest ${w.sunsetAppealPrecedents.at(-1).trueName} × ${w.sunsetAppealPrecedents.at(-1).rivalName}). The restoration now returns a further ${SUNSET_PRECEDENT_BONUS_DAYS} day of extension (.sunsetappeal appeal composes the citation), fame +2.`,
      ['.sunsetappeal appeal', '.renewalsunset']);
  }
  if (sub === 'compound' || sub === 'royaltycompound') {
    const mine = w.authPanelPrecedents.find(x =>
      x.candidate === ctx.from || x.candidateName === ctx.u.name);
    if (!mine)
      return R('🕊️🔏⚖️↩️📜💎📈 Panel-royalty compounding marks your own panel law. Win a panel appeal first: .renewalratify auth appeal');
    if (mine.royaltyCompound)
      return R(`🕊️🔏⚖️↩️📜💎📈 Your panel pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.renewalsunset precedent cite composes the growth). Claim: .sunsetappeal royalty`);
    mine.royaltyCompound = true;
    n.panelRoyaltyCompounds++; n.fame += 2;
    return R(`🕊️🔏⚖️↩️📜💎📈✨ *PANEL-ROYALTY COMPOUNDING — ${ctx.u.name}'s panel pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${PANEL_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.renewalsunset precedent cite composes it), fame +2. Claim: .sunsetappeal royalty`,
      ['.renewalsunset precedent cite', '.sunsetappeal royalty']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const royalties = w.authPanelPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🌑🕊️🔄📜🌇↩️📜🔏💎📈 *SUNSET PRECEDENTS / PANEL COMPOUNDING* — precedents on record ${w.sunsetAppealPrecedents.length} · cited by you ${n.sunsetPrecedents} · panel pools compounded ${n.panelRoyaltyCompounds} · panel royalties collected ${n.panelRoyalties} stones\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.renewalRatified ? '📜 renewal RATIFIED' : treaty.lastRenewalSunset ? `🌇 renewal SUNSET${treaty.sunsetPrecedentCited ? ' · precedent cited (+1 day on restore)' : ' — cite precedent: .sunsetprecedent cite'}` : 'renewal unratified'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (royalties.length
      ? royalties.map(x => `📜 Panel law by ${x.candidateName} royalty pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding' : ' — candidate compounds: .sunsetprecedent compound'}`).join('\n') + '\n'
      : '') +
    `Cite sunset precedent (+1 day): .sunsetprecedent cite · compound your panel pool: .sunsetprecedent compound`,
    ['.sunsetprecedent cite', '.sunsetappeal appeal']);
}, ['sunsetlaw', 'panelcompound']);
}
