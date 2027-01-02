// Novel wave-13 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): provenancetrial, dissentoverrule, counterveto, removalbond, playoffrelegation, royaltysuit, syndicatemerger, capstonesynergy, renewalratify.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave13(cmd, deps) {
  const { AUTH_PANEL_APPEAL_APPROVALS, AUTH_PANEL_APPEAL_BOND, AUTH_RANKS, AUTH_TRIAL_PANEL, CAPSTONE_SYNERGY_FACILITIES, CHAIN_CITATION_ROYALTY, COUNTER_VETO_VOTES, DAY, DISSENT_BOND_DISCOUNT, DISSENT_OVERRULE_VOTES, FORGERY_TRIAL_BOND, HALL_CAPSTONE_TIER, HALL_UPGRADES, HEIR_FACTIONS, LEAGUE_DIVISIONS, MASTER_COURSE_HERBS, POISON_STRAINS, R, RAID_CURSES, RAID_ULTIMATES, REGALIA, REGIONS, RELEGATION_PTS, REMOVAL_APPEAL_BOND_MIN, REPRIEVE_PTS, TREATY_RENEWAL_RATIFIED_FINE_PTS, TREATY_RENEWAL_RATIFY_DAYS, ULTIMATE_CHARGE, VARIANT_BOOSTER_MAX, appealBond, auditThresholdFor, authPanelAppealBondFor, authenticationScore, buybackAuctionNet, capstoneCount, chainCitationDiscount, citizenTier, dowryEscrowInterest, energyWall, ensureJ, ensureNovel, escrowGate, fmt, forgeryProven, hallUpgradeTier, leagueDivisionFor, leagueEntryFor, leagueRacePrize, mountRaceSpeed, noteCleansing, poisonResistanceFor, poolSolvencyDividend, poolSolvencyGrade, poolSolvencyObligations, poolSolvencyRatio, precedentBond, raidSynergies, regaliaPower, reinvestmentYield, removalBondReturn, reserveMet, reserveOpening, riteGate, royaltyGate, royaltyPoolCompound, royaltySuitDamages, spendEnergy, syndicateMergerPrice, syndicateWeightFor, treatyFinePts, whistleBounty, world } = deps;
// ── Wave 13: forgery trials, dissent overruling, counter-vetoes, ────────
// removal bonds, relegation, royalty suits, syndicate mergers,
// capstone synergies, renewal ratification. Provenance forgery
// trials + set-escrow reserve auctions, dissent overruling +
// chain-appeal precedent citations, override counter-vetoes +
// triple combos, removal-appeal bonds + ledger whistleblower
// bounties, playoff relegation + dowry escrow interest,
// royalty-audit suits + cross-strain master courses, gen10
// syndicate mergers + buyback auctions, hall capstone synergies +
// solvency dividends, treaty renewal ratification + auth panel
// appeals. All composed into wave 1–12 state: struck provenance
// loses heir power, unmet reserves return sets whole, overruled
// dissents stop discounting appeal bonds, cited chain law
// discounts them further, counter-vetoes re-strike restored curses
// from pick/seal, triple combos ride ultimates, appeal bonds
// return with interest on reseating, whistleblowers are paid from
// the treasury the audit defends, relegation pts drop divisions,
// escrow interest fattens released dowries, royalty suits collect
// audited damages, master courses deepen strain resistance,
// merged syndicates split hires as one, auctioned seats transfer
// their split weight, capstone synergies fatten claim bonds,
// solvency dividends pay contributors from proven surplus,
// ratified renewals fine breaches harder, panel appeals bank the
// trial credit promotion reads. VIP dormant, gear combat-only
// (races/raids/duels grade the body), body levels.

// ── Provenance forgery trials + set-escrow reserve auctions ──────────────
cmd('provenancetrial', 'Regalia provenance forgery trials + set-escrow reserve auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'trial' || sub === 'challenge') {
    const id = ctx.args.map(a => a.toLowerCase()).find(a => REGALIA[a]);
    const holderId = ctx.mentions[0];
    const holder = holderId ? ctx.peace.db.users[holderId] : null;
    if (!id || !holder || holderId === ctx.from)
      return R('Usage: .provenancetrial trial @holder <' + Object.keys(REGALIA).join('|') + '> — bond ' + FORGERY_TRIAL_BOND + ' stones to put a worn piece\'s provenance on trial');
    const hn = ensureNovel(holder), hj = ensureJ(holder);
    if (!hn.regalia.includes(id))
      return R(`👑🏺⚖️ ${holder.name} does not wear the ${REGALIA[id][1]} — no chain to try. Their regalia: ${hn.regalia.map(x => REGALIA[x][1]).join(' · ') || 'none'}`);
    if (j.stones < FORGERY_TRIAL_BOND)
      return escrowGate(j, FORGERY_TRIAL_BOND, `A forgery trial`, '.provenancetrial');
    j.stones -= FORGERY_TRIAL_BOND; n.forgeryTrials++;
    const chain = hn.relicProvenance[id] || [];
    const verified = (hn.provenanceVerified || []).includes(id);
    if (forgeryProven(chain, verified)) {
      hn.provenanceVerified = (hn.provenanceVerified || []).filter(x => x !== id);
      const comp = Math.min(hj.stones, FORGERY_TRIAL_BOND);
      hj.stones -= comp; j.stones += FORGERY_TRIAL_BOND + comp;
      hn.fame = Math.max(0, hn.fame - 5);
      n.forgeryTrialsWon++; n.fame += 5;
      // Wave 14 forgery-trial appeals (.forgeryappeal) answer this.
      w.forgeryVerdicts[`${holderId}:${id}`] = { holder: holderId,
        holderName: holder.name, piece: id, challenger: ctx.from,
        challengerName: ctx.u.name, chain: [...chain], at: Date.now() };
      w.chronicle2.unshift(`👑🏺⚖️ Forged provenance struck: ${holder.name}'s ${REGALIA[id][1]}`);
      return R(`👑🏺⚖️🔨 *PROVENANCE FORGERY PROVEN — ${holder.name}'s ${REGALIA[id][1]} chain (${chain.join(' → ') || 'unrecorded'}) cannot bear scrutiny.* The stamp is struck${verified ? ' and its +10 heir power with it' : ''} (their regalia power now ${regaliaPower(hn)} — duels compose the struck chain), fame -5. ${ctx.u.name} takes the ${FORGERY_TRIAL_BOND}-stone bond back + ${comp} compensation, fame +5. A real chain is earned holder by holder: .relicprovenance stamp ${id}`,
        ['.relicprovenance', '.sectregalia']);
    }
    hj.stones += FORGERY_TRIAL_BOND; hn.fame += 3;
    return R(`👑🏺⚖️✅ *FORGERY TRIAL FAILED — ${holder.name}'s ${REGALIA[id][1]} provenance stands* (${chain.join(' → ')}, verified). The chain is real: heir power keeps its +10 (regalia power ${regaliaPower(hn)}), holder fame +3, and ${ctx.u.name}'s ${FORGERY_TRIAL_BOND}-stone trial bond forfeits to the holder.`,
      ['.relicprovenance']);
  }
  if (sub === 'reserve' || sub === 'auction') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'list' || action === 'sell') {
      const reserve = parseInt(ctx.args[2]) || 0;
      if (n.regalia.length < 2 || reserve < 200)
        return R(`Usage: .provenancetrial reserve list <reserveStones≥200> — escrow your whole worn set (2+ pieces; you wear ${n.regalia.length}) at a reserve the bidding must reach`);
      if (w.relicSetAuctions.some(l => l.seller === ctx.from))
        return R('👑🏺 Your set already stands in escrow. Close it: .relicprovenance set close <lot>');
      const pieces = [...n.regalia];
      const provenance = Object.fromEntries(pieces.map(id =>
        [id, [...(n.relicProvenance[id] || [ctx.u.name])]]));
      n.regalia = [];
      n.provenanceVerified = (n.provenanceVerified || [])
        .filter(id => !pieces.includes(id));
      const lot = { id: w.seq++, pieces, provenance, seller: ctx.from,
        sellerName: ctx.u.name, price: reserveOpening(reserve), reserve,
        bidder: null, bidderName: null, at: Date.now() };
      w.relicSetAuctions.push(lot); n.reserveAuctions++; n.setEscrows++;
      return R(`👑🏺🔨 *SET-ESCROW RESERVE AUCTION #${lot.id} — ${pieces.map(id => REGALIA[id][1]).join(' · ')}* opens at ${lot.price} stones under a ${reserve}-stone reserve (heir power now ${regaliaPower(n)} without the set). Bidding under reserve sells nothing — close refunds the bidder and returns the set whole (.relicprovenance set close composes the reserve). Bid: .relicprovenance set bid ${lot.id} <stones> · seller closes: .relicprovenance set close ${lot.id}`,
        ['.relicprovenance set bid ' + lot.id, '.relicprovenance']);
    }
    return R('Usage: .provenancetrial reserve list <reserve> — then bid/close through the set escrow: .relicprovenance set bid|close <lot>');
  }
  return R(`👑🏺⚖️🔨 *PROVENANCE FORGERY TRIALS / RESERVE AUCTIONS* — trials by you ${n.forgeryTrials} (won ${n.forgeryTrialsWon}) · reserve auctions listed ${n.reserveAuctions} · your regalia power ${regaliaPower(n)}\n` +
    (w.relicSetAuctions.length
      ? w.relicSetAuctions.map(l => `#${l.id} SET ${l.pieces.map(id => REGALIA[id][1]).join(' · ')} · ${l.price} stones${l.reserve ? ` · reserve ${l.reserve}${reserveMet(l) ? ' ✅ met' : ' unmet'}` : ''}${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName}`).join('\n') + '\n'
      : 'No sets in escrow.\n') +
    `Try a chain (bond ${FORGERY_TRIAL_BOND}, short/unstamped chains strike): .provenancetrial trial @holder <piece>\nReserve auction (whole set, unmet reserve returns it): .provenancetrial reserve list <reserve>`,
    ['.provenancetrial reserve list 500', '.relicprovenance']);
}, ['forgerytrial', 'reserveauction']);

