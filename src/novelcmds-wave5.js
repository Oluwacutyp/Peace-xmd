// Novel wave-5 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): nativewar, raidrole, decree, scarmutation, poisoncraft, petmythic, betrayal, rivalheir.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave5(cmd, deps) {
  const { ANTIDOTE_RECIPES, CITIZEN_TIERS, DAY, DECREES, HIGHER_FACTIONS, HIGHER_REGIONS, IMMORTAL_SECTS, POISON_STRAINS, R, RAID_ROLES, REALMS, RECALL_THRESHOLD, REGIONS, SCAR_MUTATIONS, antidoteResistanceFactor, attributes, bodyPower, capStat, citizenTier, crystalGate, decreeActive, energyWall, ensureJ, ensureNovel, escrowGate, fmt, gainQi, gen4Form, impurityBand, memoryGuard, mythicFusionPower, pactActive, pactKey, pedigreeValue, petServantPower, poisonPotencyFor, poisonResistanceFor, priceGate, raidEnrageHp, recordRegentAction, regentGoverns, riteGate, rivalHeirPower, scarMutationFor, spendEnergy, stoneGate, studChildPower, syncOffspring, tideScarLevel, world } = deps;
// ── Wave 5: wars, enrage, decrees, mutations, poison, mythic, betrayal ─
// Native-sect wars + sealed-bid lots, guild-raid enrage/roles, mayor
// decrees/recall, tide-scar mutations, antidote resistance + poison
// weapons, pet gen4 mythic + stud market, pact betrayal + heart ransom,
// rival heirs + memory theft. All composed into wave 1–4 state: war
// control pays stipends/explore, decrees move service/stipend/salary/
// defense, mutations pay tide damage, resistance blunts antidote and
// poison, vendettas sharpen tree wars, rival heirs contest succession.
// VIP dormant, gear combat-only (wars/raids/theft grade the body).

// ── Native-sect wars + sealed-bid immortal lots ──────────────────────────
// Native sects (wave 4) now war for each other's ground: declare from
// beyond the gate, strike standing in the defender's region, shield it
// as a defender. Control pays: stipend +50%, explore +1 crystal. The
// sealed-bid tier hides every bid until the seller closes — no sniping,
// no increments, reserve or refunds.
const nativeWarHp = sectId =>
  2500 + HIGHER_REGIONS[IMMORTAL_SECTS[sectId].region].danger * 150;
