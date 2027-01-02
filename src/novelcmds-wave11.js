// Novel wave-11 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): regaliarelic, precedentchain, curseveto, regentrecall, leaguedivision, patentcompulsory, petgen10, halltier, treatysunset.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave11(cmd, deps) {
  const { AUTH_RANKS, COMPULSORY_LICENSE_FEE, CURSE_VETO_LIMIT, DAY, HALL_UPGRADES, HALL_UPGRADE_MAX_TIER, HEIR_FACTIONS, IMMORTAL_SECTS, LEAGUE_DIVISIONS, POISON_STRAINS, PRECEDENT_OVERRULE_VOTES, R, RAID_CURSES, REGALIA, REGENT_RECALL_WEIGHT, REGIONS, SECT_DECREES, TREATY_SUNSET_DAYS, ULTIMATE_CHARGE, VARIANT_BOOSTER_MAX, authFeeFor, authTrialScoreFor, authenticationScore, capStat, citizenTier, compulsoryLicenseNet, crystalGate, dowryTierFor, dowryTrainBonus, energyWall, ensureJ, ensureNovel, escrowGate, fmt, gen10Form, hallTierCost, hallUpgradeTier, heirDuelPower, leagueDivisionFor, leagueEntryFor, originVoidFusionPower, patentActive, pedigreeValue, poisonResistanceFor, priceGate, recordProvenance, regaliaPower, regencyVoteWeight, regentAuditAppealRefund, reinsurancePremium, relicAuctionNet, riteGate, sectDecreeActive, spendEnergy, syncOffspring, syndicateDividendShare, syndicateWeightFor, treatyFinePts, variantResistance, whistleProtected, world } = deps;
// ── Wave 11: relics, overruling, vetoes, recalls, divisions, ────────────
// compulsory licenses, gen10, hall tiers, sunsets. Regalia relic
// auctions/abdication regencies, precedent overruling/citation chains,
// curse pick-phase vetoes/fusion ultimates, regent recall elections/
// audit appeals, league divisions/marriage dowries, patent compulsory
// licensing/variant cross-resistance, gen10 origin-void fusion/dividend
// reinvestment, hall upgrade tiers/pool reinsurance, treaty sunset
// clauses/auth rank trials. All composed into wave 1–10 state: listed
// relics leave heir power until won, abdication regents decree for the
// successor, overruled law discounts and cites no more, deep citation
// chains bond appeals dearer, vetoed curses cannot pick or seal, fused
// curses spend into ultimates, recalled regents govern nothing, audit
// appeals refund clawbacks, divisions price league entry, dowries
// deepen household training, compulsory licenses waive royalties and
// evidence, completed variants cross-resist, reinvested dividends
// weight hire splits, hall tiers deepen claim settlement, reinsurance
// backstops pool cover, sunsets shorten treaties, rank trials gate
// higher auth ranks and deepen guild score. VIP dormant, gear
// combat-only (races/raids/duels grade the body), body levels.

