// Novel wave-17 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycompound, dissentcompound, lockprecedent, forfeitroyalty, reprievedividend, royaltycompound, reunionreinvest, resonancedividend, sunsetroyalty.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave17(cmd, deps) {
  const { CLAIM_PRECEDENT_ROYALTY, DISSENT_PRECEDENT_ROYALTY, FORFEIT_PRECEDENT_ROYALTY, FORGERY_PRECEDENT_ROYALTY, LOCK_PRECEDENT_ROYALTY, POISON_STRAINS, R, REGALIA, REGIONS, RELEASE_PRECEDENT_ROYALTY, ROYALTY_PRECEDENT_ROYALTY, SCHOOL_COURSE_HERBS, SCHOOL_COURSE_MAX, SUNSET_PRECEDENT_ROYALTY, ULTIMATE_CHARGE, capstoneSynergyRate, cashoutReinvestmentCharge, comboChainCashout, counterBidBuybackPrice, dowryReleaseBonus, energyWall, ensureJ, ensureNovel, escrowGate, noteCleansing, panelCompoundClaimBonus, poisonResistanceFor, poolSolvencyDividend, poolSolvencyGrade, poolSolvencyRatio, priceGate, regaliaPower, reinvestmentYield, reprievePoolReturnFor, resonanceDividendFor, reunionDividend, riteGate, royaltyCompoundGrowth, royaltyGate, spendEnergy, treatyFinePts, world, yieldClaimCompoundFor, yieldClaimPrecedentBonus } = deps;
// ── Wave 17: forgery compounding, dissent compounding, lock ──────
// precedents, forfeit royalties, reprieve dividends, royalty
// compounding, reunion reinvestment, resonance dividends, sunset
// royalties. Forgery-royalty compounding + counter-bid auction
// buybacks, dissent-royalty compounding + compound-claim
// precedents, lock-break precedents + cashout reinvestment,
// forfeit-precedent royalties + stipend endowments, reprieve-pool
// dividends + dowry-release precedents, royalty-royalty
// compounding + school courses, reunion-dividend reinvestment +
// fee-auction royalties, resonance dividends + yield-compound
// claims, sunset-precedent royalties + panel-compound claims. All
// composed into wave 1–16 state. VIP dormant, gear combat-only

// ── Forgery-royalty compounding + counter-bid buybacks ───────────────────
cmd('forgerycompound', 'Provenance forgery-royalty compounding + counter-bid auction buybacks', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.forgeryAppealPrecedents.find(x =>
      x.holder === ctx.from || x.holderName === ctx.u.name);
    if (!mine)
      return R('👑🏺📜💎📈 Forgery-royalty compounding marks your own forgery law. Win a forgery appeal first: .forgeryappeal appeal <piece>');
    if (mine.royaltyCompound)
      return R(`👑🏺📜💎📈 Your forgery pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.forgeryprecedent cite composes the growth). Claim: .forgeryroyalty royalty`);
    mine.royaltyCompound = true;
    n.forgeryRoyaltyCompounds++; n.fame += 2;
    return R(`👑🏺📜💎📈✨ *FORGERY-ROYALTY COMPOUNDING — ${ctx.u.name}'s forgery pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${FORGERY_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.forgeryprecedent cite composes it), fame +2. Claim: .forgeryroyalty royalty`,
      ['.forgeryprecedent cite', '.forgeryroyalty royalty']);
  }
  if (sub === 'buyback' || sub === 'buy') {
    const lotId = parseInt(ctx.args[1]);
    w.counterBidAuctionSales ??= [];
    const sale = w.counterBidAuctionSales.find(x =>
      x.seller === ctx.from && (!lotId || x.lot === lotId));
    if (!sale)
      return R('Usage: .forgerycompound buyback [lot#] — the counter-bid auction seller buys the set back at 110%. Auctions: .forgeryroyalty auction <lot>');
    const price = counterBidBuybackPrice(sale.price);
    if (j.stones < price)
      return priceGate(j, price,
        `Counter-bid buyback (110% of ${sale.price}, to ${sale.winnerName})`,
        `.forgerycompound buyback ${sale.lot}`,
        'The whole set returns to you, provenance chains passing back with every piece.');
    const winner = ctx.peace.db.users[sale.winner];
    if (!winner) return R('👑🏺🔨↩️↩️ The auction winner has left Galaxy.');
    const wn = ensureNovel(winner);
    if (!sale.pieces.every(id => wn.regalia.includes(id)))
      return R(`👑🏺🔨↩️↩️ ${sale.winnerName} no longer holds the whole set — the buyback cannot close.`);
    j.stones -= price;
    ensureJ(winner).stones += price;
    wn.regalia = wn.regalia.filter(id => !sale.pieces.includes(id));
    n.regalia ??= [];
    n.relicProvenance ??= {};
    for (const id of sale.pieces) {
      if (!n.regalia.includes(id)) n.regalia.push(id);
      const chain = [...(wn.relicProvenance?.[id] || [sale.winnerName])];
      if (chain.at(-1) !== ctx.u.name) chain.push(ctx.u.name);
      n.relicProvenance[id] = chain;
    }
    w.counterBidAuctionSales = w.counterBidAuctionSales.filter(x => x !== sale);
    n.counterBidBuybacks++; n.fame += 5;
    w.chronicle2.unshift(`👑🏺🔨↩️↩️ ${ctx.u.name} bought back a counter-bid auction set`);
    return R(`👑🏺🔨↩️↩️✨ *COUNTER-BID AUCTION BUYBACK — ${sale.pieces.map(id => REGALIA[id][1]).join(' · ')} return whole to ${ctx.u.name}* at ${price} stones (110% of the ${sale.price}-stone auction price, paid to ${sale.winnerName}). Regalia power ${regaliaPower(n)} — heir duels compose it, provenance chains pass back with every piece, fame +5. Sold is not gone.`,
      ['.relicprovenance', '.forgeryroyalty']);
  }
  const royalties = w.forgeryAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🏺📜💎📈🔨↩️ *FORGERY COMPOUNDING / BUYBACKS* — pools compounded by you ${n.forgeryRoyaltyCompounds} · buybacks ${n.counterBidBuybacks} · royalties collected ${n.forgeryRoyalties} stones\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.holderName}'s ${REGALIA[x.piece][1]} law pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding' : ' — holder compounds: .forgerycompound compound'}`).join('\n') + '\n'
      : '') +
    ((w.counterBidAuctionSales || []).filter(x => x.seller === ctx.from).length
      ? w.counterBidAuctionSales.filter(x => x.seller === ctx.from).map(x => `🔨 Lot #${x.lot} sold to ${x.winnerName} at ${x.price} — buy back at ${counterBidBuybackPrice(x.price)}: .forgerycompound buyback ${x.lot}`).join('\n') + '\n'
      : '') +
    `Compound your forgery pool: .forgerycompound compound · buy back a set (110%): .forgerycompound buyback [lot]`,
    ['.forgerycompound compound', '.forgeryroyalty royalty']);
}, ['forgerygrow', 'auctionbuyback']);