cmd('nativewar', 'Native-sect wars beyond the gate + sealed-bid immortal lots', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const mine = n.immortalSect.id;
  const warOf = sectId => Object.values(w.nativeWars)
    .find(x => x.attacker === sectId || x.defender === sectId);
  if (sub === 'declare') {
    const target = (ctx.args[1] || '').toLowerCase(), s = IMMORTAL_SECTS[target];
    if (!mine) return R('🌌 Native wars are native-sect business. Join beyond the gate: .immortalsect join <id> (standing in their region)');
    if (!s || target === mine)
      return R('Usage: .nativewar declare <' + Object.keys(IMMORTAL_SECTS).filter(x => x !== mine).join('|') + '>');
    if (!n.higherRegion) return R('🌌 Wars are declared beyond the gate. Cross: .higherworld travel ' + IMMORTAL_SECTS[mine].region);
    if (warOf(mine) || warOf(target))
      return R('⚔️ A native war already rages involving one of these sects. Strike/defend: .nativewar strike|defend');
    const key = pactKey(mine, target);
    if (Date.now() - (w.nativeWarAt[key] || 0) < DAY && w.nativeWarAt[key])
      return R('🌌 The higher world keeps one day of peace between native wars. Even immortals let the stairs cool.');
    const hp = nativeWarHp(target);
    w.nativeWars[key] = { attacker: mine, defender: target, hp, maxHp: hp, shield: 0,
      attackers: {}, defenders: {}, names: {}, startedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`🌌⚔️ ${IMMORTAL_SECTS[mine].name} declares native war on ${s.name}`);
    return R(`🌌⚔️ *NATIVE WAR DECLARED — ${IMMORTAL_SECTS[mine].name} marches on ${s.name}* (${HIGHER_REGIONS[s.region].name}, war HP ${hp}).\nAttackers travel there and strike: .higherworld travel ${s.region} → .nativewar strike · defenders shield home ground: .nativewar defend (shield ${Math.ceil(hp * 0.75)} repels). Control pays stipend +50% and explore crystals.`,
      ['.nativewar strike', '.nativewar defend', '.immortalsect']);
  }
  if (sub === 'strike' || sub === 'defend') {
    if (!mine) return R('🌌 Join a native sect first: .immortalsect');
    const war = warOf(mine);
    if (!war) return R('🌌 No native war involves your sect. Declare: .nativewar declare <sect>');
    const attacking = sub === 'strike';
    if (attacking && war.attacker !== mine)
      return R(`⚔️ Your sect defends this war — shield your ground: .nativewar defend`);
    if (!attacking && war.defender !== mine)
      return R(`🛡️ Your sect attacks this war — strike their ground: .nativewar strike`);
    const ground = IMMORTAL_SECTS[war.defender].region;
    if (n.higherRegion !== ground)
      return R(`🌌 This war is fought on ${HIGHER_REGIONS[ground].name}. Stand there: .higherworld travel ${ground} (demands ${REALMS[HIGHER_REGIONS[ground].realm]})`);
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Native-sect wars beyond the gate + sealed-bid immortal lots');
    const power = bodyPower(ctx.u) + petServantPower(j) + n.immortalSect.rank * 60;
    n.immortalSect.merit += 8;
    war.names[ctx.from] = ctx.u.name;
    const settle = (won, text) => {
      for (const id of Object.keys(won ? war.attackers : war.defenders)) {
        const u = ctx.peace.db.users[id]; if (!u) continue;
        const un = ensureNovel(u);
        un.immortalSect.merit += 50; un.fame += 6;
      }
      w.nativeControl[ground] = won ? war.attacker : war.defender;
      w.nativeWarAt[pactKey(war.attacker, war.defender)] = Date.now();
      w.chronicle2.unshift(text);
      delete w.nativeWars[pactKey(war.attacker, war.defender)];
    };
    if (!attacking) {
      war.shield += power;
      war.defenders[ctx.from] = (war.defenders[ctx.from] || 0) + power;
      if (war.shield >= war.maxHp * 0.75) {
        settle(false, `🛡️ ${IMMORTAL_SECTS[war.defender].name} repelled the native war for ${HIGHER_REGIONS[ground].name}`);
        return R(`🛡️🏆 *NATIVE WAR REPELLED — ${IMMORTAL_SECTS[war.defender].name} holds ${HIGHER_REGIONS[ground].name}!* Shield ${war.shield} broke the assault. Defenders: native merit +50, fame +6. Control stays home: stipend +50%, explore +1 crystal there.`,
          ['.immortalsect stipend', '.higherworld explore']);
      }
      return R(`🛡️ You shield ${HIGHER_REGIONS[ground].name}: +${power} shield (${war.shield}/${Math.ceil(war.maxHp * 0.75)} to repel) · native merit +8.`, ['.nativewar defend', '.nativewar']);
    }
    const absorbed = Math.min(war.shield, power);
    war.shield -= absorbed; war.hp -= (power - absorbed);
    war.attackers[ctx.from] = (war.attackers[ctx.from] || 0) + power;
    if (war.hp > 0)
      return R(`⚔️ You strike the ${IMMORTAL_SECTS[war.defender].name} guard: ${power} power${absorbed ? ` (${absorbed} eaten by shield)` : ''} · war HP ${war.hp}/${war.maxHp} · shield ${war.shield} · native merit +8.`, ['.nativewar strike', '.nativewar']);
    settle(true, `🌌⚔️ ${IMMORTAL_SECTS[war.attacker].name} seized ${HIGHER_REGIONS[ground].name} from ${IMMORTAL_SECTS[war.defender].name}`);
    return R(`🌌🏆 *NATIVE GROUND SEIZED — ${IMMORTAL_SECTS[war.attacker].name} takes ${HIGHER_REGIONS[ground].name}!* Attackers: native merit +50, fame +6. Your sect controls the region: stipend +50% (.immortalsect stipend), explore +1 crystal (.higherworld explore).`,
      ['.immortalsect stipend', '.higherworld explore', '.nativewar']);
  }
  // Sealed-bid lots: bids escrowed and hidden; seller close reveals all.
  if (sub === 'sealed' || sub === 'consign' || sub === 'bid' || sub === 'close') {
    const action = sub === 'sealed' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'sealed' ? 2 : 1;
    if (!n.higherRegion)
      return R('🌌🏛️ Sealed bids are opened beyond the ascension gate. Cross: .higherworld travel <region>, then .nativewar sealed');
    const stockOf = (jj, nn) => ({ crystals: nn.beastCrystals, cores: jj.cores, herbs: jj.mats.herbs, ore: jj.mats.ore });
    const move = (jj, nn, kind, delta) => {
      if (kind === 'crystals') nn.beastCrystals += delta;
      else if (kind === 'cores') jj.cores += delta;
      else jj.mats[kind] += delta;
    };
    if (action === 'consign') {
      const kind = (ctx.args[argAt] || '').toLowerCase();
      const qty = parseInt(ctx.args[argAt + 1]) || 0, reserve = parseInt(ctx.args[argAt + 2]) || 0;
      if (!(kind in stockOf(j, n)) || qty <= 0 || reserve < 50)
        return R('Usage: .nativewar sealed consign <crystals|cores|herbs|ore> <qty> <reserveStones≥50> — bids stay sealed until you close');
      if (stockOf(j, n)[kind] < qty) return R(`You hold ${stockOf(j, n)[kind]} ${kind}.`);
      move(j, n, kind, -qty);
      const lot = { id: w.seq++, kind, qty, reserve, seller: ctx.from,
        sellerName: ctx.u.name, bids: {}, region: n.higherRegion, at: Date.now() };
      w.sealedLots.push(lot);
      return R(`🌌🤐 Sealed lot #${lot.id} consigned in ${HIGHER_REGIONS[n.higherRegion].name}: ${qty} ${kind}, reserve ${reserve} stones. Bids are hidden — count only — until you close: .nativewar sealed close ${lot.id}. Bidders: .nativewar sealed bid ${lot.id} <stones>`,
        ['.nativewar sealed']);
    }
    if (action === 'bid') {
      const lot = w.sealedLots.find(x => x.id === parseInt(ctx.args[argAt]));
      const amount = parseInt(ctx.args[argAt + 1]) || 0;
      if (!lot || amount < 10) return R('Usage: .nativewar sealed bid <lot> <stones≥10> — your bid is sealed; nobody sees it but the gate');
      if (lot.seller === ctx.from) return R('No bidding on your own sealed lot. The natives see everything, even sealed.');
      const prev = lot.bids[ctx.from]?.amount || 0;
      if (j.stones + prev < amount) return escrowGate(j, amount - prev, `Sealed bid (escrows ${amount}${prev ? `, ${prev} already sealed` : ''} until close)`, '.nativewar sealed');
      j.stones += prev - amount;
      lot.bids[ctx.from] = { amount, name: ctx.u.name };
      return R(`🌌🤐 Sealed bid locked on lot #${lot.id} (${lot.qty} ${lot.kind}) — ${Object.keys(lot.bids).length} bid(s) sealed, amounts hidden. Seller closes to reveal: .nativewar sealed close ${lot.id}`,
        ['.nativewar sealed']);
    }
    if (action === 'close') {
      const lot = w.sealedLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('Only the seller opens a sealed lot.');
      w.sealedLots = w.sealedLots.filter(x => x !== lot);
      const bids = Object.entries(lot.bids)
        .map(([id, b]) => ({ id, ...b })).sort((a, b) => b.amount - a.amount);
      const reveal = bids.length
        ? bids.map(b => `${b.name} ${b.amount}`).join(' · ') : 'no bids';
      if (!bids.length || bids[0].amount < lot.reserve) {
        for (const b of bids) {
          const u = ctx.peace.db.users[b.id];
          if (u) ensureJ(u).stones += b.amount;
        }
        move(j, n, lot.kind, lot.qty);
        return R(`🌌🤐 Sealed lot #${lot.id} opened: ${reveal}. ${bids.length ? `Top bid under the ${lot.reserve}-stone reserve — every bid refunded` : 'No bids'}; ${lot.qty} ${lot.kind} returned. The gate keeps secrets and refunds.`,
          ['.nativewar sealed']);
      }
      const winner = bids[0];
      // Wave 6: closed sales stay on record for escrow disputes (.heirduel dispute).
      w.sealedClosed[lot.id] = { id: lot.id, kind: lot.kind, qty: lot.qty,
        amount: winner.amount, seller: lot.seller, sellerName: lot.sellerName,
        winner: winner.id, winnerName: winner.name, at: Date.now() };
      for (const b of bids.slice(1)) {
        const u = ctx.peace.db.users[b.id];
        if (u) ensureJ(u).stones += b.amount;
      }
      const fee = Math.round(winner.amount * 0.1), net = winner.amount - fee;
      j.stones += net; n.fame += 4;
      const buyer = ctx.peace.db.users[winner.id];
      if (buyer) move(ensureJ(buyer), ensureNovel(buyer), lot.kind, lot.qty);
      return R(`🌌🔨 *SEALED LOT SOLD* #${lot.id}: ${lot.qty} ${lot.kind} to ${winner.name} — bids revealed: ${reveal}. Winning ${winner.amount} stones · gate fee ${fee} burned · you net ${net} stones · fame +4. Losers refunded whole.`,
        ['.nativewar sealed', '.immortalsect market']);
    }
    return R(`🌌🤐 *SEALED-BID LOTS — ${HIGHER_REGIONS[n.higherRegion].name}* · stones only, bids hidden until close, reserve or refunds, 10% gate fee · you hold ${j.stones} stones\n` +
      (w.sealedLots.length
        ? w.sealedLots.map(l => `#${l.id} ${l.qty} ${l.kind} · reserve ${l.reserve} · ${Object.keys(l.bids).length} sealed bid(s) · seller ${l.sellerName}`).join('\n')
        : 'No sealed lots standing. Open auction lots live at .immortalsect market.') +
      `\nConsign: .nativewar sealed consign crystals 5 200 · bid: .nativewar sealed bid <lot> <stones> · close/reveal: .nativewar sealed close <lot>`,
      ['.nativewar sealed consign crystals 5 200', '.immortalsect market']);
  }
  const wars = Object.values(w.nativeWars);
  return R(`🌌⚔️ *NATIVE-SECT WARS* — yours: ${mine ? IMMORTAL_SECTS[mine].name : 'no native sect (.immortalsect)'} · you stand ${n.higherRegion ? HIGHER_REGIONS[n.higherRegion].name : 'in the lower world'}\n` +
    Object.entries(IMMORTAL_SECTS).map(([id, s]) =>
      `${s.icon} ${s.name} — ${HIGHER_REGIONS[s.region].name}${w.nativeControl[s.region] ? ` · controlled by ${IMMORTAL_SECTS[w.nativeControl[s.region]].name}` : ' · uncontrolled'}`).join('\n') + '\n' +
    (wars.length
      ? wars.map(x => `⚔️ ${IMMORTAL_SECTS[x.attacker].name} vs ${IMMORTAL_SECTS[x.defender].name} · HP ${x.hp}/${x.maxHp} · shield ${x.shield}`).join('\n')
      : 'No native wars raging. Ground is stipend and crystals — take it.') +
    `\nDeclare: .nativewar declare <sect> · strike/defend on defender ground · sealed-bid lots: .nativewar sealed`,
    ['.nativewar sealed', '.immortalsect', '.higherworld']);
}, ['sectwar', 'sealedbid']);