// ── Regalia relic auctions + abdication regencies ────────────────────────
cmd('regaliarelic', 'Regalia relic auctions + abdication regencies', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const regency = Object.values(w.sectRegencies)
    .find(r => r.regent === ctx.from && r.until > Date.now());
  if (sub === 'list' || sub === 'auction' || sub === 'sell') {
    const id = (ctx.args[1] || '').toLowerCase(), piece = REGALIA[id];
    const reserve = parseInt(ctx.args[2]) || 0;
    if (!piece || reserve < 50)
      return R('Usage: .regaliarelic list <' + Object.keys(REGALIA).join('|') + '> <reserveStones≥50> — auction a regalia piece you wear');
    if (!n.regalia.includes(id))
      return R(`👑🏺 You do not wear the ${piece[1]}. Forge regalia first: .sectregalia forge ${id}`);
    if (w.relicAuctions.some(l => l.seller === ctx.from && l.piece === id))
      return R(`👑🏺 Your ${piece[1]} already stands at relic auction.`);
    n.regalia = n.regalia.filter(x => x !== id); // escrowed: heir power falls
    const lot = { id: w.seq++, piece: id, seller: ctx.from,
      sellerName: ctx.u.name, price: reserve, bidder: null, bidderName: null,
      at: Date.now() };
    w.relicAuctions.push(lot); n.relicAuctions++;
    return R(`👑🏺🔨 *REGALIA RELIC AUCTION #${lot.id} — the ${piece[1]}* stands escrowed by ${ctx.u.name} at ${reserve} stones (heir power now ${n.immortalSect.id ? heirDuelPower(ctx.u, n) : regaliaPower(n)} without it). Bidders who lack the piece bid escrowed stones: .regaliarelic bid ${lot.id} <stones> · seller closes: .regaliarelic close ${lot.id}`,
      ['.regaliarelic bid ' + lot.id, '.sectregalia']);
  }
  if (sub === 'bid') {
    const lot = w.relicAuctions.find(x => x.id === parseInt(ctx.args[1]));
    const amount = parseInt(ctx.args[2]) || 0;
    if (!lot || !amount) return R('Usage: .regaliarelic bid <lot#> <stones> — relic auctions: .regaliarelic');
    if (lot.seller === ctx.from) return R('👑🏺 No bidding on your own relic.');
    if (n.regalia.includes(lot.piece))
      return R(`👑🏺 The ${REGALIA[lot.piece][1]} already rests on you — a second piece sings no louder (regalia power ${regaliaPower(n)}).`);
    const min = lot.bidder ? Math.ceil(lot.price * 1.1) : lot.price;
    if (amount < min) return R(`Minimum bid ${min} stones (10% increments).`);
    if (j.stones < amount) return escrowGate(j, amount, `regaliarelic bid (escrows ${amount} while you lead)`, '.regaliarelic');
    if (lot.bidder) {
      const prev = ctx.peace.db.users[lot.bidder];
      if (prev) ensureJ(prev).stones += lot.price;
    }
    j.stones -= amount; lot.price = amount;
    lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
    return R(`👑🏺 Leading relic auction #${lot.id} (the ${REGALIA[lot.piece][1]}) at ${amount} stones, escrowed. Seller closes: .regaliarelic close ${lot.id}`,
      ['.regaliarelic']);
  }
  if (sub === 'close') {
    const lot = w.relicAuctions.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot || lot.seller !== ctx.from)
      return R('👑🏺 Only the seller closes a relic auction. Lots: .regaliarelic');
    w.relicAuctions = w.relicAuctions.filter(x => x !== lot);
    const piece = REGALIA[lot.piece];
    if (!lot.bidder) {
      if (!n.regalia.includes(lot.piece)) n.regalia.push(lot.piece);
      return R(`👑🏺 Relic auction #${lot.id} unsold — the ${piece[1]} returns to ${ctx.u.name} (regalia power ${regaliaPower(n)}).`);
    }
    const net = relicAuctionNet(lot.price);
    j.stones += net; n.fame += 4;
    const buyer = ctx.peace.db.users[lot.bidder];
    let buyerPower = 0;
    if (buyer) {
      const bn = ensureNovel(buyer);
      if (!bn.regalia.includes(lot.piece)) bn.regalia.push(lot.piece);
      recordProvenance(bn, lot.piece, lot.sellerName); // wave 12 chain
      recordProvenance(bn, lot.piece, lot.bidderName);
      bn.relicsWon++; bn.fame += 6; buyerPower = regaliaPower(bn);
    }
    w.chronicle2.unshift(`👑🏺 ${lot.bidderName} won the ${piece[1]} at relic auction`);
    return R(`👑🏺🔨✨ *RELIC SOLD — the ${piece[1]} passes to ${lot.bidderName}* for ${lot.price} stones (seller nets ${net}, 10% gate fee burned; winner regalia power ${buyerPower} — heir duels and tournaments compose it, gear stays home). Fame rises on both sides of the hammer.`,
      ['.sectregalia', '.heirduel']);
  }
  if (sub === 'decree' || sub === 'issue') {
    const id = (ctx.args[1] || '').toLowerCase(), d = SECT_DECREES[id];
    if (!regency)
      return R('👑📜 Only a standing abdication regent decrees for the successor. Abdication seats one: .heirinherit abdicate · regency: .regaliarelic regent');
    if (!d) return R('Usage: .regaliarelic decree <' + Object.keys(SECT_DECREES).join('|') + '> — the abdication regent decrees for the crowned successor');
    const live = sectDecreeActive(w, regency.sect);
    if (live) return R(`👑📜 ${SECT_DECREES[live.id][1]} already governs the ${IMMORTAL_SECTS[regency.sect].name} until ${new Date(live.until).toDateString()} (issued by ${live.byName}).`);
    if (n.immortalSect.merit < 30)
      return riteGate(j, 'A regency decree', `.regaliarelic decree ${id}`, [
        { label: 'native merit', kind: 'nativemerit', have: n.immortalSect.merit, need: 30 }], n);
    n.immortalSect.merit -= 30; n.sectDecreesIssued++;
    w.sectDecrees[regency.sect] = { id, by: ctx.from, byName: ctx.u.name,
      regentFor: regency.heirName, until: Date.now() + 3 * DAY };
    w.chronicle2.unshift(`👑📜 Abdication regent ${ctx.u.name} decreed ${d[1]} for ${regency.heirName}`);
    return R(`👑📜✨ *${d[0]} ${d[1].toUpperCase()} — abdication regent ${ctx.u.name} decrees for Sect Heir ${regency.heirName}* of the ${IMMORTAL_SECTS[regency.sect].name}, three days. ${d[2]}. Spent 30 regent merit (left ${n.immortalSect.merit}); stipend, tribute and duels compose it as any heir decree.`,
      ['.regaliarelic', '.immortalsect stipend']);
  }
  if (sub === 'regent' || sub === 'regency' || sub === 'dismiss') {
    const action = sub === 'dismiss' ? 'dismiss' : (ctx.args[1] || '').toLowerCase();
    if (action === 'dismiss') {
      const mine = n.immortalSect.id ? w.sectRegencies[n.immortalSect.id] : null;
      if (!n.crownedHeir || !mine || mine.until <= Date.now())
        return R('👑 Only the crowned successor dismisses their abdication regent.');
      delete w.sectRegencies[n.immortalSect.id];
      return R(`👑📜 *ABDICATION REGENCY DISMISSED — ${mine.regentName}* no longer decrees for ${ctx.u.name}. The crown governs alone: .sectregalia decree <id>`);
    }
    const sectRegency = n.immortalSect.id ? w.sectRegencies[n.immortalSect.id] : null;
    return R(`👑📜 *ABDICATION REGENCY* — ${sectRegency && sectRegency.until > Date.now()
      ? `${sectRegency.regentName} governs decrees for Sect Heir ${sectRegency.heirName} of the ${IMMORTAL_SECTS[sectRegency.sect].name} until ${new Date(sectRegency.until).toDateString()}`
      : 'none standing in your sect (abdication seats the old heir for 7 days: .heirinherit abdicate)'} · regencies served by you ${n.abdicationRegencies}\nRegent decrees (30 merit): .regaliarelic decree <${Object.keys(SECT_DECREES).join('|')}> · crowned successor dismisses: .regaliarelic regent dismiss`,
      ['.regaliarelic decree tribute', '.heirinherit']);
  }
  return R(`👑🏺📜 *REGALIA RELIC AUCTIONS / ABDICATION REGENCIES* — your regalia ${n.regalia.map(id => REGALIA[id][1]).join(' · ') || 'none'} (power ${regaliaPower(n)}) · relics won ${n.relicsWon} · regency ${regency ? `governing decrees for ${regency.heirName} until ${new Date(regency.until).toDateString()}` : 'none'}\n` +
    (w.relicAuctions.length
      ? w.relicAuctions.map(l => `#${l.id} ${REGALIA[l.piece][0]} ${REGALIA[l.piece][1]} · ${l.price} stones${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName} — bid: .regaliarelic bid ${l.id} <stones>`).join('\n') + '\n'
      : 'No relics at auction. A worn piece escrows into the lot: .regaliarelic list <piece> <reserve>\n') +
    `List a relic: .regaliarelic list <${Object.keys(REGALIA).join('|')}> <reserve> · bid/close: .regaliarelic bid|close <lot> [stones]\nAbdication regency: .regaliarelic regent · regent decree: .regaliarelic decree <id>`,
    ['.regaliarelic list crown 300', '.regaliarelic regent', '.sectregalia']);
}, ['relicauction', 'abdicationregency']);