// ── Dissent overruling + chain-appeal precedent citations ────────────────
cmd('dissentoverrule', 'Precedent dissent overruling + chain-appeal precedent citations', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'overrule' || sub === 'strike') {
    const lotId = parseInt(ctx.args[1]);
    const ruling = w.arbitrationRulings[lotId];
    if (!ruling?.dissent)
      return R('Usage: .dissentoverrule overrule <lot#> — two eligible voices strike a standing dissent opinion. Dissents: .precedentdissent');
    if (ruling.dissent.overruled)
      return R(`👑⚖️📜🚫 The lot #${lotId} dissent already stands overruled — its appeal-bond discount is dead (.sectregalia appeal composes live dissents only).`);
    if (ruling.dissent.by === ctx.from || ruling.loser === ctx.from || ruling.winner === ctx.from)
      return R('👑⚖️📜 Dissenter and parties do not overrule the dissent. Eligible voices decide.');
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑⚖️📜 Dissent overrulers are native-sect heirs or Resident+ citizens, same as panelists.');
    ruling.dissent.overruleVotes ??= {};
    if (ruling.dissent.overruleVotes[ctx.from])
      return R(`👑⚖️📜 Your overruling voice already stands on lot #${lotId} (${Object.keys(ruling.dissent.overruleVotes).length}/${DISSENT_OVERRULE_VOTES}).`);
    ruling.dissent.overruleVotes[ctx.from] = ctx.u.name;
    const votes = Object.keys(ruling.dissent.overruleVotes).length;
    if (votes < DISSENT_OVERRULE_VOTES)
      return R(`🗳️⚖️📜 *DISSENT OVERRULING VOICE — ${ctx.u.name} moves to strike ${ruling.dissent.name}'s lot #${lotId} dissent* (${votes}/${DISSENT_OVERRULE_VOTES}). One more eligible voice ends its appeal-bond discount: .dissentoverrule overrule ${lotId}`,
        ['.dissentoverrule overrule ' + lotId, '.precedentdissent']);
    ruling.dissent.overruled = true;
    n.dissentsOverruled++; n.fame += 4;
    w.chronicle2.unshift(`👑⚖️📜🚫 Lot #${lotId} dissent overruled`);
    return R(`👑⚖️📜🚫✨ *DISSENT OVERRULED — ${ruling.dissent.name}'s minority opinion on lot #${lotId} is struck from the law* by ${Object.values(ruling.dissent.overruleVotes).join(' and ')}. ${ruling.loserName}'s appeal bond loses its ${DISSENT_BOND_DISCOUNT}-stone dissent discount (.sectregalia appeal composes the struck dissent), overruler fame +4. A dissent persuades, or it falls.`,
      ['.sectregalia appeal ' + lotId, '.precedentdissent']);
  }
  if (sub === 'cite' || sub === 'citation') {
    const lotId = parseInt(ctx.args[1]);
    const precedent = [...w.precedents].reverse().find(x =>
      x.outcome === 'overturned' && !x.overruled && x.chained
      && (!lotId || x.lot === lotId));
    if (!precedent)
      return R('👑⚖️⛓️📜 No overturned chain precedent stands to cite. Chain appeals write it: .precedentdissent chain <lot>');
    // Wave 14 chain-citation royalties (.dissentappeal): citing
    // chain law pays its appellant a royalty into the pool.
    // Wave 15 royalty-pool compounding (.dissentprecedent): a
    // compound-marked pool grows 10% on the citation, paid by the
    // citer on top of the flat royalty.
    const growth = precedent.royaltyCompound
      ? royaltyPoolCompound(precedent.royaltyPool || 0) : 0;
    if (j.stones < CHAIN_CITATION_ROYALTY + growth)
      return royaltyGate(j, CHAIN_CITATION_ROYALTY + growth, `Citing chain law (royalty${growth ? ` incl. ${growth} compounding growth` : ''} to its appellant)`, '.dissentoverrule cite');
    j.stones -= CHAIN_CITATION_ROYALTY + growth;
    precedent.royaltyPool = (precedent.royaltyPool || 0)
      + CHAIN_CITATION_ROYALTY + growth;
    precedent.citations = (precedent.citations || 0) + 1;
    n.chainCitations++; n.precedentCitations++; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️⛓️📜 Chain precedent lot #${precedent.lot} cited by ${ctx.u.name}`);
    return R(`👑⚖️⛓️📜✨ *CHAIN PRECEDENT CITED — ${ctx.u.name} cites the lot #${precedent.lot} chain overturn* (chain depth ${precedent.chain || 0}, citations ${precedent.citations}). Cited chain law discounts the next appeal bond a further 5 stones (a 200 bond now reads ${precedentBond(200, w.precedents)} — .sectregalia appeal composes the citation), fame +2. The chain remembers being heard.`,
      ['.precedentchain', '.dissentoverrule']);
  }
  const dissents = Object.values(w.arbitrationRulings).filter(r => r.dissent);
  const chainLaw = w.precedents.filter(x =>
    x.outcome === 'overturned' && !x.overruled && x.chained);
  return R(`👑⚖️📜🚫⛓️ *DISSENT OVERRULING / CHAIN CITATIONS* — dissents overruled by you ${n.dissentsOverruled} · chain citations ${n.chainCitations} · chain-citation discount standing ${chainCitationDiscount(w.precedents)} stones\n` +
    (dissents.length
      ? dissents.map(r => `📜 Lot #${r.lot} dissent by ${r.dissent.name}${r.dissent.overruled ? ' 🚫 OVERRULED (no discount)' : ` (appeal bond -${DISSENT_BOND_DISCOUNT}) — overrule: .dissentoverrule overrule ${r.lot}`}`).join('\n') + '\n'
      : 'No dissent standing. Minority panelists file them: .precedentdissent dissent <lot>\n') +
    (chainLaw.length
      ? chainLaw.map(x => `⛓️ Chain law lot #${x.lot} (depth ${x.chain || 0}, citations ${x.citations || 0}) — cite: .dissentoverrule cite ${x.lot}`).join('\n') + '\n'
      : 'No chain precedent yet — chain appeals write it (.precedentdissent chain).\n') +
    `Overrule a dissent (${DISSENT_OVERRULE_VOTES} eligible voices): .dissentoverrule overrule <lot> · cite chain law: .dissentoverrule cite [lot]`,
    ['.dissentoverrule cite', '.precedentdissent']);
}, ['dissentstrike', 'chaincite']);