// ── Dissent-royalty compounding + compound-claim precedents ──────────────
cmd('dissentcompound', 'Precedent dissent-royalty compounding + compound-claim precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.dissentAppealPrecedents.find(x =>
      x.dissenter === ctx.from || x.dissenterName === ctx.u.name);
    if (!mine)
      return R('👑⚖️📜💎📈 Dissent-royalty compounding marks your own restored dissent. Win a dissent appeal first: .dissentappeal appeal <lot>');
    if (mine.royaltyCompound)
      return R(`👑⚖️📜💎📈 Your dissent pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.dissentprecedent cite composes the growth). Claim: .dissentroyalty royalty`);
    mine.royaltyCompound = true;
    n.dissentRoyaltyCompounds++; n.fame += 2;
    return R(`👑⚖️📜💎📈✨ *DISSENT-ROYALTY COMPOUNDING — ${ctx.u.name}'s dissent pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${DISSENT_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.dissentprecedent cite composes it), fame +2. Claim: .dissentroyalty royalty`,
      ['.dissentprecedent cite', '.dissentroyalty royalty']);
  }
  if (sub === 'precedent' || sub === 'cite') {
    w.compoundClaimPrecedents ??= [];
    if (!w.compoundClaimPrecedents.length)
      return R('👑⚖️⛓️📈📜 No compound-claim precedent stands to cite. A compound-pool claim writes one: .dissentroyalty compoundclaim [lot]');
    const mine = w.precedents.some(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.appellant === ctx.from || x.appellantName === ctx.u.name));
    if (!mine)
      return R('👑⚖️⛓️📈📜 Precedent citation deepens a standing compound claim. Compound a chain pool first: .dissentprecedent compound [lot]');
    // Wave 18 claim-precedent royalties (.dissentclaim): citing
    // claim law pays its appellant a royalty.
    if (j.stones < CLAIM_PRECEDENT_ROYALTY)
      return royaltyGate(j, CLAIM_PRECEDENT_ROYALTY, 'Citing compound-claim precedent (royalty to its appellant)', '.dissentcompound precedent cite');
    j.stones -= CLAIM_PRECEDENT_ROYALTY;
    const latestClaim = w.compoundClaimPrecedents.at(-1);
    latestClaim.royaltyPool = (latestClaim.royaltyPool || 0)
      + CLAIM_PRECEDENT_ROYALTY
      // Wave 19 dissent-claim compounding (.dissentbid).
      + (latestClaim.royaltyCompound
          ? royaltyCompoundGrowth(latestClaim.royaltyPool || 0) : 0);
    n.compoundClaimPrecedentCited = true;
    n.compoundClaimPrecedents++; n.fame += 2;
    return R(`👑⚖️⛓️📈📜✨ *COMPOUND-CLAIM PRECEDENT CITED — ${ctx.u.name} cites ${w.compoundClaimPrecedents.length} compound claim${w.compoundClaimPrecedents.length === 1 ? '' : 's'}* (latest ${w.compoundClaimPrecedents.at(-1).appellantName}). Your next compound claim bonus rises to 15% (.dissentroyalty compoundclaim composes the citation), fame +2.`,
      ['.dissentroyalty compoundclaim', '.dissentprecedent compound']);
  }
  const royalties = w.dissentAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑⚖️📜💎📈⛓️ *DISSENT COMPOUNDING / CLAIM PRECEDENTS* — pools compounded by you ${n.dissentRoyaltyCompounds} · claim precedents cited ${n.compoundClaimPrecedents} · on record ${(w.compoundClaimPrecedents || []).length}\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.dissenterName}'s dissent law pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding' : ' — dissenter compounds: .dissentcompound compound'}`).join('\n') + '\n'
      : '') +
    `Compound your dissent pool: .dissentcompound compound · cite claim precedent (bonus 15%): .dissentcompound precedent cite`,
    ['.dissentcompound compound', '.dissentroyalty compoundclaim']);
}, ['dissentgrow', 'claimprecedent']);

// ── Lock-break precedents + cashout reinvestment ─────────────────────────
cmd('lockprecedent', 'Raid lock-break precedents + combo-chain cashout reinvestment', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'cite' || sub === 'precedent') {
    w.lockBreakPrecedents ??= [];
    if (!w.lockBreakPrecedents.length)
      return R('🏷️🌕🔒💥📜 No lock-break precedent stands to cite. Breaking a lock writes one: .lockbreak break <id>');
    if (!raid?.draft || raid.draft.sealed)
      return R('🏷️🌕🔒💥📜 Lock-break precedents cite in the curse pick phase — after .raiddraft open, before the leader seals.');
    if (raid.party[ctx.from] === undefined)
      return R('🏷️🌕🔒💥📜 Only party members cite lock-break law. Join: .guildraid join');
    if (!(raid.lockedCurses || []).length)
      return R('🏷️🌕🔒💥📜 No locked curse stands to break under precedent. Locks: .overridelock lock <id>');
    if (raid.lockBreakPrecedentCited)
      return R('🏷️🌕🔒💥📜 Lock-break precedent already cited — one party voice breaks the lock: .lockbreak break <id>');
    // Wave 18 lock-precedent royalties (.lockroyalty): citing
    // lock-break law pays its breaker a royalty.
    if (j.stones < LOCK_PRECEDENT_ROYALTY)
      return royaltyGate(j, LOCK_PRECEDENT_ROYALTY, 'Citing lock-break precedent (royalty to its breaker)', '.lockprecedent cite');
    j.stones -= LOCK_PRECEDENT_ROYALTY;
    const latestLock = w.lockBreakPrecedents.at(-1);
    latestLock.royaltyPool = (latestLock.royaltyPool || 0)
      + LOCK_PRECEDENT_ROYALTY
      // Wave 19 lock-royalty compounding (.lockcompound).
      + (latestLock.royaltyCompound
          ? royaltyCompoundGrowth(latestLock.royaltyPool || 0) : 0);
    raid.lockBreakPrecedentCited = true;
    n.lockBreakPrecedents++; n.fame += 2;
    return R(`🏷️🌕🔒💥📜✨ *LOCK-BREAK PRECEDENT CITED — ${ctx.u.name} cites ${w.lockBreakPrecedents.length} broken lock${w.lockBreakPrecedents.length === 1 ? '' : 's'}* (latest ${w.lockBreakPrecedents.at(-1).breakerName}). One party voice now breaks the lock (.lockbreak break composes the citation), fame +2.`,
      ['.lockbreak break', '.overridelock']);
  }
  if (sub === 'reinvest' || sub === 'fold') {
    if (!raid) return R('🏷️🌟⛓️↩️ No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined)
      return R('🏷️🌟⛓️↩️ Only party members reinvest the chain. Join: .guildraid join');
    const chain = raid.comboChain || 0;
    if (!chain)
      return R('🏷️🌟⛓️↩️ No combo chain stands to reinvest. Prime a combo and unleash an ultimate to build one: .curseoverride combo → .raiddraft ultimate');
    const charge = cashoutReinvestmentCharge(chain);
    raid.comboChain = 0;
    raid.ultCharge = (raid.ultCharge || 0) + charge;
    n.cashoutReinvestments++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌟⛓️↩️ ${ctx.u.name} reinvested a ${chain}-link chain into ultimate charge`);
    return R(`🏷️🌟⛓️↩️✨ *CASHOUT REINVESTMENT — ${ctx.u.name} folds the ${chain}-link chain into +${charge} ultimate charge* (charge ${raid.ultCharge}/${ULTIMATE_CHARGE}${raid.ultCharge >= ULTIMATE_CHARGE ? ' 🌟 READY' : ''}; the chain ends instead of cashing ${comboChainCashout(chain)} stones — .raiddraft ultimate composes the charge), fame +2. Momentum, reinvested.`,
      ['.raiddraft ultimate', '.lockbreak cashout']);
  }
  return R(`🏷️🌕🔒💥📜🌟⛓️↩️ *LOCK PRECEDENTS / CASHOUT REINVESTMENT* — precedents on record ${(w.lockBreakPrecedents || []).length} · cited by you ${n.lockBreakPrecedents} · chains reinvested ${n.cashoutReinvestments}\n` +
    (raid?.draft
      ? `Draft: 🔒 locked ${(raid.lockedCurses || []).join(', ') || 'none'}${raid.lockBreakPrecedentCited ? ' · 📜 precedent cited (1 voice breaks)' : ''} · combo chain ${raid.comboChain || 0} link(s) · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Cite lock-break precedent (1 voice breaks): .lockprecedent cite · reinvest the chain into charge: .lockprecedent reinvest`,
    ['.lockprecedent cite', '.lockbreak cashout']);
}, ['locklaw', 'chainreinvest']);