// ── Precedent overruling + citation chains ───────────────────────────────
cmd('precedentchain', 'Precedent overruling + citation chains', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'overrule' || sub === 'vote') {
    const lotId = parseInt(ctx.args[1]);
    const precedent = w.precedents.find(x => x.lot === lotId);
    if (!precedent || precedent.outcome !== 'overturned')
      return R('Usage: .precedentchain overrule <lot#> — only overturned precedent law can be overruled. Law: .precedentchain');
    if (precedent.overruled)
      return R(`👑⚖️📜 Lot #${lotId} precedent already stands overruled — it discounts no appeal and cites in no panel.`);
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑⚖️📜 Overruling voices are native-sect heirs or Resident+ citizens, same as panelists.');
    const ballot = (w.precedentOverrules[lotId] ??= { votes: {} });
    if (ballot.votes[ctx.from])
      return R(`👑⚖️📜 Your overruling voice already stands on lot #${lotId} (${Object.keys(ballot.votes).length}/${PRECEDENT_OVERRULE_VOTES}).`);
    ballot.votes[ctx.from] = ctx.u.name;
    const votes = Object.keys(ballot.votes).length;
    if (votes < PRECEDENT_OVERRULE_VOTES)
      return R(`🗳️⚖️📜 *OVERRULING VOICE — ${ctx.u.name} moves to overrule the lot #${lotId} precedent* (${votes}/${PRECEDENT_OVERRULE_VOTES}; chain depth ${precedent.chain || 0}, citations ${precedent.citations || 0}). One more eligible voice strikes it from the law: .precedentchain overrule ${lotId}`,
        ['.precedentchain overrule ' + lotId]);
    precedent.overruled = true;
    precedent.overruledBy = Object.values(ballot.votes);
    precedent.overruledAt = Date.now();
    delete w.precedentOverrules[lotId];
    for (const id of Object.keys(ballot.votes)) {
      const vu = ctx.peace.db.users[id];
      if (vu) { const vn = ensureNovel(vu); vn.precedentsOverruled++; vn.fame += 4; }
    }
    w.chronicle2.unshift(`👑⚖️📜 Lot #${lotId} precedent overruled`);
    return R(`👑⚖️📜✨ *PRECEDENT OVERRULED — the lot #${lotId} ruling is struck from the law* by ${Object.values(ballot.votes).join(' and ')}. It no longer discounts appeal bonds (.sectregalia appeal composes live law only) and no panel may cite it (.heirtourney panel vote … cite). Fame +4 to both voices. Law that cannot be overruled is just habit.`,
      ['.precedentchain', '.heirset precedent']);
  }
  const live = w.precedents.filter(x => x.outcome === 'overturned' && !x.overruled);
  return R(`👑⚖️📜⛓️ *PRECEDENT OVERRULING / CITATION CHAINS* — ${w.precedents.length} precedents (${live.length} live overturned law) · overrulings by you ${n.precedentsOverruled} · citations by you ${n.precedentCitations}\n` +
    (w.precedents.length
      ? w.precedents.slice(-8).map(x => `⚖️ Lot #${x.lot}: ${x.outcome}${x.overruled ? ' 🚫 OVERRULED' : x.outcome === 'overturned' ? ' 📜 citable' : ''} · chain depth ${x.chain || 0} · citations ${x.citations || 0} — ${x.appellantName} appealed ${x.winnerName}`).join('\n') + '\n'
      : 'No appeal decided yet — overturns become law (.sectregalia appeal).\n') +
    `Overrule live law (${PRECEDENT_OVERRULE_VOTES} eligible voices): .precedentchain overrule <lot>\nChains grow when panels cite (.heirtourney panel vote <lot> disputant|other cite) and appeals carry them into new precedent; deep chains bond appeals dearer (+5 past depth 1).`,
    ['.precedentchain overrule', '.heirinherit precedent']);
}, ['precedentoverrule', 'citationchain']);

// ── Curse pick-phase vetoes + fusion ultimates ───────────────────────────
cmd('curseveto', 'Raid curse pick-phase vetoes + fusion ultimates', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'veto') {
    if (!raid) return R('🏷️🌕🛑 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕🛑 Vetoes land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕🛑 Only party members veto curses. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .curseveto veto <' + Object.keys(RAID_CURSES).join('|') + '> — strike a picked curse from the seal');
    raid.curseVetoes ??= {}; raid.vetoedCurses ??= [];
    if (raid.curseVetoes[ctx.from])
      return R(`🏷️🌕🛑 Your veto already stands (${RAID_CURSES[raid.curseVetoes[ctx.from]][1]}, ${CURSE_VETO_LIMIT} per party member).`);
    if ((raid.lockedCurses || []).includes(id))
      return R(`🏷️🌕🛑🔒 The ${curse[1]} stands LOCKED by counter-override law (.overridelock) — no veto strikes it; it picks and seals freely.`);
    if (raid.vetoedCurses.includes(id))
      return R(`🏷️🌕🛑 The ${curse[1]} already stands vetoed — it cannot be picked or sealed.`);
    if (raid.vetoedCurses.length >= Object.keys(RAID_CURSES).length - 1)
      return R('🏷️🌕🛑 One curse must remain sealable — the draft cannot veto its whole poison shelf.');
    raid.curseVetoes[ctx.from] = id; raid.vetoedCurses.push(id);
    // A vetoed pick falls: its pickers must choose again.
    let fallen = 0;
    for (const [member, pick] of Object.entries(raid.cursePicks || {}))
      if (pick === id) { delete raid.cursePicks[member]; fallen++; }
    n.curseVetoes++;
    return R(`🏷️🌕🛑✨ *CURSE VETOED — ${ctx.u.name} strikes the ${curse[1]} from the pick phase.* It cannot be picked (.cursefusion pick) or sealed (.raiddraft curse composes the veto)${fallen ? `; ${fallen} standing pick${fallen === 1 ? '' : 's'} for it fall` : ''}. Remaining curses: ${Object.keys(RAID_CURSES).filter(c => !raid.vetoedCurses.includes(c)).join('|')}.`,
      ['.cursefusion pick', '.raiddraft']);
  }
  return R(`🏷️🌕🛑🌟 *CURSE VETOES / FUSION ULTIMATES* — vetoes by you ${n.curseVetoes} · fusion ultimates unleashed ${n.fusionUltimates}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · picks ${[...new Set(Object.values(raid.cursePicks || {}))].join(', ') || 'none'} · vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · ultimate charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Veto a curse in the pick phase (party, ${CURSE_VETO_LIMIT} each): .curseveto veto <id>\nFuse a second curse (.cursefusion fuse), charge synergy strikes, then .raiddraft ultimate spends the fused curse whole for +25% damage — its bite ends.`,
    ['.curseveto veto bloodmoon', '.raiddraft ultimate', '.cursefusion']);
}, ['pickveto', 'fusionultimate']);