// ── Override counter-vetoes + triple combos ──────────────────────────────
cmd('counterveto', 'Raid override counter-vetoes + triple ultimate combos', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'counter' || sub === 'revoke') {
    if (!raid) return R('🏷️🌕↩️🚫 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️🚫 Counter-vetoes land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️🚫 Only party members counter-veto. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .counterveto counter <' + Object.keys(RAID_CURSES).join('|') + '> — re-veto a curse an override restored');
    if ((raid.lockedCurses || []).includes(id))
      return R(`🏷️🌕↩️🔒 The ${curse[1]} stands LOCKED by counter-override law (.overridelock) — no counter-veto strikes it.`);
    if (!(raid.overriddenCurses || []).includes(id) || (raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕↩️🚫 The ${curse[1]} was not restored by an override — there is nothing to counter. Veto it plainly: .curseveto veto ${id}`);
    raid.counterVetoes ??= {};
    raid.counterVetoes[id] ??= {};
    if (raid.counterVetoes[id][ctx.from])
      return R(`🏷️🌕↩️🚫 Your counter-veto voice already stands on the ${curse[1]} (${Object.keys(raid.counterVetoes[id]).length}/${COUNTER_VETO_VOTES}).`);
    raid.counterVetoes[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.counterVetoes[id]).length;
    if (votes < COUNTER_VETO_VOTES)
      return R(`🗳️🌕↩️🚫 *COUNTER-VETO VOICE — ${ctx.u.name} moves to re-strike the restored ${curse[1]}* (${votes}/${COUNTER_VETO_VOTES}). One more party member answers the override: .counterveto counter ${id}`,
        ['.counterveto counter ' + id, '.curseoverride']);
    raid.vetoedCurses ??= [];
    raid.vetoedCurses.push(id);
    raid.counterVetoedCurses ??= []; // wave 14 (.counteroverride)
    if (!raid.counterVetoedCurses.includes(id)) raid.counterVetoedCurses.push(id);
    raid.overriddenCurses = raid.overriddenCurses.filter(c => c !== id);
    delete raid.counterVetoes[id];
    let fallen = 0;
    for (const [member, pick] of Object.entries(raid.cursePicks || {}))
      if (pick === id) { delete raid.cursePicks[member]; fallen++; }
    n.counterVetoes++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️🚫 Counter-veto: the ${curse[1]} re-struck`);
    return R(`🏷️🌕↩️🚫✨ *OVERRIDE COUNTER-VETOED — the ${curse[1]} is struck from the pick phase again!* ${COUNTER_VETO_VOTES} party voices answered the override${fallen ? `; ${fallen} standing pick${fallen === 1 ? '' : 's'} for it fall` : ''}. It cannot be picked (.cursefusion pick) or sealed (.raiddraft curse composes the re-struck list), counter-vetoer fame +2. Veto, override, counter — the party argues in law.`,
      ['.cursefusion pick', '.raiddraft']);
  }
  if (sub === 'triple' || sub === 'prime') {
    if (!raid) return R('🏷️🌟🎼🎼 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟🎼🎼 Only party members prime triple combos. Join: .guildraid join');
    if (!raid.ultimateCombo)
      return R('🏷️🌟🎼🎼 A triple combo stands behind a primed combo. Prime the second kind first: .curseoverride combo <kind>');
    const id = (ctx.args[1] || '').toLowerCase(), ult = RAID_ULTIMATES[id];
    if (!ult) return R('Usage: .counterveto triple <' + Object.keys(RAID_ULTIMATES).join('|') + '> — prime a third synergy kind behind the combo (+10% more)\n' +
      Object.entries(RAID_ULTIMATES).map(([k, [icon, label, syn]]) => `${icon} ${k} — ${label} (${syn} synergy)`).join('\n'));
    if (raid.ultimateCombo.ultId === id)
      return R(`🏷️🌟🎼🎼 ${ult[1]} already rides as the combo — the triple is a THIRD kind.`);
    if ((raid.bannedUltimates || []).includes(id))
      return R(`🏷️🌟🎼🎼🚫 ${ult[1]} was banned in the draft ban phase (.raidbanphase) — a banned kind primes no triple.`);
    const synergies = raidSynergies(raid.roles || {}).map(([s]) => s);
    if (!synergies.includes(ult[2]))
      return R(`🏷️🌟🎼🎼 A ${ult[1]} triple needs the ${ult[2]} synergy live (roles: ${Object.values(raid.roles || {}).join(', ') || 'none'}). Compose roles first: .raidrole`);
    if (raid.tripleCombo)
      return R(`🏷️🌟🎼🎼 The ${raid.tripleCombo.label} triple already stands primed by ${raid.tripleCombo.byName}. Unleash it: .raiddraft ultimate`);
    raid.tripleCombo = { ultId: id, label: ult[1], synergy: ult[2],
      by: ctx.from, byName: ctx.u.name, at: Date.now() };
    return R(`🏷️🌟🎼🎼✨ *TRIPLE COMBO PRIMED — ${ult[0]} ${ult[1]}* stands third behind the ${raid.ultimateCombo.label} combo (+10% more, stacking with combo and fusion — .raiddraft ultimate composes all three). Charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}: synergy strikes charge it (.guildraid strike), then unleash.`,
      ['.raiddraft ultimate', '.guildraid strike']);
  }
  return R(`🏷️🌕↩️🚫🌟🎼🎼 *COUNTER-VETOES / TRIPLE COMBOS* — counter-vetoes by you ${n.counterVetoes} · triple combos unleashed ${n.tripleCombos}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · override-restored ${(raid.overriddenCurses || []).join(', ') || 'none'} · combo ${raid.ultimateCombo ? raid.ultimateCombo.label + ' primed' : 'none'} · triple ${raid.tripleCombo ? raid.tripleCombo.label + ' primed' : 'none'} · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Counter an override (${COUNTER_VETO_VOTES} party voices re-veto): .counterveto counter <id>\nPrime a triple (behind a combo, +10%): .counterveto triple <${Object.keys(RAID_ULTIMATES).join('|')}> · unleash: .raiddraft ultimate`,
    ['.counterveto triple spearheadpierce', '.curseoverride']);
}, ['revokeoverride', 'triplecombo']);