// ── Forfeit-precedent royalties + stipend endowments ─────────────────────
cmd('forfeitroyalty', 'Regent forfeit-precedent royalties + whistleblower stipend endowments', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.forfeitAppealPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.regent === ctx.from || x.regentName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`🏛️👑⚖️📜💎 No forfeit-precedent royalties wait in your name. Citations of your forfeit law pay ${FORFEIT_PRECEDENT_ROYALTY} stones each into its pool: .forfeitprecedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.forfeitRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`🏛️👑⚖️📜💎 ${ctx.u.name} claimed forfeit-precedent royalties`);
    return R(`🏛️👑⚖️📜💎✨ *FORFEIT-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited forfeit precedent${mine.length === 1 ? '' : 's'} (${FORFEIT_PRECEDENT_ROYALTY} a citation — .forfeitprecedent cite composes the royalty), fame +2.`,
      ['.forfeitprecedent cite', '.forfeitappeal']);
  }
  if (sub === 'endow' || sub === 'endowment') {
    const amount = parseInt(ctx.args[1]);
    if (!amount || amount < 50)
      return R('Usage: .forfeitroyalty endow <stones 50+> — endow the town whistleblower stipend fund; endowed stipends pay +10%');
    if (!town.whistleblower)
      return R('🏛️👑🔔💎🏦 No whistleblower stands in this town to endow. Whistles: .removalbond whistle');
    if (j.stones < amount)
      return escrowGate(j, amount, `The endowment`, '.forfeitroyalty');
    j.stones -= amount;
    town.stipendEndowment = (town.stipendEndowment || 0) + amount;
    town.endowmentBy ??= {};
    town.endowmentBy[ctx.from] = (town.endowmentBy[ctx.from] || 0) + amount;
    n.stipendEndowments++; n.citizen.pts += 2; n.citizen.lifetime += 2; n.fame += 2;
    treasury.ledger.unshift(`🔔🏦 Stipend endowment ${amount} from ${ctx.u.name}`);
    return R(`🏛️👑🔔💎🏦✨ *STIPEND ENDOWMENT — ${ctx.u.name} endows ${amount} stones to ${REGIONS[region].name}'s whistleblower fund* (endowment ${town.stipendEndowment}). While it covers the daily stipend, stipends pay +10% and draw the endowment first (.forfeitappeal stipend composes it), citizen pts +2, fame +2. Truth-telling, endowed.`,
      ['.forfeitappeal stipend', '.forfeitprecedent']);
  }
  const royalties = w.forfeitAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`🏛️👑⚖️📜💎🔔🏦 *FORFEIT ROYALTIES / STIPEND ENDOWMENTS — ${REGIONS[region].name}* · precedents ${w.forfeitAppealPrecedents.length} · royalties collected ${n.forfeitRoyalties} stones · stipend endowment ${town.stipendEndowment || 0} · endowments by you ${n.stipendEndowments}\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.regentName}'s forfeit law pool ${x.royaltyPool} — regent claims: .forfeitroyalty royalty`).join('\n') + '\n'
      : '') +
    `Claim forfeit royalties: .forfeitroyalty royalty · endow the stipend fund (50+, +10% stipends): .forfeitroyalty endow <stones>`,
    ['.forfeitroyalty royalty', '.forfeitappeal stipend']);
}, ['forfeitlawroyalty', 'stipendendow']);