// ── Regent recall elections + audit appeals ──────────────────────────────
cmd('regentrecall', 'Regent recall elections + audit appeals', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const tier = citizenTier(n.citizen.lifetime);
  if (sub === 'recall' || sub === 'vote') {
    if (tier < 1) return R('Visitors do not recall regents. Become a Resident first: .settlement serve');
    if (!town.regent)
      return R(`🏛️👑🗳️ No regent stands in ${REGIONS[region].name} to recall. Appointed: .mayortax regent appoint @resident · elected: .taxappeal election run`);
    if (town.regent === ctx.from)
      return R('🏛️👑🗳️ Regents do not recall themselves. Resign: .mayortax regent resign');
    if (!town.regentRecall || town.regentRecall.for !== town.regentSince)
      town.regentRecall = { for: town.regentSince, votes: {} };
    if (town.regentRecall.votes[ctx.from])
      return R(`🏛️👑🗳️ Your recall vote already stands against Regent ${town.regentName}.`);
    // Wave 14 whistleblower protection (.bondforfeit): a protected
    // whistleblower's recall voice weighs +1 — the town shields it.
    town.regentRecall.votes[ctx.from] = regencyVoteWeight(tier)
      + (whistleProtected(town, ctx.from) ? 1 : 0);
    const total = Object.values(town.regentRecall.votes).reduce((a, b) => a + b, 0);
    if (total < REGENT_RECALL_WEIGHT)
      return R(`🗳️👑 *RECALL VOTE — ${ctx.u.name} votes to recall Regent ${town.regentName}* of ${REGIONS[region].name} (weighted ${total}/${REGENT_RECALL_WEIGHT}). Citizens finish it: .regentrecall recall`,
        ['.regentrecall recall']);
    const fallen = town.regentName, fallenId = town.regent;
    // Wave 12 removal appeals (.regentappeal) answer this removal.
    town.lastRegentRemoval = { regent: fallenId, regentName: fallen,
      reason: 'recall', region, at: Date.now(), appealed: false, support: {} };
    town.regent = null; town.regentName = null; town.regentSince = 0;
    town.regentLedger = []; town.regentRecall = null;
    const fallenUser = ctx.peace.db.users[fallenId];
    if (fallenUser) { const fn = ensureNovel(fallenUser); fn.fame = Math.max(0, fn.fame - 5); }
    n.regentRecalls++; n.fame += 3;
    w.chronicle2.unshift(`🏛️👑🗳️ Regent ${fallen} recalled in ${REGIONS[region].name}`);
    return R(`🏛️👑🗳️✨ *REGENT RECALLED — ${fallen} is removed from the ${REGIONS[region].name} regency* (${total} weighted citizen votes). A recalled regency governs nothing (.mayorbudget/.decree compose the seat); fame -5 to the fallen. Seat the next hand: .mayortax regent appoint @resident · .taxappeal election run`,
      ['.mayortax regent', '.taxappeal election run']);
  }
  if (sub === 'appeal' || sub === 'support') {
    const audit = town.lastRegentAudit;
    if (!audit)
      return R('🏛️👑🔍⚖️ No regent audit finding stands to appeal. Citizens audit first: .regentaudit audit');
    if (sub === 'appeal') {
      if (audit.regent !== ctx.from)
        return R(`🏛️👑🔍⚖️ Only the audited regent (${audit.regentName}) appeals the ${fmt(audit.clawback)} clawback. Citizens support: .regentrecall support`);
      if (audit.appealed)
        return R(`🏛️👑🔍⚖️ Your audit appeal already stands (${Object.keys(audit.support || {}).length}/2 supporters). Citizens decide: .regentrecall support`);
      audit.appealed = true; audit.support ??= {};
      return R(`🏛️👑🔍⚖️📜 *AUDIT APPEAL FILED — Regent ${ctx.u.name} appeals the ${fmt(audit.clawback)} clawback* (ledgered ${fmt(audit.ledgerTotal)}). Two citizens supporting refunds half from the treasury: .regentrecall support`,
        ['.regentrecall support', '.regentaudit']);
    }
    if (!audit.appealed)
      return R(`🏛️👑🔍⚖️ Regent ${audit.regentName} has not appealed the audit finding. They file: .regentrecall appeal`);
    if (tier < 1) return R('Visitors do not judge audit appeals. Become a Resident first: .settlement serve');
    if (audit.regent === ctx.from)
      return R('🏛️👑🔍⚖️ Appellants do not support their own appeal. Citizens decide.');
    audit.support ??= {};
    if (audit.support[ctx.from])
      return R(`🏛️👑🔍⚖️ Already supporting ${audit.regentName}'s audit appeal.`);
    audit.support[ctx.from] = 1;
    const count = Object.keys(audit.support).length;
    if (count < 2)
      return R(`🗳️🔍 Support pledged to *${audit.regentName}'s* audit appeal (${count}/2). One more citizen: .regentrecall support`,
        ['.regentrecall support']);
    const refund = Math.min(treasury.balance,
      regentAuditAppealRefund(audit.clawback));
    treasury.balance -= refund;
    treasury.ledger.unshift(`🔍⚖️ Audit appeal refund ${fmt(refund)} to ${audit.regentName}`);
    const regentUser = ctx.peace.db.users[audit.regent];
    if (regentUser) {
      regentUser.wallet += refund;
      const rn = ensureNovel(regentUser);
      rn.regentAuditAppeals++; rn.fame += 3;
    }
    town.lastRegentAudit = null;
    w.chronicle2.unshift(`🏛️👑🔍⚖️ ${audit.regentName} won a regent audit appeal in ${REGIONS[region].name}`);
    return R(`🏛️👑🔍⚖️🏆 *AUDIT APPEAL UPHELD — ${audit.regentName} recovers ${fmt(refund)}* (half the clawback; treasury balance ${fmt(treasury.balance)}), fame restored +3. The audit stands on record; the citizens softened its teeth.`,
      ['.regentaudit', '.mayorbudget']);
  }
  const recallTotal = town.regentRecall && town.regentRecall.for === town.regentSince
    ? Object.values(town.regentRecall.votes).reduce((a, b) => a + b, 0) : 0;
  return R(`🏛️👑🗳️🔍⚖️ *REGENT RECALLS / AUDIT APPEALS — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none'} · regent ${town.regent ? `*${town.regentName}* (recall ${recallTotal}/${REGENT_RECALL_WEIGHT} weighted)` : 'none'} · treasury ${fmt(treasury.balance)} · recalls by you ${n.regentRecalls}\n` +
    (town.lastRegentAudit
      ? `🔍 Audit finding: ${town.lastRegentAudit.regentName} clawed back ${fmt(town.lastRegentAudit.clawback)}${town.lastRegentAudit.appealed ? ` — appeal stands (${Object.keys(town.lastRegentAudit.support || {}).length}/2 supporters): .regentrecall support` : ' — regent appeals: .regentrecall appeal'}\n`
      : 'No audit finding standing. Audit a heavy-handed regent: .regentaudit audit\n') +
    `Recall the regent (Resident+, tier-weighted to ${REGENT_RECALL_WEIGHT}): .regentrecall recall\nAudit appeal: regent files .regentrecall appeal · two citizens .regentrecall support (half the clawback refunds)`,
    ['.regentrecall recall', '.regentaudit audit', '.mayortax']);
}, ['recallregent', 'regentauditappeal']);