// ── Guild-raid roles + enrage ────────────────────────────────────────────
// Roles are taken inside the live raid (.guildraid strike composes them);
// enrage at 30% boss HP resists damage and mauls strikers unless a
// tactician's marks, a support's shield, or a vanguard answer it.
cmd('raidrole', 'Guild-raid party roles vs boss enrage: vanguard/support/tactician', ctx => {
  const n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (!raid) return R('🏷️ No S-rank raid open. An S-tag leader opens one: .guildraid open — roles are taken inside the party.');
  raid.roles ??= {};
  if (RAID_ROLES[sub]) {
    if (raid.party[ctx.from] === undefined)
      return R('🏷️ Roles are for party members. A-tag or better: .guildraid join first.');
    raid.roles[ctx.from] = sub;
    const [icon, label, desc] = RAID_ROLES[sub];
    return R(`🏷️${icon} *${ctx.u.name} takes the ${label} role* in the S-rank party. ${desc}.\nBoss ${raid.hp}/${raid.maxHp} HP${raid.enraged ? ' · 🔥 ENRAGED' : ` · enrages at ${raidEnrageHp(raid.maxHp)} HP`} · marks ${raid.marks || 0} · shield ${raid.shield || 0}. Strike: .guildraid strike`,
      ['.guildraid strike', '.raidrole']);
  }
  return R(`🏷️🐉 *RAID ROLES / ENRAGE* — boss ${raid.hp}/${raid.maxHp} HP · pool ${fmt(raid.pool)} · ${raid.enraged ? '🔥 ENRAGED: damage resisted 20%, strikers mauled' : `enrages below ${raidEnrageHp(raid.maxHp)} HP (pool +25%)`} · marks ${raid.marks || 0}/5 · party shield ${raid.shield || 0}\n` +
    Object.entries(raid.party).map(([id]) =>
      `${raid.names[id]} — ${raid.roles[id] ? RAID_ROLES[raid.roles[id]][1] : 'no role'} · ${raid.party[id]} contribution`).join('\n') + '\n' +
    Object.entries(RAID_ROLES).map(([id, [icon, label, desc]]) =>
      `${icon} .raidrole ${id} — ${label}: ${desc}`).join('\n') +
    `\nYour tag: ${n.guildTag || 'unassessed'} · strike: .guildraid strike`,
    ['.raidrole vanguard', '.raidrole support', '.raidrole tactician']);
}, ['raidroles', 'enrage']);

// ── Mayor decrees + recall ───────────────────────────────────────────────
// A mayor governs by decree (one live, three days, composed into
// service/stipend/salary/defense) — and citizens answer by recall:
// resident signatures remove the mayor and clear the decree.
cmd('decree', 'Mayor decrees (festival/market/tax/wall-watch) + citizen recall', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const live = decreeActive(w, region);
  if (sub === 'issue') {
    const id = (ctx.args[1] || '').toLowerCase(), d = DECREES[id];
    if (town.mayor !== ctx.from && !regentGoverns(w, region, town, ctx.from))
      return R(`🏛️ Only the mayor of ${REGIONS[region].name} issues decrees${town.mayor ? ` (${town.mayorName})` : ' — and there is none. Stand: .mayor run'} — or the crisis regent (.mayortax regent). Citizens recall: .decree recall`);
    if (!d) return R('Usage: .decree issue <' + Object.keys(DECREES).join('|') + '>');
    if (live) return R(`🏛️ ${DECREES[live.id][1]} already governs ${REGIONS[region].name} until ${new Date(live.until).toDateString()}. Revoke first: .decree revoke`);
    if (n.citizen.pts < 20)
      return riteGate(j, 'Issuing a decree (political capital)', `.decree issue ${id}`, [
        { label: 'citizen points', kind: 'citizen', have: n.citizen.pts, need: 20 }], n);
    n.citizen.pts -= 20;
    recordRegentAction(town, ctx.from, 'decree ' + id, 2000); // wave 10 regent audit
    w.decrees[region] = { id, by: ctx.from, byName: ctx.u.name, until: Date.now() + 3 * DAY };
    w.chronicle2.unshift(`🏛️ Mayor ${ctx.u.name} decreed ${d[1]} in ${REGIONS[region].name}`);
    return R(`🏛️📜 *${d[0]} ${d[1].toUpperCase()} — ${REGIONS[region].name}, three days.* ${d[2]}. Spent 20 citizen points.\nCitizens who hate it recall the mayor: .decree recall (${RECALL_THRESHOLD} resident signatures).`,
      ['.decree', '.settlement serve', '.settlement claim']);
  }
  if (sub === 'revoke') {
    if (town.mayor !== ctx.from) return R('🏛️ Only the mayor revokes a decree. Citizens recall: .decree recall');
    if (!live) return R(`🏛️ No decree governs ${REGIONS[region].name}. Issue: .decree issue <id>`);
    delete w.decrees[region];
    return R(`🏛️📜 ${DECREES[live.id][1]} revoked in ${REGIONS[region].name}. The town breathes at its own pace again.`, ['.decree']);
  }
  if (sub === 'recall') {
    if (!town.mayor) return R(`🏛️ No mayor governs ${REGIONS[region].name} — nobody to recall. Stand: .mayor run`);
    if (town.mayor === ctx.from)
      return R('🏛️ Mayors do not sign their own recall. Govern better, or revoke the decree: .decree revoke');
    if (citizenTier(n.citizen.lifetime) < 1)
      return R('Visitors do not recall mayors. Become a Resident first (20 lifetime citizen pts): .settlement serve');
    let petition = w.recalls[region];
    if (!petition || petition.against !== town.mayor)
      petition = w.recalls[region] = { against: town.mayor, againstName: town.mayorName, signatures: {}, at: Date.now() };
    if (petition.signatures[ctx.from])
      return R(`🗳️ You already signed the recall of ${town.mayorName} (${Object.keys(petition.signatures).length}/${RECALL_THRESHOLD} signatures).`);
    petition.signatures[ctx.from] = ctx.u.name;
    const count = Object.keys(petition.signatures).length;
    if (count < RECALL_THRESHOLD)
      return R(`🗳️📜 *Recall petition against Mayor ${town.mayorName} of ${REGIONS[region].name}: ${count}/${RECALL_THRESHOLD} resident signatures* (${Object.values(petition.signatures).join(' · ')}). One more resident ends the term: .decree recall`,
        ['.decree recall', '.decree']);
    const fallen = town.mayorName, fallenId = town.mayor;
    town.mayor = null; town.mayorName = null; town.termAt = 0; town.salaryAt = 0;
    town.consecutive = 0; town.lastMayor = null; // recall breaks the streak
    delete w.decrees[region]; delete w.recalls[region];
    const fu = ctx.peace.db.users[fallenId];
    if (fu) ensureNovel(fu).fame = Math.max(0, ensureNovel(fu).fame - 5);
    w.chronicle2.unshift(`🏛️ Mayor ${fallen} recalled by the citizens of ${REGIONS[region].name}`);
    return R(`🏛️🗳️ *MAYOR RECALLED — ${fallen} is removed from ${REGIONS[region].name}* (${count} resident signatures: ${Object.values(petition.signatures).join(' · ')}). Decree cleared, fame -5. The settlement chooses again: .mayor run`,
      ['.mayor run', '.settlement']);
  }
  return R(`🏛️📜 *DECREES / RECALL — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none (.mayor run)'} · you are ${CITIZEN_TIERS[citizenTier(n.citizen.lifetime)][0]}\n` +
    (live ? `${DECREES[live.id][0]} In force: *${DECREES[live.id][1]}* until ${new Date(live.until).toDateString()} — ${DECREES[live.id][2]}\n` : 'No decree in force.\n') +
    Object.entries(DECREES).map(([id, [icon, label, desc]]) =>
      `${icon} .decree issue ${id} — ${label}: ${desc}`).join('\n') +
    `\nMayor issues (20 citizen pts, 3 days, one live) · revoke: .decree revoke · citizens recall (${RECALL_THRESHOLD} resident signatures): .decree recall`,
    ['.decree issue festival', '.decree recall', '.mayor']);
}, ['decrees', 'recallmayor']);