// ── Reprieve-pool dividends + dowry-release precedents ───────────────────
cmd('reprievedividend', 'Stable league reprieve-pool dividends + dowry-release precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'dividend' || sub === 'mark') {
    const riderId = ctx.mentions[0];
    w.reprieveBondPools ??= {};
    const bondPool = riderId ? w.reprieveBondPools[riderId]
      : Object.values(w.reprieveBondPools)
          .find(bp => bp.contributors[ctx.from]);
    if (!bondPool)
      return R('Usage: .reprievedividend dividend [@rider] — a backer marks their reprieve pool dividend-bearing (+15% on a win). Pool first: .reprievepool pool @rider <stones>');
    if (!bondPool.contributors[ctx.from])
      return R(`🐎⬆️🕊️💎🤝📈 Only backers mark the pool behind ${bondPool.riderName} dividend-bearing. Pool behind them: .reprievepool pool @rider <stones>`);
    if (bondPool.dividend)
      return R(`🐎⬆️🕊️💎🤝📈 The pool behind ${bondPool.riderName} (${bondPool.total} stones) already bears dividends — a win returns +15% (.reprieve race composes it).`);
    bondPool.dividend = true;
    n.reprievePoolDividends++; n.fame += 2;
    return R(`🐎⬆️🕊️💎🤝📈✨ *REPRIEVE-POOL DIVIDENDS — the ${bondPool.total}-stone pool behind ${bondPool.riderName} now bears dividends*: a reprieve win returns every backer +15% instead of +10% (your ${bondPool.contributors[ctx.from]} → ${reprievePoolReturnFor(bondPool.contributors[ctx.from], true)} — .reprieve race composes the dividend), fame +2.`,
      ['.reprieve join', '.reprievepool']);
  }
  if (sub === 'precedent' || sub === 'cite') {
    w.dowryReleasePrecedents ??= [];
    if (!w.dowryReleasePrecedents.length)
      return R('🧎💍💰📜 No dowry-release precedent stands to cite. A dowry release writes one: .leagueplayoff dowry release');
    const esc = Object.values(w.dowryEscrows)
      .find(e => e.to === ctx.from || e.from === ctx.from);
    if (!esc)
      return R('🧎💍💰📜 Precedent citation deepens a standing dowry escrow. Escrow one: .leagueplayoff dowry escrow <stones>');
    if (esc.releasePrecedentCited)
      return R(`🧎💍💰📜 Release precedent already cited on the ${esc.amount}-stone escrow — release pays +5% (${dowryReleaseBonus(esc.amount)} stones): .leagueplayoff dowry release`);
    // Wave 18 release-precedent royalties (.reprievecompound):
    // citing release law pays its houses a royalty.
    if (j.stones < RELEASE_PRECEDENT_ROYALTY)
      return royaltyGate(j, RELEASE_PRECEDENT_ROYALTY, 'Citing dowry-release precedent (royalty to its houses)', '.reprievedividend precedent cite');
    j.stones -= RELEASE_PRECEDENT_ROYALTY;
    const latestRelease = w.dowryReleasePrecedents.at(-1);
    latestRelease.royaltyPool = (latestRelease.royaltyPool || 0)
      + RELEASE_PRECEDENT_ROYALTY
      // Wave 19 release-royalty compounding (.reprieveclaim).
      + (latestRelease.royaltyCompound
          ? royaltyCompoundGrowth(latestRelease.royaltyPool || 0) : 0);
    esc.releasePrecedentCited = true;
    n.dowryReleasePrecedents++; n.fame += 2;
    return R(`🧎💍💰📜✨ *DOWRY-RELEASE PRECEDENT CITED — ${ctx.u.name} cites ${w.dowryReleasePrecedents.length} dowry release${w.dowryReleasePrecedents.length === 1 ? '' : 's'}* (latest ${w.dowryReleasePrecedents.at(-1).toName}). Release of the ${esc.amount}-stone escrow now pays a further +5% (${dowryReleaseBonus(esc.amount)} stones — .leagueplayoff dowry release composes the citation), fame +2.`,
      ['.leagueplayoff dowry release', '.reprievepool']);
  }
  return R(`🐎⬆️🕊️💎🤝📈🧎💍📜 *REPRIEVE DIVIDENDS / RELEASE PRECEDENTS* — pools marked by you ${n.reprievePoolDividends} · release precedents on record ${(w.dowryReleasePrecedents || []).length} · cited by you ${n.dowryReleasePrecedents}\n` +
    `Mark your pool dividend-bearing (+15% win): .reprievedividend dividend [@rider] · cite release precedent (+5% release): .reprievedividend precedent cite`,
    ['.reprievedividend dividend', '.reprievepool']);
}, ['pooldividend', 'releaseprecedent']);