// ── League divisions + marriage dowries ──────────────────────────────────
cmd('leaguedivision', 'Stable league divisions + household marriage dowries', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const division = leagueDivisionFor(n.leaguePts);
  if (sub === 'dowry' || sub === 'pay') {
    const amount = parseInt(ctx.args[1]) || 0;
    if (!n.household?.spouse)
      return R('🧎💍💰 Dowries seal a household marriage. Marry houses first: .stableleague marry propose @householder');
    if (amount < 100)
      return R('Usage: .leaguedivision dowry <stones≥100> — pay a marriage dowry to your spouse house (500 stones a training tier, max 3)');
    if (j.stones < amount)
      return priceGate(j, amount,
        `Marriage dowry to ${n.household.spouse.houseName}`,
        `.leaguedivision dowry ${amount}`,
        'Five hundred stones a training tier (max 3): both houses drill servant-form beasts deeper, fame rises on both sides.');
    const spouse = ctx.peace.db.users[n.household.spouse.id];
    if (!spouse) return R('🧎💍 Your spouse house has left the world.');
    j.stones -= amount;
    ensureJ(spouse).stones += amount;
    const total = (n.household.spouse.dowry || 0) + amount;
    n.household.spouse.dowry = total;
    const sn = ensureNovel(spouse);
    if (sn.household?.spouse?.id === ctx.from) sn.household.spouse.dowry = total;
    n.dowriesPaid++; n.fame += 4; sn.fame += 4;
    w.chronicle2.unshift(`🧎💍💰 ${n.household.name} paid a dowry to ${n.household.spouse.houseName}`);
    return R(`🧎💍💰✨ *MARRIAGE DOWRY PAID — ${n.household.name} settles ${amount} stones on ${n.household.spouse.houseName}* (dowry total ${total}, tier ${dowryTierFor(total)}/3). Both houses now drill servant-form beasts +${dowryTrainBonus(total)} deeper a training (.mountrace household train composes the dowry), fame +4 both. Alliance, endowed.`,
      ['.mountrace household train', '.stableleague']);
  }
  return R(`🐎🏆🏅🧎💍💰 *LEAGUE DIVISIONS / MARRIAGE DOWRIES* — your league pts ${n.leaguePts} · *${LEAGUE_DIVISIONS[division][1]}* (entry ${leagueEntryFor(n.leaguePts)} stones) · races ${n.leagueRaces}, wins ${n.leagueWins} · household ${n.household ? `${n.household.name}${n.household.spouse ? ` 💍 ${n.household.spouse.houseName} (dowry ${n.household.spouse.dowry || 0}, tier ${dowryTierFor(n.household.spouse.dowry || 0)})` : ' (unmarried)'}` : 'none'}\n` +
    LEAGUE_DIVISIONS.map(([need, label, entry], i) =>
      `${i === division ? '👉' : i < division ? '✅' : '▫️'} ${label} — ${need}+ league pts · entry ${entry} stones`).join('\n') +
    `\nDivisions price league entry (.stableleague join composes your division; race pts promote you). Enter: .stableleague join · race: .stableleague race\nPay a marriage dowry (≥100 stones, +5 training a 500-stone tier): .leaguedivision dowry <stones>`,
    ['.stableleague join', '.leaguedivision dowry 500', '.mountrace household train']);
}, ['marriagedowry', 'dowry']);

// ── Patent compulsory licensing + variant cross-resistance ───────────────
cmd('patentcompulsory', 'Patent compulsory licensing + variant cross-resistance', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'license' || sub === 'compulsory' || sub === 'grant') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.owner !== ctx.from && patentActive(pt));
    if (!patent)
      return R('Usage: .patentcompulsory license <patent name> — the court grants a license at ' + COMPULSORY_LICENSE_FEE + ' stones when the holder lists none');
    if (patent.owner === ctx.from)
      return R(`☠️📜⚖️ *${patent.name}* is your own patent — brew under it free.`);
    if (!patentActive(patent))
      return R(`☠️📜⚖️ *${patent.name}* expired — the formula is public, no license needed (.antidote brew).`);
    if ((n.licensedPatents || []).includes(patent.name.toLowerCase()))
      return R(`☠️📜⚖️ Already licensed under *${patent.name}*. Brew royalty-free: .antidote brew cleardew`);
    const listing = w.licenseListings
      .find(l => l.patent.toLowerCase() === patent.name.toLowerCase());
    if (listing && listing.price <= COMPULSORY_LICENSE_FEE)
      return R(`☠️📜⚖️ The holder lists *${patent.name}* at ${listing.price} stones — at or under the court fee, so the market answers first: .patentmarket buy ${listing.id}`);
    if (j.stones < COMPULSORY_LICENSE_FEE)
      return priceGate(j, COMPULSORY_LICENSE_FEE,
        `Compulsory license under ${patent.name}`,
        `.patentcompulsory license ${patent.name}`,
        `The court grants it when the holder lists none at the fee; holder nets ${compulsoryLicenseNet(COMPULSORY_LICENSE_FEE)}, your brews turn royalty-free.`);
    j.stones -= COMPULSORY_LICENSE_FEE;
    const net = compulsoryLicenseNet(COMPULSORY_LICENSE_FEE);
    const holder = ctx.peace.db.users[patent.owner];
    if (holder) ensureJ(holder).stones += net;
    patent.royalties = (patent.royalties || 0) + net;
    // Wave 12 compulsory-royalty audits (.royaltyaudit) read this.
    patent.compulsoryCount = (patent.compulsoryCount || 0) + 1;
    patent.compulsoryFees = (patent.compulsoryFees || 0) + COMPULSORY_LICENSE_FEE;
    patent.compulsoryLicensees ??= {};
    patent.compulsoryLicensees[ctx.from] = ctx.u.name;
    if (patent.brews) patent.brews[ctx.from] = 0; // licensed: record cleared
    n.licensedPatents.push(patent.name.toLowerCase());
    n.compulsoryLicenses++; n.fame += 3;
    w.chronicle2.unshift(`☠️📜⚖️ Compulsory license granted under ${patent.name}`);
    return R(`☠️📜⚖️✨ *COMPULSORY LICENSE GRANTED — ${patent.name}* (${patent.ownerName}'s formula) at the court fee ${COMPULSORY_LICENSE_FEE} stones (holder nets ${net}). Every brew under it is now royalty-free with no infringement evidence (.antidote brew composes the license), fame +3. The formula serves the realm; the holder is paid, not obeyed.`,
      ['.antidote brew cleardew', '.patentmarket']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜⚖️💉🧬 *COMPULSORY LICENSING / CROSS-RESISTANCE* — compulsory licenses taken ${n.compulsoryLicenses} · your licenses ${n.licensedPatents.join(' · ') || 'none'} · vaccine Lv${n.vaccine.level}/3\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · ${patentActive(pt) ? 'live' : 'EXPIRED (public)'}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    Object.entries(POISON_STRAINS).map(([id, [icon, label]]) =>
      `${icon} ${id} ${label} — variant ${(n.vaccine.variants?.[id] || 0)}/${VARIANT_BOOSTER_MAX} · resistance vs strain ${Math.round(poisonResistanceFor(n, id) * 100)}% (variant +${Math.round(variantResistance(n, id) * 100)}%${(n.vaccine.variants?.[id] || 0) >= VARIANT_BOOSTER_MAX ? ', completed course crosses +2% to other strains' : ''})`).join('\n') +
    `\nCourt license (${COMPULSORY_LICENSE_FEE} stones, holder nets ${compulsoryLicenseNet(COMPULSORY_LICENSE_FEE)}): .patentcompulsory license <patent>\nVariant boosters: .patentterm booster <strain> — a completed course cross-resists the other strains (.poisoncraft strike composes it).`,
    ['.patentcompulsory license', '.patentterm booster venom']);
}, ['compulsorylicense', 'crossresistance']);