// ── Tide-scar mutations ──────────────────────────────────────────────────
// Scarred land mutates its beasts; hunt them and the mutation takes in
// you — level capped by the scar, trait in the body, damage in that
// region's tides/boss waves. Purge it with herbs if it itches.
cmd('scarmutation', 'Tide-scar mutations: hunt mutated beasts, mutate, purge', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region, scar = tideScarLevel(w, region);
  const level = n.scarMutations[region] || 0;
  if (sub === 'hunt' || sub === 'embrace') {
    if (!scar)
      return R(`🌊 ${REGIONS[region].name} carries no tide scar — its beasts are ordinary and so are you. Scars come from repelled tides: .beasttide start → defend. Mutations: .scarmutation`);
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Tide-scar mutations');
    const foe = 300 + scar * 220;
    const mine = Math.round((bodyPower(ctx.u) + petServantPower(j)) * (0.85 + ctx.peace.rng() * 0.3));
    if (mine <= foe) {
      j.injury = (j.injury || 0) + 1; n.impurity = Math.min(150, n.impurity + 10);
      return R(`🌊🧬 *MUTATED BEAST REJECTS YOU* — scar Lv${scar} foe ${foe} vs your body ${mine}. Injury +1, impurity +10 (scar-mud in the meridians). Gear does not mutate. Grow the body, or cleanse the scar: .tideboss cleanse`,
        ['.cultivate', '.tideboss cleanse']);
    }
    n.mutationHunts++;
    n.beastCrystals += scar;
    if (level >= scar) {
      gainQi(ctx.u, 40 * scar);
      return R(`🌊🧬 Mutated beast slain on scar Lv${scar} land: +${scar} beast crystals, +${40 * scar} qi. Your mutation already matches the scar (Lv${level} ${scarMutationFor(level)[1]}) — a deeper scar mutates deeper. Tide damage here +${level * 10}%.`,
        ['.beasttide', '.tideboss summon']);
    }
    const next = level + 1, [, trait, stat] = scarMutationFor(next);
    n.scarMutations[region] = next;
    if (!n.traits.includes(trait)) n.traits.push(trait);
    const got = capStat(j, stat, 2);
    n.fame += 3;
    return R(`🌊🧬 *SCAR MUTATION TAKES — ${trait} (Lv${next})!* The mutated beast's blood rewrites yours on ${REGIONS[region].name} scar Lv${scar} land: ${stat.toUpperCase()} +${got} (capped), +${scar} beast crystals, fame +3.\nTide/boss damage in this region +${next * 10}% (.beasttide defend · .tideboss strike). Deeper scar, deeper mutation. Purge: .scarmutation purge`,
      ['.beasttide defend', '.scarmutation']);
  }
  if (sub === 'purge') {
    if (!level) return R(`🧬 No mutation from ${REGIONS[region].name} in your blood. Hunt scarred beasts: .scarmutation hunt`);
    if (j.mats.herbs < 10 || j.stones < 20)
      return riteGate(j, `Purging the Lv${level} mutation`, '.scarmutation purge', [
        { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 10 },
        { label: 'stones', kind: 'stones', have: j.stones, need: 20 }]);
    j.mats.herbs -= 10; j.stones -= 20;
    n.scarMutations[region] = 0;
    n.traits = n.traits.filter(t => !SCAR_MUTATIONS.some(m => m[1] === t));
    n.impurity = Math.max(0, n.impurity - 20);
    return R(`🪷🧬 Mutation purged — ${REGIONS[region].name} leaves your blood (impurity -20 → ${n.impurity}). The scar remains; the beast in you does not. Hunt again any time: .scarmutation hunt`,
      ['.scarmutation', '.antidote']);
  }
  return R(`🌊🧬 *SCAR MUTATIONS* — mutation hunts ${n.mutationHunts} · impurity ${n.impurity}\n` +
    Object.entries(REGIONS).map(([id, r]) => {
      const s = tideScarLevel(w, id), m = n.scarMutations[id] || 0;
      return `${id === region ? '📍' : '▫️'} ${r.name}: scar Lv${s}${m ? ` · your mutation Lv${m} ${scarMutationFor(m)[1]} (tide damage +${m * 10}%)` : s ? ' · mutated beasts hunt here' : ''}`;
    }).join('\n') + '\n' +
    SCAR_MUTATIONS.map(([lv, trait, stat]) =>
      `Lv${lv} ${trait} (+${stat.toUpperCase()}, scar Lv${lv}+ land)`).join(' · ') +
    `\nHunt/embrace: .scarmutation hunt (20 energy, body vs scar foe) · purge: .scarmutation purge (10 herbs + 20 stones) · scars: .tideboss`,
    ['.scarmutation hunt', '.tideboss', '.beasttide']);
}, ['mutation', 'scarhunt']);