// ── Royalty-royalty compounding + school courses ─────────────────────────
cmd('royaltycompound', 'Patent royalty-royalty compounding + lineage school courses', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'compound' || sub === 'grow') {
    const mine = w.royaltyAppealPrecedents.find(x =>
      x.holder === ctx.from || x.holderName === ctx.u.name);
    if (!mine)
      return R('☠️📜⚖️💎📈 Royalty-royalty compounding marks your own royalty law. Win a royalty appeal first: .royaltyappeal appeal <patent>');
    if (mine.royaltyCompound)
      return R(`☠️📜⚖️💎📈 Your royalty pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.royaltyprecedent cite composes the growth). Claim: .lineageschool royalty`);
    mine.royaltyCompound = true;
    n.royaltyRoyaltyCompounds++; n.fame += 2;
    return R(`☠️📜⚖️💎📈✨ *ROYALTY-ROYALTY COMPOUNDING — ${ctx.u.name}'s royalty pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${ROYALTY_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.royaltyprecedent cite composes it), fame +2. Claim: .lineageschool royalty`,
      ['.royaltyprecedent cite', '.lineageschool royalty']);
  }
  if (sub === 'course' || sub === 'study') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    if (!strain)
      return R('Usage: .royaltycompound course <' + Object.keys(POISON_STRAINS).join('|') + '> — a school seat studies a course level (+1% resistance a level, max 3)');
    const variant = POISON_STRAINS[strain];
    if (!n.vaccine.school?.[strain])
      return R(`💉🧬🏫📚 School courses stand on a school seat. Take one: .lineageschool school ${strain}`);
    n.vaccine.schoolCourse ??= {};
    const level = n.vaccine.schoolCourse[strain] || 0;
    if (level >= SCHOOL_COURSE_MAX)
      return R(`💉🧬🏫📚 Your ${variant[1]} school course stands complete (${SCHOOL_COURSE_MAX}/${SCHOOL_COURSE_MAX}; resistance ${Math.round(poisonResistanceFor(n, strain) * 100)}% total — .poisoncraft strike composes it).`);
    if (j.mats.herbs < SCHOOL_COURSE_HERBS)
      return riteGate(j, `A ${variant[1]} school course`, `.royaltycompound course ${strain}`, [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: SCHOOL_COURSE_HERBS }], n);
    if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Study');
    j.mats.herbs -= SCHOOL_COURSE_HERBS;
    n.vaccine.schoolCourse[strain] = level + 1;
    n.impurity = Math.min(150, n.impurity + 2);
    n.schoolCourses++; n.fame += 2;
    const cleansed = noteCleansing(n);
    return R(`💉🧬🏫📚✨ *SCHOOL COURSE — ${ctx.u.name} completes ${variant[1]} course level ${level + 1}/${SCHOOL_COURSE_MAX}* at ${n.vaccine.school[strain].founderName}'s school (herbs -${SCHOOL_COURSE_HERBS}, impurity +2). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (+1% a course level — .poisoncraft strike composes it), fame +2.${cleansed}`,
      ['.lineageschool school ' + strain, '.poisoncraft']);
  }
  const royalties = w.royaltyAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`☠️📜⚖️💎📈💉🏫📚 *ROYALTY COMPOUNDING / SCHOOL COURSES* — pools compounded by you ${n.royaltyRoyaltyCompounds} · courses studied ${n.schoolCourses} · royalties collected ${n.royaltyRoyalties} stones\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.holderName}'s royalty law pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding' : ' — holder compounds: .royaltycompound compound'}`).join('\n') + '\n'
      : '') +
    `Compound your royalty pool: .royaltycompound compound · study a school course: .royaltycompound course <strain>`,
    ['.royaltycompound compound', '.lineageschool royalty']);
}, ['royaltygrow', 'schoolcourse']);