// ── Gen10 origin-void fusion + dividend reinvestment ─────────────────────
cmd('petgen10', 'Pet tenth-generation origin-void beasts + dividend reinvestment', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const voidBeast = n.offspring.filter(o => o.gen === 9).at(-1);
    const origin = n.offspring.filter(o => o.gen === 6).at(-1);
    if (!voidBeast || !origin)
      return R(`🐾🌌🕳️ Origin-void fusion weds a gen9 VOID beast to a gen6 ORIGIN beast — you hold ${voidBeast ? 'void ✓' : 'no void (.petvoid fuse)'} and ${origin ? 'origin ✓' : 'no origin (.petorigin fuse)'}.`);
    if (n.beastCrystals < 200)
      return crystalGate(j, n, 200, `Origin-void fusion`, '.petgen10');
    const name = ctx.args.slice(1).join(' ') || 'OriginVoid';
    n.beastCrystals -= 200;
    n.offspring = n.offspring.filter(o => o !== voidBeast && o !== origin);
    const form = gen10Form(voidBeast.lineage, origin.lineage);
    const beast = { name, form, gen: 10,
      lineage: `${voidBeast.lineage}+${origin.lineage}`,
      parents: [voidBeast.name, origin.name],
      power: originVoidFusionPower(voidBeast.power, origin.power),
      xp: 0, evolutions: 1, branch2: 'originvoid',
      ...(voidBeast.mutation || origin.mutation
        ? { mutation: (voidBeast.mutation?.level || 0) >= (origin.mutation?.level || 0)
          ? voidBeast.mutation : origin.mutation }
        : {}) };
    n.offspring.push(beast); syncOffspring(j, n);
    n.originVoidBeasts++;
    const got = capStat(j, 'wil', 10);
    n.fame += 50;
    w.chronicle2.unshift(`🐾🌌🕳️👑 ${ctx.u.name} bred a tenth-generation origin-void beast`);
    return R(`🐾🌌🕳️👑✨ *TENTH-GENERATION ORIGIN-VOID BEAST — ${name}, the ${form}!* ${voidBeast.name} (void) and ${origin.name} (origin) close the first circle: power ${beast.power}, pedigree value ${pedigreeValue(beast)}, fighting beside you. Your WIL +${got} (bond, capped), fame +50. The line that began in a breeding pen now stands at both ends of creation.`,
      ['.petgen10', '.petvoid']);
  }
  if (sub === 'reinvest' || sub === 'dividend') {
    const argAt = sub === 'dividend' ? 2 : 1;
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[argAt]))
      || w.studSyndicates.find(x => x.members[ctx.from] && (x.dividendPool || 0) > 0);
    if (!lot)
      return R('Usage: .petgen10 reinvest <syndicateLot#> — turn your dividend share into hire-split weight. Syndicates: .petsource syndicate');
    if (!lot.members[ctx.from])
      return R(`🐾💎📈 You hold no share in syndicate #${lot.id}. Buy a seat: .petsource syndicate join ${lot.id}`);
    const members = Object.keys(lot.members);
    const share = syndicateDividendShare(lot.dividendPool || 0, members.length);
    if (share < 1)
      return R(`🐾💎📈 Syndicate #${lot.id}'s dividend pool holds ${lot.dividendPool || 0} stones — hires fill it (.petsource syndicate hire). Nothing to reinvest yet; draw instead: .petvoid dividend claim ${lot.id}`);
    lot.dividendPool -= share;
    lot.reinvested ??= {};
    lot.reinvested[ctx.from] = (lot.reinvested[ctx.from] || 0) + share;
    n.dividendsReinvested += share;
    return R(`🐾💎📈✨ *DIVIDEND REINVESTED — syndicate #${lot.id} (${lot.stud.name})*: your ${share}-stone dividend share rolls back into the stud (reinvested total ${lot.reinvested[ctx.from]}, hire-split weight ×${syndicateWeightFor(lot, ctx.from)} — .petsource syndicate hire composes the weight). Pool left ${lot.dividendPool} for the other shareholders to draw or reinvest.`,
      ['.petsource syndicate', '.petvoid dividend claim ' + lot.id]);
  }
  const gen9 = n.offspring.filter(o => o.gen === 9).length;
  const gen6 = n.offspring.filter(o => o.gen === 6).length;
  const myLots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🌌🕳️💎📈 *ORIGIN-VOID BEASTS / DIVIDEND REINVESTMENT* — beast crystals ${n.beastCrystals} · gen9 void ${gen9} + gen6 origin ${gen6} (fusion needs one of each + 200 crystals) · origin-void bred ${n.originVoidBeasts} · dividends reinvested ${n.dividendsReinvested} stones\n` +
    (myLots.length
      ? myLots.map(l => `💎 Syndicate #${l.id} ${l.stud.name} — dividend pool ${l.dividendPool || 0} · your weight ×${syndicateWeightFor(l, ctx.from)} · reinvest: .petgen10 reinvest ${l.id}`).join('\n') + '\n'
      : 'No syndicate shares held. Join one: .petsource syndicate join <lot>\n') +
    `Fuse origin-void: .petgen10 fuse <name> · reinvest dividends: .petgen10 reinvest <lot> · draw them instead: .petvoid dividend claim <lot>`,
    ['.petgen10 fuse OriginVoid', '.petsource syndicate']);
}, ['originvoid', 'dividendreinvest']);