// ── Antidote resistance + poison weapons ─────────────────────────────────
// The body learns each antidote recipe (potency falls to a 40% floor —
// rotate recipes) and that learning blunts poison. Poison is crafted
// from herbs/crystals or extracted from your own impurity, coats a
// weapon for three strikes, and lands as impurity on the target —
// elders may not poison juniors (elder law holds).
cmd('poisoncraft', 'Antidote resistance + poison weapons: extract, brew, coat, strike', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'extract') {
    if (n.impurity < 20)
      return riteGate(j, 'Extracting poison from your own meridians', '.poisoncraft extract', [
        { label: 'impurity', kind: 'impurity', have: n.impurity, need: 20 }], n);
    if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Antidote resistance + poison weapons');
    n.impurity -= 20; n.poisonVials++; n.poisonCrafted++;
    return R(`🧪☠️ You sweat black impurity into a vial: impurity -20 → ${n.impurity}, poison vials ${n.poisonVials} (potency ${poisonPotencyFor(j, n)}). Your poison was always a weapon; now it has a cork. Coat: .poisoncraft coat`,
      ['.poisoncraft coat', '.pillpoison']);
  }
  if (sub === 'brew') {
    if (j.mats.herbs < 8 || n.beastCrystals < 1)
      return riteGate(j, 'Brewing poison (or extract your own impurity: .poisoncraft extract)', '.poisoncraft brew', [
        { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 8 },
        { label: 'beast crystals', kind: 'crystals', have: n.beastCrystals, need: 1 }], n);
    if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Antidote resistance + poison weapons');
    j.mats.herbs -= 8; n.beastCrystals--; n.poisonVials++; n.poisonCrafted++;
    const a = attributes(ctx.u);
    if (a.int >= 15) n.poisonVials++; // a sharp mind stretches the batch
    return R(`🧪☠️ Poison brewed — vials ${n.poisonVials} (potency ${poisonPotencyFor(j, n)}${a.int >= 15 ? ', INT stretched the batch +1 vial' : ''}). Coat a weapon: .poisoncraft coat · antidote resistance blunts it on the target.`,
      ['.poisoncraft coat', '.antidote']);
  }
  if (sub === 'coat') {
    if (!j.weapon) return R('☠️ No weapon to coat. Forge one: .forge weapon — poison needs an edge.');
    if (n.poisonVials < 1) return R('☠️ No poison vials. Extract impurity or brew: .poisoncraft extract|brew');
    // Wave 10 booster variants (.patentterm): a coating carries a
    // named poison strain; variant boosters answer that strain.
    const strain = POISON_STRAINS[(ctx.args[1] || '').toLowerCase()]
      ? (ctx.args[1] || '').toLowerCase() : 'venom';
    n.poisonVials--;
    j.weapon.poison = { charges: 3, power: poisonPotencyFor(j, n), strain };
    return R(`☠️🗡️ *${j.weapon.name} coated* — ${POISON_STRAINS[strain][1]} poison potency ${j.weapon.poison.power}, 3 strikes. Strike a rival: .poisoncraft strike @user (elders may not poison juniors). Vials left ${n.poisonVials}.`,
      ['.poisoncraft strike', '.duel']);
  }
  if (sub === 'strike') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .poisoncraft strike @user — coated weapon required (.poisoncraft coat)');
    if (ctx.mentions[0] === ctx.from) return R('☠️ Poisoning yourself is just impurity with extra steps. Extract it instead: .poisoncraft extract');
    if (!j.weapon?.poison?.charges)
      return R('☠️ Your weapon carries no poison. Coat it: .poisoncraft coat (1 vial, 3 strikes)');
    const tj = ensureJ(target), tn = ensureNovel(target);
    if (j.realm - tj.realm >= 2)
      return R(`⚖️ Elder law: a ${REALMS[j.realm]} does not poison a ${REALMS[tj.realm]} junior. Scheme through proxies (.elderlaw) or pick a peer.`);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Antidote resistance + poison weapons');
    const resist = poisonResistanceFor(tn, j.weapon.poison.strain || 'venom');
    const applied = Math.round(j.weapon.poison.power * (1 - resist));
    j.weapon.poison.charges--;
    if (!j.weapon.poison.charges) delete j.weapon.poison;
    tn.impurity = Math.min(150, tn.impurity + applied);
    if (applied >= 40) tj.injury = (tj.injury || 0) + 1;
    j.chaos = (j.chaos || 0) + 1; j.rep = Math.max(0, j.rep - 1);
    n.poisonStrikes++;
    return R(`☠️🗡️ *POISON STRIKE on ${target.name}* — impurity +${applied} → ${tn.impurity} (${impurityBand(tn.impurity)})${resist ? ` (their antidote resistance/cleansing blunted ${Math.round(resist * 100)}%)` : ''}${applied >= 40 ? ', injury +1' : ''}. Your chaos +1, rep -1. Charges left ${j.weapon.poison?.charges || 0}. Their answer: .antidote use · .pillpoison detox`,
      ['.poisoncraft', '.antidote']);
  }
  const resistRows = Object.entries(ANTIDOTE_RECIPES).map(([id, r]) => {
    const uses = n.antidoteResistance[id] || 0;
    return `${r.name}: used ${uses}× · answers at ${Math.round(antidoteResistanceFactor(uses) * 100)}%`;
  }).join('\n');
  return R(`🧪☠️ *POISON / ANTIDOTE RESISTANCE* — impurity ${n.impurity} (${impurityBand(n.impurity)}) · vials ${n.poisonVials} · potency ${poisonPotencyFor(j, n)} · poison strikes ${n.poisonStrikes}\n` +
    `Weapon: ${j.weapon ? `${j.weapon.name}${j.weapon.poison ? ` ☠️ coated (${j.weapon.poison.power} potency, ${j.weapon.poison.charges} charges)` : ' (uncoated)'}` : 'none (.forge weapon)'}\n` +
    `Your resistance blunts poison on you by ${Math.round(poisonResistanceFor(n) * 100)}%.\n${resistRows}\n` +
    `Resistance falls to a 40% floor per recipe — rotate antidotes to stay potent.\nExtract (20 impurity → vial): .poisoncraft extract · brew (8 herbs + 1 crystal): .poisoncraft brew · coat: .poisoncraft coat · strike: .poisoncraft strike @user`,
    ['.poisoncraft extract', '.poisoncraft coat', '.antidote']);
}, ['poisonweapon', 'antidoteresist']);