// ── Reunion-dividend reinvestment + fee-auction royalties ────────────────
cmd('reunionreinvest', 'Pet syndicate reunion-dividend reinvestment + fee-auction royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'reinvest' || sub === 'fold') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from] && x.reunited
          && !x.reunionDividendPaid);
    if (!lot)
      return R('Usage: .reunionreinvest reinvest <syndicateLot#> — fold your reunion dividend share into reinvested weight. Reunions: .splitreunion reunite <lot>');
    if (!lot.members[ctx.from])
      return R(`🐾🤝↩️💎↩️ You hold no seat in syndicate #${lot.id}. Buy in: .gen10syndicate join ${lot.id}`);
    if (!lot.reunited || lot.reunionDividendPaid)
      return R(`🐾🤝↩️💎↩️ Syndicate #${lot.id} carries no unpaid reunion dividend to reinvest. A split-off reunion writes one: .splitreunion reunite <splitLot>`);
    lot.reunionReinvestBy ??= {};
    if (lot.reunionReinvestBy[ctx.from])
      return R(`🐾🤝↩️💎↩️ Your reunion share in syndicate #${lot.id} already stands marked to reinvest — the dividend folds it into weight (.reuniondividend dividend ${lot.id} composes it).`);
    lot.reunionReinvestBy[ctx.from] = true;
    n.reunionReinvestments++; n.fame += 2;
    const share = Math.floor(reunionDividend(lot.dividendPool || 0)
      / Math.max(1, Object.keys(lot.members).length));
    return R(`🐾🤝↩️💎↩️✨ *REUNION-DIVIDEND REINVESTMENT — ${ctx.u.name}'s syndicate #${lot.id} reunion share (${share} stones) stands marked to fold into reinvested weight* instead of paying out (.reuniondividend dividend ${lot.id} composes the fold; hire splits read the weight), fame +2. Coming home, compounding.`,
      ['.reuniondividend dividend ' + lot.id, '.splitreunion']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from]
          && (x.feeRoyaltyPool || 0) > 0);
    if (!lot || !(lot.feeRoyaltyPool > 0))
      return R('Usage: .reunionreinvest royalty [syndicateLot#] — seat holders claim the fee-auction royalty pool (5% atop winning bids). Auctions: .reuniondividend auction open <lot>');
    if (!lot.members[ctx.from])
      return R(`🐾🤝🪑🔨💎 You hold no seat in syndicate #${lot.id} to claim its royalties. Buy in: .gen10syndicate join ${lot.id}`);
    const members = Object.keys(lot.members);
    const share = Math.floor(lot.feeRoyaltyPool / Math.max(1, members.length));
    if (share < 1)
      return R(`🐾🤝🪑🔨💎 The fee-royalty pool (${lot.feeRoyaltyPool}) is too thin to split. Fee auctions fill it: .reuniondividend auction open ${lot.id}`);
    lot.feeRoyaltyPool -= share * members.length;
    for (const id of members) {
      const member = ctx.peace.db.users[id];
      if (member) ensureJ(member).stones += share;
    }
    n.feeAuctionRoyalties += share; n.fame += 2;
    w.chronicle2.unshift(`🐾🤝🪑🔨💎 Syndicate #${lot.id} paid fee-auction royalties`);
    return R(`🐾🤝🪑🔨💎✨ *FEE-AUCTION ROYALTIES — syndicate #${lot.id} (${lot.stud.name}) pays ${share} stones to each of ${members.length} seat holders* (5% atop winning fee-auction bids; remainder ${lot.feeRoyaltyPool} stays pooled — .reuniondividend auction close composes the royalty), fame +2.`,
      ['.reuniondividend auction open ' + lot.id, '.gen10syndicate hire ' + lot.id]);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝↩️💎↩️🪑🔨💎 *REUNION REINVESTMENT / FEE ROYALTIES* — shares marked by you ${n.reunionReinvestments} · royalties taken ${n.feeAuctionRoyalties} stones\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · pool ${l.dividendPool || 0} · fee-royalty pool ${l.feeRoyaltyPool || 0}${l.reunited && !l.reunionDividendPaid ? ` · 🤝 reunion dividend unpaid — reinvest: .reunionreinvest reinvest ${l.id}` : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Reinvest your reunion share: .reunionreinvest reinvest <lot> · claim fee royalties: .reunionreinvest royalty [lot]`,
    ['.reunionreinvest reinvest', '.reuniondividend']);
}, ['reunionfold', 'feeroyalty']);

// ── Resonance dividends + yield-compound claims ──────────────────────────
cmd('resonancedividend', 'Hunter guild hall resonance dividends + yield-compound claims', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'dividend' || sub === 'draw') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼🔔💎 Resonance dividends are guild work. Join: .hunterguild join');
    if ((hall.capstoneResonanceTier || 1) < 2 || !hall.capstoneResonance)
      return R('🎯🏛️👑🎼🔔💎 Resonance dividends stand on tier-2 resonance. Deepen it: .synergyresonance resonate → .resonancetier tier');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake)
      return R('🎯🏛️👑🎼🔔💎 Only pool contributors draw resonance dividends. Fund the pool: .hallpool pool contribute <stones>');
    const today = new Date().toDateString();
    if (n.resonanceDividendAt === today)
      return R('🎯🏛️👑🎼🔔💎 Today\'s resonance dividend already paid. The chord pays again tomorrow.');
    // Wave 18 resonance-dividend compounding
    // (.resonancecompound): a marked dividend pays +10% and
    // folds into the contributor's stake.
    const compounding = !!pool.resonanceCompoundBy?.[ctx.from];
    const dividend = resonanceDividendFor(stake, compounding);
    if (dividend < 1 || pool.balance < dividend)
      return R(`🎯🏛️👑🎼🔔💎 The pool (${pool.balance} stones) cannot cover a ${dividend}-stone resonance dividend on your ${stake} stake. Contributions refill it: .hallpool pool contribute <stones>`);
    pool.balance -= dividend;
    j.stones += dividend;
    if (compounding) pool.contributors[ctx.from] = stake + dividend;
    n.resonanceDividendAt = today;
    n.resonanceDividends += dividend; n.hunterPts += 2; w.hunterGuild.pts += 2;
    w.chronicle2.unshift(`🎯🏛️👑🎼🔔💎 ${ctx.u.name} drew a resonance dividend`);
    return R(`🎯🏛️👑🎼🔔💎✨ *RESONANCE DIVIDEND — the tier-2 resonating hall pays ${ctx.u.name} ${dividend} stones* (5% of the ${stake}-stone stake${compounding ? ` +10% compounding, folded into stake ${pool.contributors[ctx.from]}` : ''}; pool ${pool.balance} — .hallpool composes it; claim bonds still bank +${Math.round(capstoneSynergyRate(hall) * 100)}%). Standing +2. The chord pays its contributors.`,
      ['.hallpool', '.resonancetier']);
  }
  if (sub === 'claim' || sub === 'yieldclaim') {
    if (!n.hunterGuild) return R('🎯🛡️💎📈💎 Yield-compound claims are guild work. Join: .hunterguild join');
    const stake = pool.contributors?.[ctx.from] || 0;
    const prior = pool.reinvestedBy?.[ctx.from] || 0;
    if (!stake || !pool.yieldCompoundBy?.[ctx.from])
      return R('🎯🛡️💎📈💎 Yield-compound claims stand on a compound-marked yield. Compound it: .resonancetier compound');
    const filed = pool.solvencyReport;
    if (!filed || filed.grade !== 'sound')
      return R(`🎯🛡️💎📈💎 Claims pay from a SOUND filed solvency report (filed: ${filed ? `${filed.grade} ${filed.ratio}` : 'none'}). Fund and file: .hallcapstone solvency file`);
    pool.dividendClaims ??= {};
    if (pool.dividendClaims[ctx.from] === filed.at)
      return R('🎯🛡️💎📈💎 Your dividend on this solvency report already settled. A fresh sound report opens the next: .hallcapstone solvency file');
    const totalStake = Object.values(pool.contributors).reduce((a, b) => a + b, 0);
    const baseDividend = poolSolvencyDividend(pool, w.bounties, stake, totalStake);
    const yieldBonus = reinvestmentYield(baseDividend, prior, true);
    if (yieldBonus < 1)
      return R(`🎯🛡️💎📈💎 The compounded yield pays nothing yet (base dividend ${baseDividend}, ${prior} reinvestment${prior === 1 ? '' : 's'}).`);
    pool.dividendClaims[ctx.from] = filed.at;
    // Wave 18 yield-claim precedents (.resonancecompound): a
    // cited precedent adds 10%; the claim writes fresh law.
    const precedentBonus = n.yieldClaimPrecedentCited
      ? yieldClaimPrecedentBonus(yieldBonus) : 0;
    n.yieldClaimPrecedentCited = false;
    // Wave 20 yield-claim compounding (.yieldlaw): a marked
    // claim pays a further 10%, folded into stake.
    const compoundGrowth = pool.yieldClaimCompoundBy?.[ctx.from]
      ? yieldClaimCompoundFor(yieldBonus + precedentBonus)
        - (yieldBonus + precedentBonus) : 0;
    const yieldTotal = yieldBonus + precedentBonus + compoundGrowth;
    if (compoundGrowth) pool.contributors[ctx.from] = stake
      + compoundGrowth;
    w.yieldClaimPrecedents ??= [];
    w.yieldClaimPrecedents.push({ holder: ctx.from,
      holderName: ctx.u.name, amount: yieldTotal, at: Date.now() });
    j.stones += yieldTotal;
    n.yieldCompoundClaims++; n.reinvestmentYields += yieldTotal;
    n.hunterPts += 2; w.hunterGuild.pts += 2;
    w.chronicle2.unshift(`🎯🛡️💎📈💎 ${ctx.u.name} claimed a compounded yield`);
    return R(`🎯🛡️💎📈💎✨ *YIELD-COMPOUND CLAIM — ${ctx.u.name} draws the compounded yield in stones: ${yieldTotal}* (+${Math.round((Math.pow(1.1, prior) - 1) * 100)}% on the ${baseDividend}-stone base dividend across ${prior} reinvestment${prior === 1 ? '' : 's'}${precedentBonus ? ` + ${precedentBonus} cited yield-claim precedent bonus` : ''} — .resonancetier compound grew it; the base dividend itself settles this report). Standing +2.`,
      ['.synergytier reinvest', '.capstonesynergy dividend']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🔔💎🛡️📈 *RESONANCE DIVIDENDS / YIELD CLAIMS* — hall Lv${hall.level}/5 · resonance ${hall.capstoneResonance ? `tier ${hall.capstoneResonanceTier || 1} (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus)` : 'silent'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0} · resonance dividends taken ${n.resonanceDividends} · yield claims ${n.yieldCompoundClaims}\n` +
    `Draw a resonance dividend (5% stake, daily, tier 2): .resonancedividend dividend · claim compounded yield: .resonancedividend claim`,
    ['.resonancedividend dividend', '.resonancedividend claim', '.resonancetier']);
}, ['chorddividend', 'yieldclaim']);