// ── Removal-appeal bonds + ledger whistleblower bounties ─────────────────
cmd('removalbond', 'Regent removal-appeal bonds + audit-ledger whistleblower bounties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'bond' || sub === 'post') {
    const removal = town.lastRegentRemoval;
    const amount = parseInt(ctx.args[1]) || 0;
    if (!removal?.appealed || removal.regent !== ctx.from)
      return R('🏛️👑⚖️💎 Only a removed regent with a standing removal appeal bonds it. File first: .regentappeal appeal');
    if (removal.bond)
      return R(`🏛️👑⚖️💎 Your appeal bond already stands (${removal.bond} stones, returns ${removalBondReturn(removal.bond)} on reseating). Citizens decide: .regentappeal support`);
    if (amount < REMOVAL_APPEAL_BOND_MIN)
      return R(`Usage: .removalbond bond <stones≥${REMOVAL_APPEAL_BOND_MIN}> — escrow stones behind your removal appeal; reseating returns bond +10%`);
    if (j.stones < amount)
      return escrowGate(j, amount, `Appeal bond`, '.removalbond');
    j.stones -= amount; removal.bond = amount; n.removalBonds++;
    return R(`🏛️👑⚖️💎✨ *REMOVAL APPEAL BOND POSTED — ${ctx.u.name} escrows ${amount} stones behind the appeal* of the ${removal.reason} removal. Reseating returns ${removalBondReturn(amount)} (bond +10% — .regentappeal support composes the bond); the town sees a regent who stakes stones on their own name. Citizens: .regentappeal support`,
      ['.regentappeal support', '.regentappeal ledger']);
  }
  if (sub === 'whistle' || sub === 'blow') {
    if (citizenTier(n.citizen.lifetime) < 1)
      return R('Visitors do not blow town whistles. Become a Resident first: .settlement serve');
    if (!town.ledgerPublic)
      return R(`🏛️👑📖🔔 The ${REGIONS[region].name} ledger stands closed — no public books, no whistle. A Resident publishes: .regentappeal ledger publish`);
    const total = (town.regentLedger || []).reduce((sum, x) => sum + x.amount, 0);
    const threshold = auditThresholdFor(town);
    if (total <= threshold)
      return R(`🏛️👑📖🔔 The public ledger reads ${fmt(total)}, under the ${fmt(threshold)} audit line — nothing to blow the whistle on. Read it: .regentappeal ledger`);
    if (town.whistleRegentSince === town.regentSince && (town.whistleTotal || 0) >= total)
      return R(`🏛️👑📖🔔 The whistle already blew on this ledger (${town.whistleblower}, bounty paid). Audit it home: .regentaudit audit`);
    const bounty = whistleBounty(total, threshold);
    const paid = Math.min(bounty, Math.max(0, treasury.balance));
    treasury.balance -= paid;
    ctx.u.wallet += paid;
    town.whistleRegentSince = town.regentSince;
    town.whistleTotal = total; town.whistleblower = ctx.u.name;
    town.whistleblowerId = ctx.from; // wave 14 protection (.bondforfeit)
    n.whistleBounties++; n.fame += 5; n.citizen.pts += 5; n.citizen.lifetime += 5;
    w.chronicle2.unshift(`🏛️👑📖🔔 Whistleblower bounty paid in ${REGIONS[region].name}`);
    return R(`🏛️👑📖🔔✨ *WHISTLEBLOWER BOUNTY — ${ctx.u.name} calls out the ${REGIONS[region].name} public ledger:* ${fmt(total)} of regent business over the ${fmt(threshold)} audit line. The treasury pays a ${fmt(paid)} bounty (10% of the excess; treasury left ${fmt(treasury.balance)}), fame +5, citizen pts +5. The audit still claws the regent back: .regentaudit audit composes the blown whistle's ledger.`,
      ['.regentaudit audit', '.regentappeal ledger']);
  }
  const removal = town.lastRegentRemoval;
  const total = (town.regentLedger || []).reduce((sum, x) => sum + x.amount, 0);
  return R(`🏛️👑⚖️💎📖🔔 *REMOVAL BONDS / WHISTLEBLOWER BOUNTIES — ${REGIONS[region].name}* · regent ${town.regent ? `*${town.regentName}*` : 'none'} · ledger ${town.ledgerPublic ? 'PUBLIC' : 'closed'} (${fmt(total)} over a ${fmt(auditThresholdFor(town))} line) · treasury ${fmt(treasury.balance)} · bonds posted by you ${n.removalBonds} · bounties taken ${n.whistleBounties}\n` +
    (removal
      ? `⚖️ Removal: ${removal.regentName} by ${removal.reason}${removal.appealed ? ` · appeal stands${removal.bond ? ` · bond ${removal.bond} (returns ${removalBondReturn(removal.bond)})` : ` · bond it: .removalbond bond <stones>`}` : ' · appeal: .regentappeal appeal'}\n`
      : 'No removal on record.\n') +
    `Bond your appeal (≥${REMOVAL_APPEAL_BOND_MIN}, +10% back on reseating): .removalbond bond <stones>\nBlow the whistle (public ledger over the line, 10% of excess): .removalbond whistle`,
    ['.removalbond whistle', '.regentappeal ledger']);
}, ['appealbond', 'whistleblower']);

// ── Playoff relegation + dowry escrow interest ───────────────────────────
cmd('playoffrelegation', 'Stable league playoff relegation + dowry escrow interest', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const playoff = w.relegationPlayoff;
  const myMount = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j))[0];
  if (sub === 'join' || sub === 'enter') {
    const mount = myMount();
    if (!mount) return R('🐎⬇️ No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    if (playoff.entries[ctx.from])
      return R(`🐎⬇️ Already entered in the relegation playoff (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool} stones). Race it: .playoffrelegation race`);
    const entry = leagueEntryFor(n.leaguePts);
    const division = LEAGUE_DIVISIONS[leagueDivisionFor(n.leaguePts)][1];
    if (j.stones < entry)
      return escrowGate(j, entry, `Relegation entry (${division})`, '.playoffrelegation');
    j.stones -= entry; playoff.pool += entry;
    playoff.entries[ctx.from] = { name: ctx.u.name, mountName: mount.name,
      division, entry, pts: n.leaguePts, at: Date.now() };
    return R(`🐎⬇️ *RELEGATION PLAYOFF ENTRY — ${ctx.u.name} on ${mount.name}* (speed ${mountRaceSpeed(mount, j)}, ${division}, ${n.leaguePts} league pts) enters relegation playoff ${playoff.season} for ${entry} escrowed stones (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool}). The slowest rider loses ${RELEGATION_PTS} league pts — relegation pace (.leaguedivision composes the pts); the winner takes the pool. Any entrant starts: .playoffrelegation race`,
      ['.playoffrelegation race', '.leaguedivision']);
  }
  if (sub === 'race' || sub === 'run') {
    const ids = Object.keys(playoff.entries).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2)
      return R(`🐎⬇️ A relegation playoff needs two riders (entered ${ids.length}). Riders join: .playoffrelegation join`);
    if (!playoff.entries[ctx.from])
      return R('🐎⬇️ Only entered riders start the relegation playoff. Join: .playoffrelegation join');
    const rows = ids.map(id => {
      const u = ctx.peace.db.users[id], uj = ensureJ(u), un = ensureNovel(u);
      const mount = un.offspring.filter(o => o.mount)
        .sort((a, b) => mountRaceSpeed(b, uj) - mountRaceSpeed(a, uj))[0];
      return { id, name: playoff.entries[id].name, mount,
        speed: mount ? Math.round(mountRaceSpeed(mount, uj) * (0.9 + ctx.peace.rng() * 0.2)) : 0 };
    }).sort((a, b) => b.speed - a.speed);
    const winner = rows[0], loser = rows.at(-1);
    const wn = ensureNovel(ctx.peace.db.users[winner.id]);
    const ln = ensureNovel(ctx.peace.db.users[loser.id]);
    const loserBefore = LEAGUE_DIVISIONS[leagueDivisionFor(ln.leaguePts)][1];
    const prize = leagueRacePrize(playoff.pool);
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      un.relegationRaces++; un.leagueRaces++; un.mountRaces++;
    }
    wn.leaguePts += 1; wn.leagueWins++; wn.mountRaceWins++; wn.fame += 6;
    ensureJ(ctx.peace.db.users[winner.id]).stones += prize;
    ln.leaguePts = Math.max(0, ln.leaguePts - RELEGATION_PTS);
    const loserAfter = LEAGUE_DIVISIONS[leagueDivisionFor(ln.leaguePts)][1];
    const relegated = loserAfter !== loserBefore;
    if (relegated) { ln.relegations++; ln.fame = Math.max(0, ln.fame - 3);
      ln.reprievePending = REPRIEVE_PTS; // wave 14 reprieves (.reprieve)
      w.lastRelegation = { id: loser.id, name: loser.name,
        pts: REPRIEVE_PTS, season: playoff.season, at: Date.now() }; }
    const season = playoff.season;
    playoff.entries = {}; playoff.pool = 0; playoff.season++;
    w.chronicle2.unshift(`🐎⬇️ ${loser.name} relegated in playoff ${season}`);
    return R(`🐎⬇️🏁 *RELEGATION PLAYOFF ${season} — ${winner.name}${winner.mount ? `'s ${winner.mount.name}` : ''} escapes; ${loser.name} trails the field!*\n${rows.map((r, i) => `${i + 1}. ${r.name} — speed ${r.speed}`).join('\n')}\nWinner prize ${prize} stones (90% pool), league pts +1, fame +6. ${loser.name} league pts -${RELEGATION_PTS} (now ${ln.leaguePts})${relegated ? ` — *RELEGATED: ${loserBefore} → ${loserAfter}* (entry now ${leagueEntryFor(ln.leaguePts)} stones — .stableleague join composes the dropped division)` : ` (${loserAfter} holds)`}. Relegation playoff ${playoff.season} entries open: .playoffrelegation join`,
      ['.playoffrelegation join', '.leagueplayoff join']);
  }
  if (sub === 'dowry' || sub === 'interest') {
    const mine = w.dowryEscrows[ctx.from];
    const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
    const line = esc => esc
      ? `🔒 ${esc.amount} stones escrowed by ${esc.fromHouse} for ${esc.toHouse} · interest accrued ${dowryEscrowInterest(esc.amount, esc.at)} stones (1%/day, cap 10% — release pays ${esc.amount + dowryEscrowInterest(esc.amount, esc.at)} into the dowry total household training reads)`
      : null;
    return R(`🧎💍💰📈 *DOWRY ESCROW INTEREST* — escrowed dowries earn 1% a day held, capped 10%, paid on release (.leagueplayoff dowry release composes the interest).\n` +
      ([line(mine), line(waiting)].filter(Boolean).join('\n') || 'No dowry escrow touches your house. Escrow one: .leagueplayoff dowry escrow <stones>') +
      `\nSpouse releases: .leagueplayoff dowry release · train on the fattened dowry: .mountrace household train`,
      ['.leagueplayoff dowry release', '.mountrace household train']);
  }
  const division = leagueDivisionFor(n.leaguePts);
  return R(`🐎⬇️🧎💍💰📈 *RELEGATION PLAYOFFS / DOWRY INTEREST* — relegation playoff ${playoff.season} · pool ${playoff.pool} stones · riders ${Object.keys(playoff.entries).length} · your ${n.leaguePts} league pts (*${LEAGUE_DIVISIONS[division][1]}*, entry ${leagueEntryFor(n.leaguePts)}, slowest loses ${RELEGATION_PTS} pts) · relegation races ${n.relegationRaces} (relegated ${n.relegations})\n` +
    (Object.values(playoff.entries).length
      ? Object.values(playoff.entries).map(e => `🐎 ${e.name} on ${e.mountName} (${e.division})`).join('\n') + '\n'
      : 'No riders entered this relegation playoff.\n') +
    `Enter: .playoffrelegation join · race: .playoffrelegation race\nDowry interest accrued: .playoffrelegation dowry (1%/day in escrow, paid on .leagueplayoff dowry release)`,
    ['.playoffrelegation join', '.playoffrelegation dowry', '.leagueplayoff']);
}, ['relegationplayoff', 'dowryinterest']);