// ── Pet gen4 mythic fusion + stud market ─────────────────────────────────
// Two gen3 apexes fuse into a gen4 mythic (both consumed, strongest
// child) — or a gen3 is listed at stud: it stays home, a buyer's gen3
// mates with it, and the gen4 child is weaker than fusion but both
// parents survive. Fusion for power, stud for bloodlines.
cmd('petmythic', 'Pet fourth-generation mythic fusion + stud market (gen3 at stud)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 3);
    if (ready.length < 2)
      return R(`🐾👑 Mythic fusion needs TWO third-generation apex offspring — you have ${ready.length}. Fuse gen2 pairs first: .petfusion fuse <name> · or hire a stud: .petmythic stud`);
    if (n.beastCrystals < 15)
      return crystalGate(j, n, 15, `Mythic fusion`, '.petmythic');
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Mythic';
    n.beastCrystals -= 15;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen4Form(a.lineage, b.lineage);
    const mythic = { name, form, gen: 4, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name], power: mythicFusionPower(a.power, b.power),
      xp: 0, evolutions: 1, branch2: 'mythic' };
    n.offspring.push(mythic); syncOffspring(j, n);
    const got = capStat(j, 'wil', 2);
    n.fame += 10;
    return R(`🐾🌌 *FOURTH-GENERATION MYTHIC FUSION — ${name}, the ${form}!* ${a.name} and ${b.name} are one legend now: power ${mythic.power}, fighting beside you (no party slot). Your WIL +${got} (bond, capped), fame +10.\nList it at stud: .petmythic stud list <stones> · lineage: .petbreed`,
      ['.petmythic', '.petbreed']);
  }
  if (sub === 'stud' || sub === 'list' || sub === 'hire') {
    const action = sub === 'stud' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'stud' ? 2 : 1;
    if (action === 'list') {
      const price = parseInt(ctx.args[argAt]) || 0;
      const idx = parseInt(ctx.args[argAt + 1]);
      const o = Number.isInteger(idx) && n.offspring[idx - 1] ? n.offspring[idx - 1]
        : n.offspring.filter(x => x.gen >= 3).at(-1);
      if (!o || o.gen < 3)
        return R('🐾 Only third-generation apex (or mythic) offspring stand at stud. Fuse: .petfusion fuse <name>');
      if (price < 100) return R('Usage: .petmythic stud list <stones≥100> [offspring#] — apex blood does not rent cheap');
      if (w.studLots.some(l => l.seller === ctx.from && l.stud.name === o.name))
        return R(`🐾 ${o.name} already stands at stud. Hire it out or close: .petmythic stud close <lot>`);
      const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name, price,
        stud: { name: o.name, form: o.form, gen: o.gen, lineage: o.lineage, power: o.power },
        at: Date.now() };
      w.studLots.push(lot);
      return R(`🐾🏛️ Stud lot #${lot.id}: *${o.name}* (${o.form}, gen ${o.gen}, power ${o.power}, pedigree value ${pedigreeValue(o)}) stands at stud for ${price} stones — it stays at your side; buyers mate their gen3 with it. Hire: .petmythic stud hire ${lot.id}`,
        ['.petmythic stud']);
    }
    if (action === 'hire') {
      const lot = w.studLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot) return R('Usage: .petmythic stud hire <lot> — see studs: .petmythic stud');
      if (lot.seller === ctx.from) return R('🐾 Your own stud needs no hiring — fuse your apexes: .petmythic fuse <name>, or close the lot: .petmythic stud close ' + lot.id);
      const mate = n.offspring.filter(o => o.gen === 3).at(-1);
      if (!mate)
        return R('🐾 Stud breeding needs your own third-generation apex to mate. Fuse gen2 pairs: .petfusion fuse <name>');
      if (j.stones < lot.price)
        return stoneGate(j, lot.price, `Stud lot #${lot.id}`, `.petmythic stud hire ${lot.id}`);
      j.stones -= lot.price;
      const seller = ctx.peace.db.users[lot.seller];
      if (seller) {
        ensureJ(seller).stones += Math.round(lot.price * 0.9);
        ensureNovel(seller).studAt = Date.now();
      }
      w.studLots = w.studLots.filter(x => x !== lot);
      const form = gen4Form(mate.lineage, lot.stud.lineage);
      const child = { name: `${mate.name}×${lot.stud.name}`, form, gen: 4,
        lineage: `${mate.lineage}+${lot.stud.lineage}`,
        parents: [mate.name, lot.stud.name],
        power: studChildPower(mate.power, lot.stud.power),
        xp: 0, evolutions: 0, branch2: 'mythic' };
      n.offspring.push(child); syncOffspring(j, n);
      n.fame += 5;
      return R(`🐾🌌 *STUD BREEDING — a fourth-generation mythic is born: ${child.name}, the ${form}!* Power ${child.power} (stud-bred: both parents survive, weaker than fusion's ${mythicFusionPower(mate.power, lot.stud.power)}). Paid ${lot.price} stones (seller nets ${Math.round(lot.price * 0.9)}), fame +5. It fights beside you now.`,
        ['.petbreed', '.petmythic']);
    }
    if (action === 'close') {
      const lot = w.studLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('Only the owner closes a stud lot.');
      w.studLots = w.studLots.filter(x => x !== lot);
      return R(`🐾 Stud lot #${lot.id} closed — ${lot.stud.name} rests.`);
    }
    return R(`🐾🏛️ *STUD MARKET* — gen3+ at stud, child gen4 mythic, 10% fee · you hold ${j.stones} stones\n` +
      (w.studLots.length
        ? w.studLots.map(l => `#${l.id} ${l.stud.name} — ${l.stud.form} · gen ${l.stud.gen} · power ${l.stud.power} · ${l.price} stones · owner ${l.sellerName}`).join('\n')
        : 'No studs standing. Apex owners list first and rent the bloodline.') +
      `\nList yours: .petmythic stud list <stones> · hire (your gen3 mates): .petmythic stud hire <lot> · close: .petmythic stud close <lot>\nSelling outright is the breeding market: .petfusion market`,
      ['.petmythic stud list 800', '.petfusion market']);
  }
  const gen3 = n.offspring.filter(o => o.gen === 3).length;
  return R(`🐾🌌 *MYTHIC FUSION / STUD MARKET* — beast crystals ${n.beastCrystals} · gen3 apex ${gen3} (fusion needs 2 + 15 crystals) · offspring ${n.offspring.length}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · ${o.lineage} · power ${o.power}`).join('\n')
      : 'No offspring. The line starts at .petbreed breed <name>.') +
    `\nFuse mythic: .petmythic fuse <name> · stud market: .petmythic stud · apex fusion: .petfusion`,
    ['.petmythic fuse Mythic', '.petmythic stud', '.petfusion']);
}, ['mythicfusion', 'studmarket']);