// ── Sunset-precedent royalties + panel-compound claims ───────────────────
cmd('sunsetroyalty', 'Heir-war sunset-precedent royalties + panel-compound claims', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.sunsetAppealPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.trueBy === ctx.from || x.rivalBy === ctx.from
        || x.trueName === ctx.u.name || x.rivalName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑🌑🕊️🌇📜💎 No sunset-precedent royalties wait in your name. Citations of your sunset law pay ${SUNSET_PRECEDENT_ROYALTY} stones each into its pool: .sunsetprecedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.sunsetRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`👑🌑🕊️🌇📜💎 ${ctx.u.name} claimed sunset-precedent royalties`);
    return R(`👑🌑🕊️🌇📜💎✨ *SUNSET-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited sunset precedent${mine.length === 1 ? '' : 's'} (${SUNSET_PRECEDENT_ROYALTY} a citation — .sunsetprecedent cite composes the royalty), fame +2. The crown that rose pays.`,
      ['.sunsetprecedent cite', '.sunsetappeal appeal']);
  }
  if (sub === 'compoundclaim' || sub === 'claimpool') {
    const mine = w.authPanelPrecedents.filter(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.candidate === ctx.from || x.candidateName === ctx.u.name));
    const pool = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!pool)
      return R('Usage: .sunsetroyalty compoundclaim — claim a compound-marked panel pool with its 10% compound bonus. Compound one: .sunsetprecedent compound');
    // Wave 18 panel-claim precedents (.sunsetcompound): a cited
    // precedent raises the bonus to 15%; the claim writes law.
    const bonus = panelCompoundClaimBonus(pool,
      n.panelClaimPrecedentCited);
    n.panelClaimPrecedentCited = false;
    w.panelClaimPrecedents ??= [];
    w.panelClaimPrecedents.push({ candidate: ctx.from,
      candidateName: ctx.u.name, pool, bonus, at: Date.now() });
    for (const x of mine) x.royaltyPool = 0;
    j.stones += pool + bonus;
    n.panelCompoundClaims++; n.panelRoyalties += pool + bonus; n.fame += 2;
    w.chronicle2.unshift(`🕊️🔏📜💎📈 ${ctx.u.name} claimed a compound panel pool`);
    return R(`🕊️🔏📜💎📈✨ *PANEL-COMPOUND CLAIM — ${ctx.u.name} collects ${pool + bonus} stones* (${pool} pool + ${bonus} compound bonus — .sunsetprecedent compound grew it on every citation), fame +2. Panel law left compounding pays twice.`,
      ['.sunsetprecedent compound', '.sunsetappeal royalty']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const royalties = w.sunsetAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🌑🕊️🌇📜💎🔏📈 *SUNSET ROYALTIES / PANEL COMPOUND CLAIMS* — sunset precedents ${w.sunsetAppealPrecedents.length} · royalties collected ${n.sunsetRoyalties} stones · panel compound claims ${n.panelCompoundClaims}\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.renewalRatified ? '📜 renewal RATIFIED' : treaty.lastRenewalSunset ? '🌇 renewal SUNSET — cite precedent: .sunsetprecedent cite' : 'renewal unratified'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (royalties.length
      ? royalties.map(x => `📜 Sunset law ${x.trueName} × ${x.rivalName} pool ${x.royaltyPool} — camps claim: .sunsetroyalty royalty`).join('\n') + '\n'
      : '') +
    `Claim sunset royalties: .sunsetroyalty royalty · claim a compound panel pool (+10% bonus): .sunsetroyalty compoundclaim`,
    ['.sunsetroyalty royalty', '.sunsetprecedent cite']);
}, ['sunsetlawroyalty', 'panelclaim']);
}