// ── Hall upgrade tiers + pool reinsurance ────────────────────────────────
cmd('halltier', 'Hunter guild hall upgrade tiers + underwriting pool reinsurance', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'upgrade' || sub === 'tier' || sub === 'build') {
    if (!n.hunterGuild) return R('🎯🏛️ Hall tiers are guild work. Join: .hunterguild join');
    const id = (ctx.args[1] || '').toLowerCase(), upgrade = HALL_UPGRADES[id];
    if (!upgrade)
      return R('Usage: .halltier upgrade <' + Object.keys(HALL_UPGRADES).join('|') + '> — deepen a built facility to tier 2');
    const [cost, level, icon, label, desc] = upgrade;
    const tier = hallUpgradeTier(hall, id);
    if (!tier)
      return R(`🎯🏛️ The ${label} is not built yet. Build tier 1 first: .hallpool upgrade ${id}`);
    if (tier >= 2)
      return R(`🎯🏛️ ${icon} *${label}* already stands at tier ${tier} — tier 3 is a capstone: .hallcapstone capstone ${id}. ${desc}, multiplied by tier (.vendettaboard claim composes the tier).`);
    if (hall.level < level + 1)
      return R(`🎯🏛️ ${label} tier 2 needs guild hall Lv${level + 1} (hall is Lv${hall.level}). Raise it: .hunterhall contribute <stones>`);
    const price = hallTierCost(id, tier);
    if (j.stones < price)
      return priceGate(j, price, `Deepening the ${label} to tier 2`,
        `.halltier upgrade ${id}`,
        `${desc} — multiplied by tier on every claim it composes into.`);
    j.stones -= price;
    hall.upgrades[id] = tier + 1;
    n.hallTiersBought++; n.hunterPts += 5; w.hunterGuild.pts += 5;
    w.chronicle2.unshift(`🎯🏛️ Guild hall ${label} deepened to tier 2`);
    return R(`🎯🏛️⬆️✨ *HALL UPGRADE TIER 2 — ${icon} ${label}* deepens in the Lv${hall.level} guild hall for ${price} stones. Its claim effect doubles (${desc} — .vendettaboard claim composes the tier). Hunter standing +5.`,
      ['.halltier', '.hunterhall']);
  }
  if (sub === 'reinsure' || sub === 'reinsurance' || sub === 'cancel') {
    if (!n.hunterGuild) return R('🎯🛡️ Pool reinsurance is guild work. Join: .hunterguild join');
    if (sub === 'cancel' || (ctx.args[1] || '').toLowerCase() === 'cancel') {
      if (!pool.reinsurance || pool.reinsurance.by !== ctx.from)
        return R('🎯🛡️ You hold no standing reinsurance over the pool.');
      if (w.bounties.some(b => b.poolReinsured))
        return R('🎯🛡️ Reinsurance is drawn on a live hunt — it settles in the claim (.vendettaboard claim).');
      j.stones += pool.reinsurance.cover;
      const cover = pool.reinsurance.cover;
      pool.reinsurance = null;
      return R(`🎯🛡️ Reinsurance cancelled — ${cover} escrowed stones return (the pool keeps the premium it paid).`);
    }
    const cover = parseInt(ctx.args[1]) || 0;
    if (cover < 100)
      return R('Usage: .halltier reinsure <coverStones≥100> — escrow cover behind the underwriting pool; the pool pays you a 10% premium');
    if (pool.reinsurance)
      return R(`🎯🛡️ ${pool.reinsurance.name} already reinsures the pool (${pool.reinsurance.cover} stones cover). One backstop at a time.`);
    const premium = reinsurancePremium(cover);
    if (pool.balance < premium)
      return R(`The pool pays the ${premium}-stone reinsurance premium from its balance (pool holds ${pool.balance}). Fund it first: .hallpool pool contribute <stones>`);
    if (j.stones < cover)
      return escrowGate(j, cover, `Reinsurance`, '.halltier');
    j.stones -= cover;
    pool.balance -= premium; j.stones += premium;
    pool.reinsurance = { by: ctx.from, name: ctx.u.name, cover, premium, at: Date.now() };
    n.poolReinsurance++; n.hunterPts += 3; w.hunterGuild.pts += 3;
    return R(`🎯🛡️📜✨ *POOL REINSURED — ${ctx.u.name} backstops the underwriting pool with ${cover} escrowed stones* (premium ${premium} paid by the pool, balance ${pool.balance}). Pool cover may now escrow past its balance (.hallpool pool underwrite composes the backstop): success returns your cover whole, failure burns the drawn slice in the claim. Standing +3.`,
      ['.hallpool', '.halltier']);
  }
  return R(`🎯🏛️⬆️🛡️📜 *HALL UPGRADE TIERS / POOL REINSURANCE* — hall Lv${hall.level}/5 · pool ${pool.balance} stones · reinsurance ${pool.reinsurance ? `${pool.reinsurance.name} covers ${pool.reinsurance.cover}` : 'none'} · tiers bought by you ${n.hallTiersBought}\n` +
    Object.entries(HALL_UPGRADES).map(([id, [cost, level, icon, label, desc]]) => {
      const tier = hallUpgradeTier(hall, id);
      return `${tier >= HALL_UPGRADE_MAX_TIER ? '👑' : tier ? '✅' : '▫️'} ${icon} ${label} — tier ${tier}/${HALL_UPGRADE_MAX_TIER} · ${desc}${tier === 1 ? ` · tier 2: ${hallTierCost(id, 1)} stones + hall Lv${level + 1}` : tier ? '' : ` · build: .hallpool upgrade ${id}`}`;
    }).join('\n') +
    `\nDeepen a facility: .halltier upgrade <id> · reinsure the pool (≥100 cover, pool pays 10% premium): .halltier reinsure <stones> · cancel: .halltier reinsure cancel`,
    ['.halltier upgrade infirmary', '.halltier reinsure 500', '.hallpool']);
}, ['poolreinsurance', 'reinsurance']);