// ── Royalty-audit suits + cross-strain master courses ────────────────────
cmd('royaltysuit', 'Patent royalty-audit suits + cross-strain master courses', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'suit' || sub === 'sue') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.royaltyAudits?.[ctx.from]);
    if (!patent)
      return R('Usage: .royaltysuit suit <patent name> — a royalty-audited licensee sues the holder for double the audited rebate. Audit first: .royaltyaudit audit <patent>');
    const rebate = patent.royaltyAudits?.[ctx.from];
    if (!rebate)
      return R(`☠️📜⚖️ No royalty audit of *${patent.name}* stands in your name — suits follow audits. Audit the ledger first: .royaltyaudit audit ${patent.name}`);
    patent.royaltySuits ??= {};
    if (patent.royaltySuits[ctx.from])
      return R(`☠️📜⚖️ Your royalty suit under *${patent.name}* already settled (${patent.royaltySuits[ctx.from]} stones damages). The ledger and the court both balance now.`);
    const damages = royaltySuitDamages(rebate);
    patent.royaltySuits[ctx.from] = damages;
    const holder = ctx.peace.db.users[patent.owner];
    const paid = holder ? Math.min(ensureJ(holder).stones, damages) : 0;
    if (holder) ensureJ(holder).stones -= paid;
    j.stones += paid;
    n.royaltySuits++; n.fame += 4;
    w.chronicle2.unshift(`☠️📜⚖️ Royalty suit settled under ${patent.name}`);
    return R(`☠️📜⚖️✨ *ROYALTY-AUDIT SUIT SETTLED — ${patent.name}*: the audited ${rebate}-stone rebate proves the ledger, and the court awards ${ctx.u.name} ${paid} stones damages (double the rebate) from ${patent.ownerName}, fame +4. Compulsory licenses stay royalty-free in the furnace (.antidote brew composes the license); holders who pad royalties pay twice.`,
      ['.royaltyaudit', '.patentcompulsory']);
  }
  if (sub === 'master' || sub === 'course') {
    const strain = (ctx.args[1] || '').toLowerCase(), variant = POISON_STRAINS[strain];
    if (!variant)
      return R('Usage: .royaltysuit master <' + Object.keys(POISON_STRAINS).join('|') + '> — a master course crowns a completed variant course in that strain');
    if (!n.vaccine.level)
      return R('💉🧬👑 Master courses crown a started vaccine course. Vaccinate first: .patentsuit vaccine');
    n.vaccine.variants ??= {}; n.vaccine.masters ??= {};
    if (n.vaccine.masters[strain])
      return R(`💉🧬👑 ${variant[1]} mastery already stands. Resistance vs strain ${Math.round(poisonResistanceFor(n, strain) * 100)}%.`);
    if ((n.vaccine.variants[strain] || 0) < VARIANT_BOOSTER_MAX)
      return R(`💉🧬👑 A ${variant[1]} master course needs its variant course COMPLETED (${n.vaccine.variants[strain] || 0}/${VARIANT_BOOSTER_MAX}). Deepen it: .patentterm booster ${strain} · cross-school it: .royaltyaudit course ${strain}`);
    if (j.mats.herbs < MASTER_COURSE_HERBS)
      return riteGate(j, `A ${variant[1]} master course`, `.royaltysuit master ${strain}`, [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: MASTER_COURSE_HERBS }], n);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'The master course');
    j.mats.herbs -= MASTER_COURSE_HERBS;
    n.vaccine.masters[strain] = true;
    n.impurity = Math.min(150, n.impurity + 5);
    n.masterCourses++;
    const cleansed = noteCleansing(n);
    return R(`💉🧬👑✨ *CROSS-STRAIN MASTER COURSE — ${variant[1]} mastery sealed* (impurity +5 → ${n.impurity}). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (mastery +3% — .poisoncraft strike composes the mastered strain). The course that taught other strains now teaches the body itself.${cleansed}`,
      ['.royaltysuit', '.poisoncraft']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜⚖️💉🧬👑 *ROYALTY SUITS / MASTER COURSES* — suits won by you ${n.royaltySuits} · master courses ${n.masterCourses} · vaccine Lv${n.vaccine.level}/3\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · royalties ${pt.royalties || 0}${pt.royaltyAudits?.[ctx.from] ? ` · your audit rebate ${pt.royaltyAudits[ctx.from]}${pt.royaltySuits?.[ctx.from] ? ' · suit settled' : ` · sue for ${royaltySuitDamages(pt.royaltyAudits[ctx.from])}: .royaltysuit suit ${pt.name}`}` : ''}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    Object.entries(POISON_STRAINS).map(([id, [icon, label]]) =>
      `${icon} ${id} ${label} — variant ${(n.vaccine.variants?.[id] || 0)}/${VARIANT_BOOSTER_MAX}${n.vaccine.masters?.[id] ? ' 👑 mastered' : ''} · resistance vs strain ${Math.round(poisonResistanceFor(n, id) * 100)}%`).join('\n') +
    `\nSue on an audit (double the rebate): .royaltysuit suit <patent>\nMaster a completed strain (${MASTER_COURSE_HERBS} herbs, +3% resistance): .royaltysuit master <strain>`,
    ['.royaltysuit suit', '.royaltyaudit']);
}, ['royaltydamages', 'mastercourse']);