// ── Pact betrayal + tree-heart ransom ────────────────────────────────────
// Pacts (wave 4) can be betrayed: seize the tribute, eat the rep/chaos,
// and hand the betrayed faction a vendetta (tree wars +15%, peace
// cooldown waived). A stolen tree-heart can be ransomed back to its
// planter — stones for roots, 10% burned to the roots.
cmd('betrayal', 'Pact betrayal (seize tribute, earn a vendetta) + tree-heart ransom', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const factionName = id => HIGHER_FACTIONS[id] ? HIGHER_FACTIONS[id][1] : id;
  if (sub === 'betray') {
    if (!n.higher.faction) return R('👑 Betrayal is higher-faction business. Pledge first: .higherfaction pledge <id>');
    const other = (ctx.args[1] || '').toLowerCase();
    const pact = pactActive(w, n.higher.faction, other);
    if (!pact)
      return R(`🤝 No live pact with ${other || 'that faction'} to betray. Pacts: .factionpact — betrayal needs trust first.`);
    const loot = pact.tribute > 0 ? pact.tribute : 100;
    delete w.pacts[pactKey(n.higher.faction, other)];
    j.stones += loot;
    j.rep = Math.max(0, j.rep - 5); j.chaos = (j.chaos || 0) + 3;
    n.higher.merit = Math.max(0, n.higher.merit - 30);
    n.fame += 4; n.pactBetrayals++;
    w.vendettas[`${other}->${n.higher.faction}`] =
      { until: Date.now() + 7 * DAY, by: ctx.from, byName: ctx.u.name };
    w.chronicle2.unshift(`🌑 ${ctx.u.name} betrayed the ${pact.type} between ${factionName(n.higher.faction)} and ${factionName(other)}`);
    return R(`🌑🤝 *PACT BETRAYED — ${factionName(n.higher.faction)} breaks its ${pact.type} with ${factionName(other)}!* Seized ${loot} stones of tribute, fame +4 (infamy travels), rep -5, chaos +3, faction merit -30.\n⚔️ ${factionName(other)} holds a *vendetta* for 7 days: their tree-war blows against you land +15% and the peace cooldown is waived (.factionwar). Betrayals: ${n.pactBetrayals}.`,
      ['.factionwar', '.factionpact']);
  }
  if (sub === 'ransom') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'demand') {
      const stones = parseInt(ctx.args[2]) || 0;
      const holding = n.stolenHeart
        || (j.soulbound?.name === 'Stolen Spirit Tree Heart'
          ? { region: j.region, planter: null, planterName: 'its planter' } : null);
      if (!holding)
        return R('🌑💚 You hold no stolen tree-heart to ransom. Steal one: .factionpact steal (Lv3+ tree, rival faction)');
      if (stones < 50) return R('Usage: .betrayal ransom demand <stones≥50> — hearts are not ransomed cheap');
      w.heartRansoms[ctx.from] = { stones, region: holding.region,
        planter: holding.planter, planterName: holding.planterName,
        holderName: ctx.u.name, at: Date.now() };
      return R(`🌑💚 *HEART RANSOM DEMANDED — ${stones} stones* for the ${REGIONS[holding.region].name} tree-heart, payable by ${holding.planterName}. Planter pays: .betrayal ransom pay (10% burns to the roots). Release the demand: .betrayal ransom release`,
        ['.betrayal ransom pay', '.spirittree']);
    }
    if (action === 'pay') {
      const entry = Object.entries(w.heartRansoms)
        .find(([, r]) => r.planter === ctx.from)
        || (ctx.mentions[0] && w.heartRansoms[ctx.mentions[0]]
          ? [ctx.mentions[0], w.heartRansoms[ctx.mentions[0]]] : null);
      if (!entry)
        return R('🌑💚 No heart ransom waits on you. A thief demands first: .betrayal ransom demand <stones> (after .factionpact steal)');
      const [holderId, ransom] = entry;
      // Wave 6 heart insurance still standing covers part of the ransom.
      const pol = n.heartInsurance;
      const covered = pol && pol.region === ransom.region && pol.until > Date.now()
        ? Math.min(pol.cover, ransom.stones) : 0;
      if (j.stones < ransom.stones - covered)
        return priceGate(j, ransom.stones - covered,
          `Heart ransom (${ransom.stones} demanded${covered ? `, insurance covers ${covered}` : ''})`,
          '.betrayal ransom pay',
          'The thief holds your tree-heart until paid — or war for the tree instead: .factionwar declare.');
      j.stones -= ransom.stones - covered;
      if (covered) { n.heartInsurance = null; n.insurancePayouts++; } // wave 7 fraud evidence
      const net = Math.round(ransom.stones * 0.9);
      const holder = ctx.peace.db.users[holderId];
      if (holder) {
        ensureJ(holder).stones += net;
        const hn = ensureNovel(holder);
        hn.stolenHearts = Math.max(0, hn.stolenHearts - 1);
        hn.stolenHeart = null; hn.heartRansoms++;
        if (ensureJ(holder).soulbound?.name === 'Stolen Spirit Tree Heart')
          ensureJ(holder).soulbound = null;
      }
      const tree = w.trees[ransom.region];
      if (tree) { tree.artifactClaimed = false; tree.health = Math.min(100, tree.health + 10); }
      delete w.heartRansoms[holderId];
      n.fame += 2;
      w.chronicle2.unshift(`🌑💚 ${ctx.u.name} ransomed the ${REGIONS[ransom.region].name} tree-heart from ${ransom.holderName}`);
      return R(`🌑💚 *HEART RANSOMED — the ${REGIONS[ransom.region].name} tree-heart returns to its roots!* Paid ${ransom.stones} stones${covered ? ` (heart insurance covered ${covered})` : ''} (${ransom.holderName} nets ${net}, 10% burned to the roots), fame +2. Claim it as planter: .spirittree artifact`,
        ['.spirittree artifact', '.factionwar']);
    }
    if (action === 'release') {
      if (!w.heartRansoms[ctx.from]) return R('🌑 No ransom demand of yours stands.');
      delete w.heartRansoms[ctx.from];
      return R('🌑💚 Ransom demand released. The stolen heart stays soulbound to you — for now.');
    }
    return R('Usage: .betrayal ransom demand <stones> · .betrayal ransom pay · .betrayal ransom release');
  }
  const pacts = Object.values(w.pacts).filter(p => p.until > Date.now());
  const vendettas = Object.entries(w.vendettas).filter(([, v]) => v.until > Date.now());
  const ransoms = Object.values(w.heartRansoms);
  return R(`🌑 *PACT BETRAYAL / HEART RANSOM* — yours: ${n.higher.faction ? factionName(n.higher.faction) : 'unpledged (.higherfaction)'} · betrayals ${n.pactBetrayals} · stolen hearts ${n.stolenHearts}\n` +
    (pacts.length
      ? pacts.map(p => `${p.type === 'alliance' ? '⚔️' : '🕊️'} ${factionName(p.a)} ⚭ ${factionName(p.b)} — ${p.type}${p.tribute ? ` · tribute ${p.tribute} stones to seize` : ''}`).join('\n')
      : 'No live pacts. Trust first, betrayal second: .factionpact') + '\n' +
    (vendettas.length
      ? vendettas.map(([k]) => { const [a, b] = k.split('->');
          return `⚔️ Vendetta: ${factionName(a)} → ${factionName(b)} (tree wars +15%, cooldown waived)`; }).join('\n') + '\n'
      : '') +
    (ransoms.length
      ? ransoms.map(r => `💚 Ransom: ${r.holderName} holds the ${REGIONS[r.region].name} heart for ${r.stones} stones (planter ${r.planterName})`).join('\n') + '\n'
      : '') +
    `Betray: .betrayal betray <faction> · ransom a stolen heart: .betrayal ransom demand <stones> · planter pays: .betrayal ransom pay`,
    ['.factionpact', '.factionwar']);
}, ['pactbetrayal', 'heartransom']);