// ── Treaty sunset clauses + auth rank trials ─────────────────────────────
cmd('treatysunset', 'Heir-war treaty sunset clauses + authentication rank trials', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'sunset' || sub === 'invoke') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🌇 No live treaty to sunset. Propose and sign peace first: .heirpact treaty propose');
    if (!n.heirFaction)
      return R('👑🌑🕊️🌇 Sunset clauses are succession-camp business. Join: .heirfaction join true|rival');
    if (treaty.sunsetAt)
      return R(`👑🌑🕊️🌇 The treaty already sunsets ${new Date(treaty.until).toDateString()} (invoked by ${treaty.sunsetByName}). War may declare after: .heirwar declare`);
    treaty.sunsetVotes ??= {};
    if (treaty.sunsetVotes[n.heirFaction])
      return R(`👑🌑🕊️🌇 The ${HEIR_FACTIONS[n.heirFaction][1]} already invoked the sunset. ${treaty.ratified ? 'A ratified peace sunsets only when both camps invoke.' : ''}`);
    treaty.sunsetVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    if (treaty.ratified && Object.keys(treaty.sunsetVotes).length < 2)
      return R(`👑🌑🕊️🌇🗳️ *SUNSET INVOKED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} moves to end the ratified peace* (1/2 camps). Ratified peace sunsets only when both camps invoke: the other camp answers .treatysunset sunset`,
        ['.treatysunset sunset', '.treatyratify']);
    treaty.sunsetAt = Date.now();
    treaty.sunsetBy = n.heirFaction; treaty.sunsetByName = ctx.u.name;
    treaty.until = Math.min(treaty.until, Date.now() + TREATY_SUNSET_DAYS * DAY);
    for (const vote of Object.values(treaty.sunsetVotes)) {
      const voter = ctx.peace.db.users[vote.by];
      if (voter) { const vn = ensureNovel(voter); vn.treatySunsets++; vn.fame += 3; }
    }
    w.chronicle2.unshift(`👑🌑🕊️🌇 Heir-war treaty sunset invoked by ${ctx.u.name}`);
    return R(`👑🌑🕊️🌇✨ *TREATY SUNSET — the peace between ${treaty.trueName} and ${treaty.rivalName} now ends ${new Date(treaty.until).toDateString()}* (${TREATY_SUNSET_DAYS}-day notice; breaches still fine ${treatyFinePts(treaty)} pts until then — .treatylaw enforce). After the sunset either camp may declare: .heirwar declare composes the shortened peace.`,
      ['.heirwar declare', '.heirpact']);
  }
  if (sub === 'auth' || sub === 'trial' || sub === 'rank') {
    const action = sub === 'auth' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (action === 'trial' || sub === 'trial') {
      if (!n.authGuild) return R('🕊️🔏🏅 Rank trials are for guild members. Join: .heirpact join');
      const next = n.authRankTier + 1;
      if (next >= AUTH_RANKS.length)
        return R(`🕊️🔏🏅👑 *${AUTH_RANKS[n.authRankTier][1]}* — the guild has no higher chair to trial for.`);
      if (n.authTrialCredit >= next)
        return R(`🕊️🔏🏅 Your trial credit for *${AUTH_RANKS[next][1]}* already stands. Promote (stamps ${AUTH_RANKS[next][0]}+): .treatyratify auth promote`);
      const need = authTrialScoreFor(next);
      const score = authenticationScore(j, n);
      if (score < need)
        return R(`🕊️🔏🏅 The ${AUTH_RANKS[next][1]} trial reads a guild score of ${need}+ (yours ${score}). Deepen memory guard, enlightenment and stamps: .heirpact authenticate <lot> · then .treatysunset auth trial`);
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'The rank trial');
      n.authTrialCredit = next; n.authTrialWins++; n.fame += 5;
      w.chronicle2.unshift(`🕊️🔏🏅 ${ctx.u.name} passed the ${AUTH_RANKS[next][1]} trial`);
      return R(`🕊️🔏🏅✨ *AUTH RANK TRIAL PASSED — ${ctx.u.name} reads true at score ${score}* (trial line ${need}) and banks trial credit for *${AUTH_RANKS[next][1]}*. Guild score deepens +2 a trial won (now ${authenticationScore(j, n)} — forgeries break harder). Promote when stamps reach ${AUTH_RANKS[next][0]}: .treatyratify auth promote`,
        ['.treatyratify auth promote', '.heirpact']);
    }
    return R(`🕊️🔏🏅 *AUTH RANK TRIALS* — ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} · stamps ${n.authentications} · score ${authenticationScore(j, n)} · trials won ${n.authTrialWins}` : 'not a member (.heirpact join)'}\n` +
      AUTH_RANKS.map(([need, label], i) =>
        `${i === n.authRankTier && n.authGuild ? '👉' : '▫️'} ${label} — ${need} stamps${i >= 2 ? ` · trial score ${authTrialScoreFor(i)}+` : ' · stamp-earned'} · fee ${authFeeFor(i)}`).join('\n') +
      `\nStand the next trial: .treatysunset auth trial · promote: .treatyratify auth promote`,
      ['.treatysunset auth trial', '.treatyratify auth']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  return R(`👑🌑🕊️🌇🔏🏅 *TREATY SUNSETS / AUTH RANK TRIALS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · sunsets invoked by you ${n.treatySunsets} · auth guild ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} (score ${authenticationScore(j, n)}, trials won ${n.authTrialWins})` : 'not joined (.heirpact join)'}\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.sunsetAt ? '🌇 SUNSETTING on notice' : treaty.ratified ? 'ratified (both camps must invoke sunset)' : 'provisional (one camp may sunset)'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    `Invoke the sunset (${TREATY_SUNSET_DAYS}-day notice): .treatysunset sunset · auth trial: .treatysunset auth trial · ranks: .treatysunset auth`,
    ['.treatysunset sunset', '.treatysunset auth trial', '.heirpact']);
}, ['sunsetclause', 'authranktrial']);
}