// ── Gen10 syndicate mergers + buyback auctions ───────────────────────────
cmd('syndicatemerger', 'Pet gen10 syndicate mergers + shareholder buyback auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'merge' || sub === 'merger') {
    const a = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    const b = w.studSyndicates.find(x => x.id === parseInt(ctx.args[2]));
    if (!a || !b || a === b)
      return R('Usage: .syndicatemerger merge <lotA> <lotB> — fold two of your gen10 syndicates into one. Syndicates: .gen10syndicate');
    if (a.owner !== ctx.from || b.owner !== ctx.from)
      return R('🐾🤝🔀 Only the owner of BOTH gen10 lots merges them. List your blood: .gen10syndicate list <stones>');
    if (!(a.gen10 || a.stud.gen === 10) || !(b.gen10 || b.stud.gen === 10))
      return R('🐾🤝🔀 Mergers fold gen10 origin-void syndicates. Lower blood pools through .petsource syndicate.');
    const membersBefore = Object.keys(a.members).length;
    for (const [id, name] of Object.entries(b.members)) a.members[id] ??= name;
    a.dividendPool = (a.dividendPool || 0) + (b.dividendPool || 0);
    a.hires = (a.hires || 0) + (b.hires || 0);
    a.price = syndicateMergerPrice(a.price, b.price);
    a.reinvested ??= {};
    for (const [id, amt] of Object.entries(b.reinvested || {}))
      a.reinvested[id] = (a.reinvested[id] || 0) + amt;
    if (b.stud.power > a.stud.power) a.stud = b.stud;
    a.mergedFrom = [...(a.mergedFrom || []), b.id];
    w.studSyndicates = w.studSyndicates.filter(x => x !== b);
    n.syndicateMergers++; n.fame += 6;
    w.chronicle2.unshift(`🐾🤝🔀 Gen10 syndicates merged into lot #${a.id}`);
    return R(`🐾🤝🔀✨ *GEN10 SYNDICATE MERGER — lot #${b.id} folds into lot #${a.id} (${a.stud.name})!* ${Object.keys(a.members).length} shareholders (was ${membersBefore}), dividend pool ${a.dividendPool}, hires ${a.hires}, hire price ${a.price} stones — every later hire splits across the merged seats and weights (.gen10syndicate hire composes the union), fame +6. Two circles, one bloodline.`,
      ['.gen10syndicate', '.syndicatemerger']);
  }
  if (sub === 'auction' || sub === 'buyback') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'list' || action === 'sell') {
      const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[2]));
      const reserve = parseInt(ctx.args[3]) || 0;
      if (!lot || reserve < 100)
        return R('Usage: .syndicatemerger auction list <syndicateLot#> <reserveStones≥100> — auction your shareholder seat to a non-member');
      if (!lot.members[ctx.from])
        return R(`🐾💎🔨 You hold no seat in syndicate #${lot.id} to auction. Buy in: .gen10syndicate join ${lot.id}`);
      if (lot.owner === ctx.from)
        return R('🐾💎🔨 The syndicate owner does not auction the founding seat — close the lot: .petsource syndicate close ' + lot.id);
      if (w.buybackAuctions.some(x => x.lotId === lot.id && x.seller === ctx.from))
        return R('🐾💎🔨 Your seat already stands at auction. Close it: .syndicatemerger auction close <auction#>');
      const auction = { id: w.seq++, lotId: lot.id, seller: ctx.from,
        sellerName: ctx.u.name, reserve, price: reserve,
        bidder: null, bidderName: null, at: Date.now() };
      w.buybackAuctions.push(auction); n.buybackAuctions++;
      return R(`🐾💎🔨 *BUYBACK AUCTION #${auction.id} — ${ctx.u.name}'s seat in syndicate #${lot.id} (${lot.stud.name})* stands at a ${reserve}-stone reserve (weight ×${syndicateWeightFor(lot, ctx.from)}, dividend pool ${lot.dividendPool || 0}). Non-members bid escrowed stones: .syndicatemerger auction bid ${auction.id} <stones> · seller closes: .syndicatemerger auction close ${auction.id}. The seat and its hire-split weight transfer whole.`,
        ['.syndicatemerger auction bid ' + auction.id, '.gen10syndicate']);
    }
    if (action === 'bid') {
      const auction = w.buybackAuctions.find(x => x.id === parseInt(ctx.args[2]));
      const amount = parseInt(ctx.args[3]) || 0;
      if (!auction || !amount)
        return R('Usage: .syndicatemerger auction bid <auction#> <stones> — auctions: .syndicatemerger');
      const lot = w.studSyndicates.find(x => x.id === auction.lotId);
      if (!lot) return R('🐾💎🔨 That syndicate no longer stands — the auction is void.');
      if (auction.seller === ctx.from) return R('🐾💎🔨 No bidding on your own seat.');
      if (lot.members[ctx.from])
        return R(`🐾💎🔨 You already hold a seat in syndicate #${lot.id} — a second seat splits no deeper.`);
      const min = auction.bidder ? Math.ceil(auction.price * 1.1) : auction.reserve;
      if (amount < min) return R(`Minimum bid ${min} stones (10% increments over reserve).`);
      if (j.stones < amount) return escrowGate(j, amount, `syndicatemerger bid (escrows ${amount} while you lead)`, '.syndicatemerger');
      if (auction.bidder) {
        const prev = ctx.peace.db.users[auction.bidder];
        if (prev) ensureJ(prev).stones += auction.price;
      }
      j.stones -= amount; auction.price = amount;
      auction.bidder = ctx.from; auction.bidderName = ctx.u.name;
      return R(`🐾💎🔨 Leading buyback auction #${auction.id} (seat in syndicate #${lot.id}, ${lot.stud.name}) at ${amount} stones, escrowed. Seller closes: .syndicatemerger auction close ${auction.id}`,
        ['.syndicatemerger']);
    }
    if (action === 'close') {
      const auction = w.buybackAuctions.find(x => x.id === parseInt(ctx.args[2]));
      if (!auction || auction.seller !== ctx.from)
        return R('🐾💎🔨 Only the seat seller closes a buyback auction. Auctions: .syndicatemerger');
      const lot = w.studSyndicates.find(x => x.id === auction.lotId);
      w.buybackAuctions = w.buybackAuctions.filter(x => x !== auction);
      if (!auction.bidder || !lot) {
        if (auction.bidder) {
          const bidder = ctx.peace.db.users[auction.bidder];
          if (bidder) ensureJ(bidder).stones += auction.price;
        }
        return R(`🐾💎🔨 Buyback auction #${auction.id} unsold — ${ctx.u.name} keeps the seat${lot ? ` in syndicate #${lot.id}` : ''}.`);
      }
      const net = buybackAuctionNet(auction.price);
      j.stones += net; n.fame += 4;
      n.syndicateShares = Math.max(0, n.syndicateShares - 1);
      delete lot.members[ctx.from];
      lot.members[auction.bidder] = auction.bidderName;
      if (lot.reinvested?.[ctx.from]) {
        lot.reinvested[auction.bidder] =
          (lot.reinvested[auction.bidder] || 0) + lot.reinvested[ctx.from];
        delete lot.reinvested[ctx.from];
      }
      const buyer = ctx.peace.db.users[auction.bidder];
      if (buyer) { const bn = ensureNovel(buyer); bn.syndicateShares++; bn.fame += 4; }
      w.chronicle2.unshift(`🐾💎🔨 Syndicate seat auctioned to ${auction.bidderName}`);
      return R(`🐾💎🔨✨ *BUYBACK AUCTION SOLD — ${auction.bidderName} takes ${ctx.u.name}'s seat in syndicate #${lot.id} (${lot.stud.name})* for ${auction.price} stones (seller nets ${net}, 5% gate fee). The seat and its ×${syndicateWeightFor(lot, auction.bidder)} hire-split weight transfer whole — later hires split to the new holder (.gen10syndicate hire composes the transferred seat), fame +4 both.`,
        ['.gen10syndicate', '.syndicatemerger']);
    }
    return R('Usage: .syndicatemerger auction list <lot> <reserve> · auction bid <auction#> <stones> · auction close <auction#>');
  }
  const lots = w.studSyndicates.filter(l => l.gen10 || l.stud.gen === 10);
  return R(`🐾🌌🕳️🤝🔀💎🔨 *SYNDICATE MERGERS / BUYBACK AUCTIONS* — mergers by you ${n.syndicateMergers} · seats auctioned ${n.buybackAuctions} · shares held ${n.syndicateShares}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · ${l.price} stones/hire · ${Object.keys(l.members).length} shareholders · pool ${l.dividendPool || 0} · owner ${l.ownerName}${l.mergedFrom ? ` · merged from ${l.mergedFrom.map(x => '#' + x).join(',')}` : ''}`).join('\n') + '\n'
      : 'No gen10 syndicates standing. Pool origin-void blood: .gen10syndicate list <stones>\n') +
    (w.buybackAuctions.length
      ? w.buybackAuctions.map(x => `🔨 Auction #${x.id} seat in syndicate #${x.lotId} · ${x.price} stones${x.bidderName ? ` · leading ${x.bidderName}` : ''} · seller ${x.sellerName} — bid: .syndicatemerger auction bid ${x.id} <stones>`).join('\n') + '\n'
      : '') +
    `Merge two of your gen10 lots: .syndicatemerger merge <lotA> <lotB>\nAuction your seat: .syndicatemerger auction list <lot> <reserve> · bid/close: .syndicatemerger auction bid|close <auction#>`,
    ['.gen10syndicate', '.syndicatemerger auction list']);
}, ['gen10merger', 'buybackauction']);