// ── Rival heirs + memory theft ───────────────────────────────────────────
// Succession is contested: name a rival heir and defeat them in life,
// or they halve the legacy and thin the talent at reincarnation
// (.reincarnate claim composes it) — and a beaten rival steals your
// memories. Memories can also be stolen outright from the reborn:
// will/perception/comprehension guard them, never gear.
cmd('rivalheir', 'Rival heirs contest succession + memory theft from the reborn', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'name' || sub === 'raise') {
    const name = ctx.args.slice(1).join(' ');
    if (!n.heir)
      return R('👑 Name your heir first — a rival contests a succession that exists: .reincarnate heir <name> (Foundation+)');
    if (!name) return R('Usage: .rivalheir name <rival name>');
    n.rivalHeir = { name, defeated: false, wins: 0, at: Date.now() };
    return R(`👑⚔️ *Rival heir raised: ${name}* contests ${n.heir.name}'s succession (rival power ${rivalHeirPower(n)} — it grows on your fame and legacy).\nDefeat them in life: .rivalheir challenge — or at reincarnation they halve the legacy and thin the talent. A rival who beats you steals memories.`,
      ['.rivalheir challenge', '.reincarnate']);
  }
  if (sub === 'challenge' || sub === 'duel') {
    const rival = n.rivalHeir;
    if (!rival) return R('👑 No rival heir contests your line. Raise one: .rivalheir name <name> (heir named first)');
    if (rival.defeated)
      return R(`👑 ${rival.name} already submitted — succession is proven (+5 legacy at reincarnation). A new generation raises a new rival.`);
    if (!spendEnergy(j, 25)) return energyWall(ctx, j, 25, 'Rival heirs contest succession + memory theft from the rebor');
    const foe = rivalHeirPower(n);
    const mine = Math.round((bodyPower(ctx.u) + petServantPower(j)
      + n.pastLife.fragments * 40 + n.legacyPts * 5) * (0.9 + ctx.peace.rng() * 0.2));
    if (mine <= foe) {
      rival.wins++;
      j.injury = (j.injury || 0) + 1;
      let stolen = '';
      if (n.pastLife.stage > 0) {
        n.pastLife.stage--; n.pastLife.fragments = Math.max(0, n.pastLife.fragments - 1);
        n.memoriesStolen++;
        stolen = ` They steal a past-life memory as they leave (stage → ${n.pastLife.stage}).`;
      }
      const docked = Math.min(n.legacyPts, 3); n.legacyPts -= docked;
      return R(`👑💀 *RIVAL HEIR PREVAILS — ${rival.name}* (${foe}) throws your body (${mine}) back. Injury +1, legacy -${docked}.${stolen} They grow stronger (+100 power per win). Grow, remember (.pastlife remember), challenge again.`,
        ['.rivalheir challenge', '.pastlife remember', '.cultivate']);
    }
    rival.defeated = true;
    n.legacyPts += 8; n.fame += 6;
    if (!n.titles.includes('Succession Proven')) n.titles.push('Succession Proven');
    return R(`👑🏆 *RIVAL HEIR DEFEATED — ${rival.name} kneels to ${n.heir?.name || 'the heir'}!* Your body ${mine} vs rival ${foe}. Legacy +8 (${n.legacyPts}), fame +6, title *Succession Proven*, +5 legacy at reincarnation. The line passes uncontested.`,
      ['.reincarnate', '.pastlife']);
  }
  if (sub === 'steal') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .rivalheir steal @user — steal a past-life memory from the reborn');
    if (ctx.mentions[0] === ctx.from) return R('🕊️ Your own memories are already yours. Remember them: .pastlife remember');
    const tj = ensureJ(target), tn = ensureNovel(target);
    if (tn.reincarnations < 1 || tn.pastLife.fragments < 1)
      return R(`🕊️ ${target.name} carries no past-life fragments to steal (generation ${tn.generation}). Memories are stolen from the reborn who remembered: .pastlife`);
    if (j.realm - tj.realm >= 2)
      return R(`⚖️ Elder law: a ${REALMS[j.realm]} does not strip a ${REALMS[tj.realm]} junior's memories. Pick a peer.`);
    if (Date.now() - n.memoryTheftAt < DAY && n.memoryTheftAt)
      return R('🌑 The dead remember your last theft. One memory theft per day, thief.');
    if (!spendEnergy(j, 25)) return energyWall(ctx, j, 25, 'Rival heirs contest succession + memory theft from the rebor');
    n.memoryTheftAt = Date.now();
    const guard = memoryGuard(tj, tn);
    const mine = Math.round(memoryGuard(j, n) * (0.85 + ctx.peace.rng() * 0.3));
    if (mine <= guard) {
      j.injury = (j.injury || 0) + 1; j.rep = Math.max(0, j.rep - 3);
      return R(`🕊️💀 *MEMORY THEFT FAILED* — ${target.name}'s guard (${guard}: will/perception/comprehension/fragments) throws your mind (${mine}) out. Injury +1, rep -3. Gear does not pick memories. Grow WIL/PER: .enlighten · .pastlife remember`,
        ['.enlighten', '.pastlife remember']);
    }
    tn.pastLife.fragments--; tn.pastLife.stage = Math.max(0, tn.pastLife.stage - 1);
    tn.memoriesStolen++;
    const docked = Math.min(tn.legacyPts, 3); tn.legacyPts -= docked;
    n.pastLife.fragments++; n.legacyPts += 5; n.memoryThefts++;
    n.enlightenment = Math.min(100, n.enlightenment + 5);
    n.fame += 4;
    return R(`🕊️🌑 *MEMORY STOLEN from ${target.name}* — your mind ${mine} vs guard ${guard}. A past-life fragment is yours (fragments ${n.pastLife.fragments}), legacy +5 (${n.legacyPts}), comprehension ${n.enlightenment}%, fame +4. They lose the fragment, a memory stage, and ${docked} legacy. The dead notice.`,
      ['.pastlife', '.rivalheir']);
  }
  const rival = n.rivalHeir;
  return R(`👑⚔️ *RIVAL HEIR / MEMORY THEFT* — generation ${n.generation} · heir ${n.heir ? `*${n.heir.name}*` : 'unnamed (.reincarnate heir <name>)'} · legacy ${n.legacyPts} · fragments ${n.pastLife.fragments} · memories stolen by you ${n.memoryThefts}, from you ${n.memoriesStolen}\n` +
    (rival
      ? `Rival: *${rival.name}* — ${rival.defeated ? 'defeated, succession proven (+5 legacy at reincarnation)' : `power ${rivalHeirPower(n)}, wins ${rival.wins} — undefeated rivals halve legacy and thin talent at reincarnation`}\n`
      : 'No rival heir. Raise one to prove the succession — or live uncontested and unproven.\n') +
    `Name rival: .rivalheir name <name> · challenge: .rivalheir challenge (body + fragments + legacy vs rival power) · steal a memory: .rivalheir steal @reborn (will/perception/comprehension guard)`,
    ['.rivalheir challenge', '.pastlife remember', '.reincarnate']);
}, ['rival', 'memorysteal']);
  return { nativeWarHp };
}