// ── Hall capstone synergies + solvency dividends ─────────────────────────
cmd('capstonesynergy', 'Hunter guild hall capstone synergies + pool solvency dividends', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'synergy' || sub === 'activate' || sub === 'wake') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼 Capstone synergies are guild work. Join: .hunterguild join');
    const count = capstoneCount(hall);
    if (hall.capstoneSynergy)
      return R(`🎯🏛️👑🎼 The capstone synergy already sings (${count} tier-3 facilities) — claimed hunts bank +5% bond bonus (.vendettaboard claim composes it).`);
    if (count < CAPSTONE_SYNERGY_FACILITIES)
      return R(`🎯🏛️👑🎼 A capstone synergy needs ${CAPSTONE_SYNERGY_FACILITIES} tier-3 capstones singing together (hall wears ${count}). Crown another facility: .hallcapstone capstone <id>`);
    hall.capstoneSynergy = true;
    n.capstoneSynergies++; n.hunterPts += 6; w.hunterGuild.pts += 6;
    w.chronicle2.unshift('🎯🏛️👑🎼 Guild hall capstone synergy awakened');
    return R(`🎯🏛️👑🎼✨ *CAPSTONE SYNERGY — ${count} tier-3 facilities sing together in the Lv${hall.level} guild hall!* Claimed hunts now bank a further +5% bond bonus on top of each capstone's tripled effect (.vendettaboard claim composes the synergy). Hunter standing +6. The hall is more than its rooms.`,
      ['.hallcapstone', '.hunterhall']);
  }
  if (sub === 'dividend' || sub === 'draw') {
    if (!n.hunterGuild) return R('🎯🛡️💎 Solvency dividends are guild work. Join: .hunterguild join');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake)
      return R('🎯🛡️💎 Only pool contributors draw solvency dividends. Fund the pool: .hallpool pool contribute <stones>');
    const filed = pool.solvencyReport;
    if (!filed || filed.grade !== 'sound')
      return R(`🎯🛡️💎 Dividends pay from a SOUND filed solvency report (ratio ≥1.5; filed: ${filed ? `${filed.grade} ${filed.ratio}` : 'none'}). Fund the pool and file: .hallcapstone solvency file`);
    pool.dividendClaims ??= {};
    if (pool.dividendClaims[ctx.from] === filed.at)
      return R('🎯🛡️💎 Your dividend on this solvency report already paid. A fresh sound report opens the next draw: .hallcapstone solvency file');
    const totalStake = Object.values(pool.contributors).reduce((a, b) => a + b, 0);
    const baseDividend = poolSolvencyDividend(pool, w.bounties, stake, totalStake);
    // Wave 15 reinvestment yields (.synergyresonance): a prior
    // reinvestment yields +10% on this dividend, from the pool.
    const yieldBonus = Math.min(Math.max(0, pool.balance - baseDividend),
      reinvestmentYield(baseDividend, pool.reinvestedBy?.[ctx.from] || 0,
        !!pool.yieldCompoundBy?.[ctx.from]));
    const dividend = baseDividend + yieldBonus;
    if (dividend < 1)
      return R(`🎯🛡️💎 The pool surplus over outstanding cover pays no dividend yet (pool ${pool.balance}, cover ${poolSolvencyObligations(w.bounties)}). Fees fatten it: .vendettaboard claim settles pool cover.`);
    pool.dividendClaims[ctx.from] = filed.at;
    pool.balance -= dividend;
    j.stones += dividend;
    if (yieldBonus) n.reinvestmentYields += yieldBonus;
    n.solvencyDividends++; n.hunterPts += 2; w.hunterGuild.pts += 2;
    w.chronicle2.unshift(`🎯🛡️💎 Solvency dividend drawn by ${ctx.u.name}`);
    return R(`🎯🛡️💎✨ *SOLVENCY DIVIDEND — ${ctx.u.name} draws ${dividend} stones* (your ${stake}/${totalStake} stake share of a quarter of the surplus the sound report proved; pool left ${pool.balance}, ratio still ${poolSolvencyRatio(pool, w.bounties)}). Standing +2. The pool pays its funders only while it can prove it should (.hallpool pool underwrite composes the report).`,
      ['.hallpool', '.hallcapstone solvency']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🛡️💎 *CAPSTONE SYNERGIES / SOLVENCY DIVIDENDS* — hall Lv${hall.level}/5 · capstones worn ${capstoneCount(hall)}/${Object.keys(HALL_UPGRADES).length} · synergy ${hall.capstoneSynergy ? 'SINGING (+5% claim bond bonus)' : 'silent'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)})${pool.solvencyReport ? ` · filed ${pool.solvencyReport.grade}` : ''} · your stake ${pool.contributors?.[ctx.from] || 0} · synergies woken by you ${n.capstoneSynergies} · dividends drawn ${n.solvencyDividends}\n` +
    Object.entries(HALL_UPGRADES).map(([id, [, , icon, label]]) =>
      `${hallUpgradeTier(hall, id) >= HALL_CAPSTONE_TIER ? '👑' : '▫️'} ${icon} ${label} — tier ${hallUpgradeTier(hall, id)}/${HALL_CAPSTONE_TIER}`).join(' · ') +
    `\nWake the synergy (${CAPSTONE_SYNERGY_FACILITIES} capstones): .capstonesynergy synergy · draw a dividend (sound report, contributors): .capstonesynergy dividend`,
    ['.capstonesynergy synergy', '.capstonesynergy dividend', '.hallcapstone']);
}, ['hallsynergy', 'solvencydividend']);

// ── Treaty renewal ratification + auth panel appeals ─────────────────────
cmd('renewalratify', 'Heir-war treaty renewal ratification + authentication panel appeals', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'ratify' || sub === 'vote') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🔄📜 No live treaty to ratify a renewal of. Propose, sign and renew peace first: .heirpact treaty propose → .treatyrenewal renew');
    if (!treaty.renewals)
      return R('👑🌑🕊️🔄📜 This peace was never renewed — renewal ratification ratifies a RENEWAL. Both camps renew first: .treatyrenewal renew');
    if (treaty.renewalRatified)
      return R(`👑🌑🕊️🔄📜 The renewal already stands ratified (breaches fine ${treatyFinePts(treaty)} camp pts until ${new Date(treaty.until).toDateString()}).`);
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄📜 Renewal ratification is succession-camp business. Join: .heirfaction join true|rival');
    treaty.renewalRatifyVotes ??= {};
    if (treaty.renewalRatifyVotes[n.heirFaction])
      return R(`👑🌑🕊️🔄📜 The ${HEIR_FACTIONS[n.heirFaction][1]} already ratified the renewal (by ${treaty.renewalRatifyVotes[n.heirFaction].name}). The other camp seals it: .renewalratify ratify`);
    treaty.renewalRatifyVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.renewalRatifyVotes);
    if (camps.length < 2)
      return R(`👑🌑🕊️🔄📜🗳️ *RENEWAL RATIFICATION VOTED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} ratifies the renewed peace* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} ratifies to extend it +${TREATY_RENEWAL_RATIFY_DAYS} days and harden the breach fine: .renewalratify ratify`,
        ['.renewalratify ratify', '.treatyrenewal']);
    treaty.renewalRatified = true;
    treaty.until += TREATY_RENEWAL_RATIFY_DAYS * DAY;
    for (const camp of camps) {
      const voter = ctx.peace.db.users[treaty.renewalRatifyVotes[camp].by];
      if (voter) {
        const vn = ensureNovel(voter);
        vn.renewalRatifications++; vn.fame += 4; vn.legacyPts += 2;
      }
    }
    treaty.renewalRatifyVotes = {};
    w.chronicle2.unshift('👑🌑🕊️🔄📜 Heir-war treaty renewal ratified by both camps');
    return R(`👑🌑🕊️🔄📜✨ *TREATY RENEWAL RATIFIED — both camps seal the renewed peace in law!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()} (+${TREATY_RENEWAL_RATIFY_DAYS} days, renewal #${treaty.renewals} ratified), breaches fine ${treatyFinePts(treaty)} camp pts (.treatylaw enforce composes the ratified renewal), ratifiers fame +4 and legacy +2. War stays barred (.heirwar declare composes the sealed peace).`,
      ['.heirpact', '.treatyrenewal']);
  }
  if (sub === 'auth' || sub === 'panel' || sub === 'appeal') {
    const action = sub === 'auth' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'auth' ? 2 : 1;
    if (action === 'appeal' || sub === 'appeal') {
      const rejection = w.authPanelRejections[ctx.from];
      if (!rejection)
        return R('🕊️🔏⚖️↩️ No rejected trial panel stands in your name to appeal. Stand a panel first: .treatyrenewal auth panel');
      if (w.authPanelAppeals[ctx.from])
        return R(`🕊️🔏⚖️↩️ Your panel appeal already stands (${Object.keys(w.authPanelAppeals[ctx.from].votes).length} judges voted). Guild judges: .renewalratify auth judge @you approve|reject`);
      // Wave 14 panel-appeal precedents (.renewalsunset): upheld
      // appeals discount the next candidate's bond.
      const appealBond = authPanelAppealBondFor(w, n.authPrecedentCited);
      n.authPrecedentCited = false;
      if (j.stones < appealBond)
        return escrowGate(j, appealBond, `A panel appeal`, '.renewalratify');
      j.stones -= appealBond;
      w.authPanelAppeals[ctx.from] = { candidate: ctx.from,
        candidateName: ctx.u.name, next: rejection.next,
        bond: appealBond, votes: {}, at: Date.now() };
      n.authPanelAppeals++;
      return R(`🕊️🔏⚖️↩️📜 *AUTH PANEL APPEAL FILED — ${ctx.u.name} appeals the rejected ${AUTH_RANKS[rejection.next][1]} panel* (${rejection.approvals}/${AUTH_TRIAL_PANEL} approvals; appeal bond ${appealBond} escrowed). ${AUTH_PANEL_APPEAL_APPROVALS} guild judges approving banks the trial credit promotion reads and returns the bond: .renewalratify auth judge @${ctx.u.name} approve|reject`,
        ['.renewalratify auth judge approve', '.treatyrenewal auth panel']);
    }
    if (action === 'judge' || action === 'vote') {
      const verdict = ctx.args.map(a => a.toLowerCase())
        .find(a => ['approve', 'reject'].includes(a)) || '';
      const targetId = ctx.mentions[0]
        || Object.keys(w.authPanelAppeals).find(id => id !== ctx.from);
      const appeal = targetId ? w.authPanelAppeals[targetId] : null;
      if (!appeal)
        return R('Usage: .renewalratify auth judge @candidate approve|reject — a rejected candidate appeals first: .renewalratify auth appeal');
      if (!n.authGuild) return R('🕊️🔏⚖️↩️ Panel appeal judges are guild members. Join: .heirpact join');
      if (appeal.candidate === ctx.from)
        return R('🕊️🔏⚖️↩️ Candidates do not judge their own panel appeal.');
      if (!['approve', 'reject'].includes(verdict))
        return R(`Usage: .renewalratify auth judge @${appeal.candidateName} approve|reject`);
      if (appeal.votes[ctx.from])
        return R(`🕊️🔏⚖️↩️ Already judged ${appeal.candidateName}'s panel appeal.`);
      appeal.votes[ctx.from] = verdict;
      const votes = Object.values(appeal.votes);
      const approvals = votes.filter(v => v === 'approve').length;
      const rejects = votes.filter(v => v === 'reject').length;
      const candidate = ctx.peace.db.users[appeal.candidate];
      if (approvals >= AUTH_PANEL_APPEAL_APPROVALS) {
        delete w.authPanelAppeals[appeal.candidate];
        delete w.authPanelRejections[appeal.candidate];
        if (candidate) {
          const cn = ensureNovel(candidate);
          cn.authTrialCredit = appeal.next; cn.authTrialWins++;
          cn.authPanelWins++; cn.fame += 5;
          ensureJ(candidate).stones += appeal.bond;
        }
        // Wave 14: the upheld appeal becomes precedent law.
        w.authPanelPrecedents.push({ candidate: appeal.candidate,
          candidateName: appeal.candidateName, next: appeal.next,
          royaltyPool: 0, at: Date.now() });
        w.chronicle2.unshift(`🕊️🔏⚖️↩️ ${appeal.candidateName} won the ${AUTH_RANKS[appeal.next][1]} panel appeal`);
        return R(`🕊️🔏⚖️↩️🏆 *AUTH PANEL APPEAL UPHELD — ${appeal.candidateName} banks trial credit for ${AUTH_RANKS[appeal.next][1]}* (${approvals} guild judges approve; appeal bond ${appeal.bond} returned, guild score deepens +2 a trial won). Promote when stamps reach ${AUTH_RANKS[appeal.next][0]}: .treatyratify auth promote composes the appealed credit.`,
          ['.treatyratify auth promote', '.heirpact']);
      }
      if (rejects >= AUTH_PANEL_APPEAL_APPROVALS) {
        delete w.authPanelAppeals[appeal.candidate];
        delete w.authPanelRejections[appeal.candidate];
        return R(`🕊️🔏⚖️↩️ *AUTH PANEL APPEAL REJECTED — ${appeal.candidateName} does not take ${AUTH_RANKS[appeal.next][1]}* (${rejects} judges reject; appeal bond ${appeal.bond} forfeits to the guild). The solo trial still stands: .treatysunset auth trial · or deepen stamps and panel again: .treatyrenewal auth panel`,
          ['.treatysunset auth trial', '.treatyrenewal auth panel']);
      }
      return R(`🗳️🔏⚖️↩️ Panel appeal verdict recorded (${verdict}) for ${appeal.candidateName}: ${approvals} approve / ${rejects} reject. Guild judges: .renewalratify auth judge @${appeal.candidateName} approve|reject`,
        ['.renewalratify auth judge approve']);
    }
    return R(`🕊️🔏⚖️↩️ *AUTH PANEL APPEALS* — ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} · stamps ${n.authentications} · score ${authenticationScore(j, n)} · panel appeals filed ${n.authPanelAppeals}` : 'not a member (.heirpact join)'}\nAppeal a rejected panel (bond ${AUTH_PANEL_APPEAL_BOND}): .renewalratify auth appeal · judge an appeal: .renewalratify auth judge @candidate approve|reject (${AUTH_PANEL_APPEAL_APPROVALS} approvals bank trial credit)`,
      ['.renewalratify auth appeal', '.treatyrenewal auth panel']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const appeals = Object.values(w.authPanelAppeals);
  return R(`👑🌑🕊️🔄📜🔏⚖️↩️ *RENEWAL RATIFICATION / PANEL APPEALS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · ratifications by you ${n.renewalRatifications} · auth guild ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} (score ${authenticationScore(j, n)}, panel appeals ${n.authPanelAppeals})` : 'not joined (.heirpact join)'}\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — renewals ${treaty.renewals || 0}${treaty.renewalRatified ? ' 📜 renewal RATIFIED' : treaty.renewals ? ' · renewal unratified — ratify: .renewalratify ratify' : ' · never renewed (.treatyrenewal renew)'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (appeals.length
      ? appeals.map(ap => `⚖️ Panel appeal: ${ap.candidateName} for ${AUTH_RANKS[ap.next][1]} — judge: .renewalratify auth judge @${ap.candidateName} approve|reject`).join('\n') + '\n'
      : '') +
    `Ratify the renewal (both camps, +${TREATY_RENEWAL_RATIFY_DAYS} days, fine ${TREATY_RENEWAL_RATIFIED_FINE_PTS}): .renewalratify ratify · panel appeal: .renewalratify auth appeal`,
    ['.renewalratify ratify', '.renewalratify auth appeal', '.treatyrenewal']);
}, ['ratifyrenewal', 'panelappeal']);
}
