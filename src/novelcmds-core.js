// Novel core command bodies (split from novelsystems.js, audit
// novel command-body split continuation): the first hand-written
// wave — sect exam/disciple/shop, mission hall, enlightenment,
// core falloff, consignment auction, fame/ladders, hunger/moon,
// merit vault, soul hunt, elder law, manuals, blood bank, qi
// stages, pack rules/chess, companions/recipes/knights, death
// odds. Bodies register through the host cmd() so narration/card
// wrapping, census and lazy loading stay exactly as before;
// shared helpers arrive as injected deps (no circular import
// back into the 75k-line monolith). Hand-door tables
// (SECT_SHOP/VAULT/PREY/RECIPES) + coreYield/moonPhase/deathRoll
// are exported for the monolith's door table + re-export.
import { gainQi } from './jianghu.js';
const DAY = 86400e3;
export function deathRoll(rng) {
  const r = rng();
  if (r < 0.70) return 'nothing';
  if (r < 0.90) return 'qi';
  if (r < 0.98) return 'realm';
  return 'cripple';
}
export function coreYield(j, coreRealm, n) {
  const below = Math.max(0, j.realm - coreRealm);
  const falloff = Math.pow(0.1, below); // 90% falloff per realm below yours
  const cap = (j.talent?.name === 'Ancient Bloodline' || j.talent?.name === 'Heavenly Root') ? 0.8 : 0.5;
  return { qi: Math.round(n * 40 * falloff * cap), falloff, cap };
}
export const moonPhase = (at = Date.now()) => {
  const synodic = 29.53 * DAY, known = Date.UTC(2026, 0, 3); // a full moon anchor
  const age = ((at - known) % synodic + synodic) % synodic / DAY;
  return { age, full: age < 1.5 || age > 28, name: age < 1.5 || age > 28 ? '🌕 FULL MOON' : age < 7.4 ? '🌖 Waning' : age < 14.8 ? '🌗 Half' : age < 16.3 ? '🌑 New' : age < 22.1 ? '🌒 Waxing' : '🌔 Near-full' };
};
export const SECT_SHOP = [
  ['outer', 'herbs', 'Spirit Herbs ×5', 40, j => { j.mats.herbs += 5; }],
  ['outer', 'stones', 'Spirit Stones ×10', 60, j => { j.stones += 10; }],
  ['inner', 'pill', 'Breakthrough Pill', 250, j => { j.pills++; }],
  ['inner', 'ore', 'Starfall Ore ×5', 200, j => { j.mats.ore += 5; }],
  ['core', 'core', 'Monster Cores ×25', 600, j => { j.cores += 25; }],
  ['core', 'manual', 'Heaven Manual (qi +400)', 900, (j, u) => gainQi(u, 400)],
];
export const VAULT = [
  ['shield', 'Aegis of the Saved', 10], ['mend', 'Field Mending', 20], ['free', 'Chainbreaker Step', 35],
  ['ward', 'Town Ward Array', 60], ['spare', 'Mercy Palm', 90], ['roar', 'Guardian Roar', 130],
  ['teleport', 'Disciple Rescue Leap', 180], ['scales', 'Dragon Knight Scales', 250],
];
export const RECIPES = {
  fangblade: ['Fang Blade (beast weapon)', 15, j => { j.weapon = { name: 'Fang Blade', power: 140 + j.realm * 40, tier: 3, beast: true }; }],
  scalemail: ['Scale Mail (beast armour)', 15, j => { j.armor = { name: 'Scale Mail', power: 110 + j.realm * 35, tier: 3, beast: true }; }],
  corepill: ['Core Pill ×2', 10, j => { j.pills += 2; }],
};
export const PREY = { wolf: ['str', 'Spirit Wolf'], serpent: ['agi', 'Jade Serpent'], boar: ['vit', 'Ironhide Boar'],
  wraith: ['int', 'Grave Wraith'], fox: ['luck', 'Nine-Tail Fox'], hawk: ['per', 'Storm Hawk'] };
export function registerNovelCore(cmd, deps) {
  const { DAY, R, REALMS, SECTS, attributes, bodyPower, coreGate, doorReply, effectiveBuilding, energyWall, ensureJ, ensureNovel, existingOperative, fmt, gainQi, jPower, riteGate, spendEnergy, stoneGate, waitText, world } = deps;
  // ── Cultivation Online: sect exam, disciple ranks, stipend, rules ───────
  const EXAM_STAGES = [
    ['Jade-Slip Hunt', 'Scattered jade slips across the sect mountain. Perception finds what eyes miss.', 'per'],
    ['Beast-Point Hunt', 'Spirit beasts marked with points. Strength and agility take them clean.', 'str'],
    ['Comprehension Tablet', 'An ancient tablet hums. Sit. Understand. The percentage is your fate.', 'int'],
  ];
  cmd('sectexam', 'Sect disciple exam: jade hunt, beast hunt, comprehension tablet', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (!j.sect) return R('Join a sect first: .sect join <id>, then sit its exam.');
    if (sub === 'start' || !n.exam) {
      if (n.discipleRank && sub !== 'start') return R(`🏯 Disciple rank: *${n.discipleRank}*. Re-sit to raise it: .sectexam start · promote: .disciple promote`);
      n.exam = { stage: 0, score: 0 };
      return R(`🏯 *${SECTS[j.sect].name} DISCIPLE EXAM* — three gates.\n1. ${EXAM_STAGES[0][0]} — ${EXAM_STAGES[0][1]}\nAttempt: .sectexam attempt`, ['.sectexam attempt']);
    }
    if (sub === 'attempt') {
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Sect disciple exam');
      const [label, , attr] = EXAM_STAGES[n.exam.stage];
      const a = attributes(ctx.u);
      const pct = Math.max(5, Math.min(100, Math.round(35 + a[attr] * 1.6 + a.luck * 0.5 + (ctx.peace.rng() - 0.5) * 40)));
      n.exam.score += pct; n.exam.stage++;
      if (n.exam.stage < 3) {
        const [next, desc] = EXAM_STAGES[n.exam.stage];
        return R(`🏯 ${label}: *${pct}%*. Running score ${n.exam.score}.\nNext gate: *${next}* — ${desc}\n.sectexam attempt`, ['.sectexam attempt']);
      }
      const total = n.exam.score; n.exam = null;
      const rank = total >= 240 ? 'Core Disciple' : total >= 170 ? 'Inner Disciple' : total >= 90 ? 'Outer Disciple' : 'Servant Disciple';
      const order = ['Servant Disciple', 'Outer Disciple', 'Inner Disciple', 'Core Disciple'];
      if (!n.discipleRank || order.indexOf(rank) > order.indexOf(n.discipleRank)) n.discipleRank = rank;
      if (!n.sectJoinedAt) n.sectJoinedAt = Date.now();
      j.contribution += Math.round(total / 4); n.fame += Math.round(total / 30);
      return R(`🏯📜 *EXAM COMPLETE* — ${label}: ${pct}% · total ${total}/300\nRank: *${n.discipleRank}* · +${Math.round(total / 4)} contribution · fame +${Math.round(total / 30)}\nCourt shop: .sectshop · missions: .missionhall · stipend: .disciple stipend`,
        ['.sectshop', '.missionhall', '.disciple']);
    }
    return R(`🏯 Exam ${n.exam ? `gate ${n.exam.stage + 1}/3, score ${n.exam.score}` : 'not started'} · rank ${n.discipleRank || 'none'}. .sectexam start|attempt`);
  }, ['exam']);

  cmd('disciple', 'Disciple rank, promotion (realm+contribution+tenure), stipend, rules', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const order = ['Servant Disciple', 'Outer Disciple', 'Inner Disciple', 'Core Disciple', 'Elder'];
    const tenureDays = n.sectJoinedAt ? Math.floor((Date.now() - n.sectJoinedAt) / DAY) : 0;
    if (sub === 'stipend') {
      if (!n.discipleRank) return R('No disciple rank — .sectexam start');
      if (Date.now() - n.stipendAt < 30 * DAY && n.stipendAt) {
        const tier = order.indexOf(n.discipleRank);
        return doorReply(`🏯 *Monthly stipend already drawn* — the sect pays ` +
          `once per 30d, and the next draw opens in ` +
          `${waitText(n.stipendAt + 30 * DAY - Date.now())}. Waiting at ` +
          `${n.discipleRank}: ${20 + tier * 30} spirit stones + ` +
          `${fmt(50000 + tier * 75000)}. Earn meanwhile — missions pay now.`,
          [{ label: '📜 Mission Hall', id: '.missionhall',
             why: 'contracts pay contribution + cash now' },
           { label: '🏯 Sect Shop', id: '.sectshop',
             why: 'spend contribution at your court' },
           { label: '⬆️ Promotion', id: '.disciple promote',
             why: 'higher rank, bigger stipend waiting' }],
          'Stipend cooling — applied at once');
      }
      n.stipendAt = Date.now();
      const tier = order.indexOf(n.discipleRank);
      const stones = 20 + tier * 30, cash = 50000 + tier * 75000;
      j.stones += stones; ctx.u.wallet += cash;
      return R(`🏯 Monthly stipend (${n.discipleRank}): +${stones} spirit stones, +${fmt(cash)}. The sect feeds its own.`, ['.sectshop', '.missionhall']);
    }
    if (sub === 'promote') {
      const cur = order.indexOf(n.discipleRank || 'Servant Disciple');
      if (cur >= order.length - 1) return R('👑 Elder. The sect bows to you now.');
      const needRealm = cur, needContrib = [0, 150, 500, 1000, 2500][cur + 1], needTenure = [0, 0, 1, 3, 7][cur + 1];
      if (j.realm < needRealm || j.contribution < needContrib || tenureDays < needTenure) {
        const dist = `realm ${REALMS[needRealm]} (you ${REALMS[j.realm]}${j.realm < needRealm ? `, ${needRealm - j.realm} realm${needRealm - j.realm === 1 ? '' : 's'} to climb` : ''}), tenure ${needTenure}d (you ${tenureDays}d${tenureDays < needTenure ? `, ${needTenure - tenureDays}d to serve` : ''}) — all three, no shortcuts, no gear`;
        if (j.contribution < needContrib) return riteGate(j, `Promotion to ${order[cur + 1]} (${dist})`,
          '.disciple promote', [{ label: 'contribution', kind: 'contribution', have: j.contribution, need: needContrib }], n);
        return R(`Promotion to *${order[cur + 1]}* — contribution ${needContrib} met (${j.contribution}); ${dist}. Cultivate: .cultivate · errands: .sect errand`,
          ['.cultivate', '.sect errand']);
      }
      n.discipleRank = order[cur + 1]; n.fame += 10;
      return R(`🏯⬆️ *${n.discipleRank}!* New court of the sect shop unlocked. Fame +10.`, ['.sectshop', '.disciple stipend']);
    }
    if (sub === 'rules') return R(`📜 *SECT RULE BOOK*\n1. No striking juniors two realms below you (elder law, .elderlaw).\n2. Mission hall contracts are binding — abandonment costs contribution.\n3. Library manuals return in 7 days.\n4. Duels at dawn, never at dinner.\nPunishment: contribution docked, stipend withheld, rank review.`);
    return R(`🏯 *DISCIPLE* — ${n.discipleRank || 'unranked (.sectexam start)'} · sect ${j.sect ? SECTS[j.sect].name : 'none'}\nContribution ${j.contribution} · tenure ${tenureDays}d · realm ${REALMS[j.realm]}\n.disciple promote · .disciple stipend · .disciple rules · .sectshop`,
      ['.disciple promote', '.disciple stipend', '.sectshop']);
  });

  // ── Court-tiered sect shop (contribution currency) ───────────────────────
  cmd('sectshop', 'Sect court shop: spend contribution, courts unlock by rank', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const order = ['Servant Disciple', 'Outer Disciple', 'Inner Disciple', 'Core Disciple', 'Elder'];
    const myTier = Math.max(0, order.indexOf(n.discipleRank || 'Servant Disciple'));
    const courtTier = { outer: 1, inner: 2, core: 3 };
    if (sub === 'buy') {
      const item = SECT_SHOP.find(x => x[1] === (ctx.args[1] || '').toLowerCase());
      if (!item) return R('Usage: .sectshop buy <' + SECT_SHOP.map(x => x[1]).join('|') + '>');
      if (myTier < courtTier[item[0]]) return R(`🔒 ${item[0]} court is above your rank (${n.discipleRank || 'unranked'}). .disciple promote`);
      if (j.contribution < item[3]) return riteGate(j, `${item[2]} from the ${item[0]} court`, `.sectshop buy ${item[1]}`, [
        { label: 'contribution', kind: 'contribution', have: j.contribution, need: item[3] }], n);
      j.contribution -= item[3]; item[4](j, ctx.u);
      return R(`🏯🛒 ${item[2]} claimed from the ${item[0]} court for ${item[3]} contribution. Left ${j.contribution}.`, ['.sectshop']);
    }
    return R(`🏯 *SECT COURT SHOP* — contribution ${j.contribution} · rank ${n.discipleRank || 'unranked'}\n` +
      SECT_SHOP.map(([court, id, label, cost]) =>
        `${myTier >= courtTier[court] ? '▫️' : '🔒'} [${court} court] .sectshop buy ${id} — ${label} · ${cost}`).join('\n'),
      ['.sectshop buy herbs', '.missionhall']);
  });

  // ── Mission hall: player-posted jobs, escrow, binding contracts ──────────
  cmd('missionhall', 'Mission hall: player jobs with escrow + contribution', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'post') {
      const pay = parseInt(ctx.args[1]) || 0, title = ctx.args.slice(2).join(' ');
      if (pay < 10000 || !title) return R('Usage: .missionhall post <pay≥10000> <job title> — cash escrowed until done');
      if (ctx.u.wallet < pay) return R(`Wallet ${fmt(ctx.u.wallet)} cannot escrow ${fmt(pay)}.`);
      ctx.u.wallet -= pay;
      const m = { id: w.seq++, title, pay, poster: ctx.from, posterName: ctx.u.name, taker: null, at: Date.now() };
      w.missions.push(m);
      return R(`📋 Mission #${m.id} posted: *${title}* — ${fmt(pay)} escrowed. Takers: .missionhall take ${m.id}`, ['.missionhall']);
    }
    if (sub === 'take') {
      const m = w.missions.find(x => x.id === parseInt(ctx.args[1]));
      if (!m) return R('No such mission. .missionhall');
      if (m.poster === ctx.from) return R('Your own mission. Let another disciple earn it.');
      if (m.taker) return R(`Mission #${m.id} already taken.`);
      m.taker = ctx.from;
      return R(`📋 Mission #${m.id} accepted: *${m.title}* (${fmt(m.pay)}). Binding contract — finish: .missionhall complete ${m.id} (15 energy)`, ['.missionhall complete ' + m.id]);
    }
    if (sub === 'complete') {
      const m = w.missions.find(x => x.id === parseInt(ctx.args[1]));
      if (!m || m.taker !== ctx.from) return R('Take it first: .missionhall take <id>');
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Mission hall');
      w.missions = w.missions.filter(x => x !== m);
      ctx.u.wallet += m.pay;
      const contrib = Math.max(5, Math.round(m.pay / 10000));
      j.contribution += contrib; n.fame += 2; gainQi(ctx.u, 20);
      return R(`📋✅ *Mission complete:* ${m.title}\nEscrow released ${fmt(m.pay)} · +${contrib} contribution · fame +2 · +20 qi. Poster ${m.posterName} owes you a nod.`,
        ['.missionhall', '.sectshop']);
    }
    if (sub === 'cancel') {
      const m = w.missions.find(x => x.id === parseInt(ctx.args[1]));
      if (!m || m.poster !== ctx.from) return R('Only the poster cancels an untaken mission.');
      if (m.taker) return R('Taken missions are binding. The rule book is clear.');
      w.missions = w.missions.filter(x => x !== m); ctx.u.wallet += m.pay;
      return R(`📋 Mission #${m.id} cancelled, escrow ${fmt(m.pay)} returned.`);
    }
    const open = w.missions.filter(m => !m.taker), mine = w.missions.filter(m => m.taker === ctx.from || m.poster === ctx.from);
    return R(`📋 *MISSION HALL* — player jobs, escrowed pay, contribution on completion\n` +
      (open.length ? open.map(m => `#${m.id} ${m.title} · ${fmt(m.pay)} · by ${m.posterName} — .missionhall take ${m.id}`).join('\n') : 'Board empty.') +
      (mine.length ? `\nYours: ${mine.map(m => `#${m.id} ${m.title}${m.taker === ctx.from ? ' (complete it)' : ''}`).join(' · ')}` : '') +
      `\nPost: .missionhall post <pay> <title>`,
      ['.missionhall post 50000 Escort my caravan']);
  }, ['missionboard']);

  // ── Enlightenment gate: full qi is not breakthrough ──────────────────────
  cmd('enlighten', 'Comprehension gate: meditate the tablet before major breakthrough', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Comprehension gate');
    const a = attributes(ctx.u);
    const academy = effectiveBuilding(world(ctx), j.region, 'academy');
    const gain = Math.max(3, Math.round(6 + a.int * 0.5 + a.wil * 0.4 + academy * 2 + ctx.peace.rng() * 14));
    n.enlightenment = Math.min(100, n.enlightenment + gain);
    gainQi(ctx.u, 15);
    return R(`🪷 The tablet hums. Comprehension *${n.enlightenment}%* (+${gain}).\nMajor breakthroughs from Qi Condensation up need 40% — a full qi bar alone does not cross. ${n.enlightenment >= 40 ? '✅ Gate open: .breakthrough when ready.' : 'Keep sitting: .enlighten'}`,
      ['.enlighten', '.breakthrough']);
  }, ['comprehension', 'tablet']);

  // ── Core falloff + absorption cap ────────────────────────────────────────
  cmd('absorbcore', 'Absorb cores with realm falloff + constitution absorption cap', ctx => {
    const j = ensureJ(ctx.u);
    const coreRealm = Math.max(0, Math.min(REALMS.length - 1, parseInt(ctx.args[0]) || 0));
    const count = Math.min(j.cores, parseInt(ctx.args[1]) || j.cores);
    if (count <= 0) return R('No monster cores. Hunt: .explore .contracts · usage .absorbcore <coreRealm 0-16> [n]');
    const { qi, falloff, cap } = coreYield(j, coreRealm, count);
    j.cores -= count; gainQi(ctx.u, qi);
    return R(`🔮 Absorbed ${count} ${REALMS[coreRealm]} cores: falloff ×${falloff.toFixed(2)} (90% per realm below yours), absorption cap ${Math.round(cap * 100)}% (${j.talent?.name || 'normal'} constitution) → +${qi} qi. Hunt at your realm or above.`,
      ['.explore', '.cultivate']);
  });

  // ── Consignment auction: player lots, min increment, 15% fee, info bids ─
  cmd('auctionhouse', 'Player consignment auction: list, bid, close (15% fee)', ctx => {
    const j = ensureJ(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'consign') {
      const kind = (ctx.args[1] || '').toLowerCase(), qty = parseInt(ctx.args[2]) || 0, start = parseInt(ctx.args[3]) || 0;
      const stock = { cores: j.cores, stones: j.stones, ore: j.mats.ore, herbs: j.mats.herbs, pills: j.pills };
      if (!(kind in stock) || qty <= 0 || start < 1000) return R('Usage: .auctionhouse consign <cores|stones|ore|herbs|pills> <qty> <startPrice>');
      if (stock[kind] < qty) return R(`You hold ${stock[kind]} ${kind}.`);
      if (kind === 'cores') j.cores -= qty; else if (kind === 'stones') j.stones -= qty;
      else if (kind === 'pills') j.pills -= qty; else j.mats[kind] -= qty;
      const lot = { id: w.seq++, kind, qty, price: start, seller: ctx.from, sellerName: ctx.u.name, bidder: null, bidderName: null, at: Date.now() };
      w.lots.push(lot);
      return R(`🏛️ Lot #${lot.id} consigned: ${qty} ${kind}, opens ${fmt(start)}. Min increment 5%. House fee 15% on sale. Bid: .auctionhouse bid ${lot.id} <amount>`, ['.auctionhouse']);
    }
    if (sub === 'bid') {
      const lot = w.lots.find(x => x.id === parseInt(ctx.args[1]));
      const amount = parseInt(ctx.args[2]) || 0;
      if (!lot || !amount) return R('Usage: .auctionhouse bid <lot> <amount>');
      if (lot.seller === ctx.from) return R('No bidding on your own lot. The house sees you.');
      const min = lot.bidder ? Math.ceil(lot.price * 1.05) : lot.price;
      if (amount < min) return R(`Minimum bid ${fmt(min)} (5% increments).`);
      if (ctx.u.wallet < amount) return R(`Wallet ${fmt(ctx.u.wallet)} cannot cover ${fmt(amount)} (escrowed while leading).`);
      if (lot.bidder) { const prev = existingOperative(ctx.peace, lot.bidder); if (prev && lot.bidder !== ctx.botJid) prev.wallet += lot.price; }
      ctx.u.wallet -= amount; lot.price = amount; lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
      return R(`🏛️🔨 Leading lot #${lot.id} (${lot.qty} ${lot.kind}) at ${fmt(amount)}, escrowed. Seller closes: .auctionhouse close ${lot.id}`, ['.auctionhouse']);
    }
    if (sub === 'close') {
      const lot = w.lots.find(x => x.id === parseInt(ctx.args[1]));
      if (!lot || lot.seller !== ctx.from) return R('Only the seller closes a lot.');
      w.lots = w.lots.filter(x => x !== lot);
      // servercap30: a legacy lot whose bidder never played (or is
      // Peace) sells to nobody — closing minted the net off a seeded
      // buyer. Goods return unsold.
      if (!lot.bidder || lot.bidder === ctx.botJid || !existingOperative(ctx.peace, lot.bidder)) { // return goods
        if (lot.kind === 'cores') j.cores += lot.qty; else if (lot.kind === 'stones') j.stones += lot.qty;
        else if (lot.kind === 'pills') j.pills += lot.qty; else j.mats[lot.kind] += lot.qty;
        return R(`🏛️ Lot #${lot.id} unsold — ${lot.qty} ${lot.kind} returned.`);
      }
      const fee = Math.round(lot.price * 0.15), net = lot.price - fee;
      ctx.u.wallet += net;
      const buyer = existingOperative(ctx.peace, lot.bidder), bj = ensureJ(buyer);
      if (lot.kind === 'cores') bj.cores += lot.qty; else if (lot.kind === 'stones') bj.stones += lot.qty;
      else if (lot.kind === 'pills') bj.pills += lot.qty; else bj.mats[lot.kind] += lot.qty;
      ensureNovel(ctx.u).fame += 3;
      return R(`🏛️🔨 *SOLD* lot #${lot.id}: ${lot.qty} ${lot.kind} to ${lot.bidderName} for ${fmt(lot.price)} · house fee ${fmt(fee)} (15%) · you net ${fmt(net)} · fame +3`,
        ['.auctionhouse', '.fame']);
    }
    if (sub === 'info') {
      const price = 20000;
      if (ctx.u.wallet < price) return R(`Information bids cost ${fmt(price)}.`);
      ctx.u.wallet -= price;
      const tips = ['A Nascent Soul core surfaces at the Ghost Market at midnight.', 'The Blood Sect is buying ore quietly — prices will rise.', 'A comprehension tablet fragment was seen in the Bamboo Sea.', 'Someone rich is hunting a celestial forge commission.'];
      return R(`🕵️ *Information bought:* ${tips[Math.floor(ctx.peace.rng() * tips.length)]}`);
    }
    return R(`🏛️ *CONSIGNMENT AUCTION* — player lots, 5% increments, 15% fee\n` +
      (w.lots.length ? w.lots.map(l => `#${l.id} ${l.qty} ${l.kind} · ${fmt(l.price)}${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName}`).join('\n') : 'No lots. Consign yours.') +
      `\n.auctionhouse consign <kind> <qty> <start> · bid <lot> <amt> · close <lot> · info (${fmt(20000)})`,
      ['.auctionhouse consign cores 10 100000']);
  }, ['consign']);

  // ── Fame / bond / titles: three separate currencies ──────────────────────
  const TITLES = [[10, 'Village Name'], [30, 'Galaxy Whisper'], [60, 'Sect Rising Star'], [120, 'Kaifeng Legend'], [250, 'Living Myth']];
  cmd('fame', 'Fame, bond and titles — three separate progression currencies', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'title') {
      const earned = TITLES.filter(([need]) => n.fame >= need).map(([, t]) => t);
      for (const t of earned) if (!n.titles.includes(t)) n.titles.push(t);
      if (earned.length) n.activeTitle = earned.at(-1);
      return R(earned.length ? `🏆 Title worn: *${n.activeTitle}* (fame ${n.fame}). Held: ${n.titles.join(' · ')}`
        : `No title yet — fame ${n.fame}, first at 10. Missions, exams, auctions, deeds raise fame.`);
    }
    if (sub === 'bond') {
      // Self-bond counted both sides (+2/tap): six taps made you
      // your own sworn sibling and unlocked a companion contract
      // with yourself. Peace is not a bond partner either.
      if (ctx.mentions[0] === ctx.from)
        return R('🤝 You cannot bond with yourself — nothing gained. Name another cultivator: .fame bond @user');
      if (ctx.botJid && ctx.mentions[0] === ctx.botJid)
        return R('🤝 Peace itself cannot be bonded — nothing gained. Name another cultivator: .fame bond @user');
      const t = ctx.mentions[0] ? existingOperative(ctx.peace, ctx.mentions[0]) : null;
      if (ctx.mentions[0] && !t) return R('🤝 That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account.');
      if (!t) return R('Usage: .fame bond @user — spar, eat, mission together; bond is its own currency');
      const key = ctx.mentions[0];
      n.bond[key] = (n.bond[key] || 0) + 1;
      const tn = ensureNovel(t); tn.bond[ctx.from] = (tn.bond[ctx.from] || 0) + 1;
      return R(`🤝 Bond with ${t.name}: Lv${n.bond[key]}. ${n.bond[key] >= 5 ? 'Sworn siblings in all but blood — companion contract unlocked (.companion).' : 'Bond 5 unlocks companion contracts.'}`,
        ['.companion', '.fame']);
    }
    const bonds = Object.entries(n.bond).map(([id, lv]) => `${existingOperative(ctx.peace, id)?.name || id} Lv${lv}`).join(' · ') || 'none';
    return R(`🌟 *FAME ${n.fame}* ${n.activeTitle ? `· *${n.activeTitle}*` : ''} · rep ${j.rep} · chaos ${j.chaos}\nTitles: ${TITLES.map(([need, t]) => `${t} (${need})`).join(' · ')}\n🤝 Bonds: ${bonds}\n.fame title · .fame bond @user`,
      ['.fame title', '.missionhall']);
  }, ['famebond']);

  // ── Simultaneous ladders + fakeable public rating ────────────────────────
  cmd('ladders', 'Every ladder at once: realm, system, ability, sect, craft, fame', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
    const abilityLv = Object.values(j.abilities).reduce((a, x) => a + x.level, 0);
    const craft = j.work ? Math.max(0, ...Object.values(j.work.mastery || {}).map(m => m.rank || 0)) : 0;
    const real = jPower(ctx.u);
    const shown = n.fakeRating ?? real;
    return R(`🪜 *LADDERS* — when one stalls, another moves\n` +
      `🧘 Realm ${REALMS[j.realm]} S${j.stage} · 🖥️ System Lv${j.sysLevel} (${j.evolution} evolutions)\n` +
      `📚 Ability levels ${abilityLv} · 🏯 Disciple ${n.discipleRank || 'unranked'} (${j.contribution} contrib)\n` +
      `⚒️ Craft rank ${craft} · 🌟 Fame ${n.fame} · ♟️ Chess ${n.chess}\n` +
      `⚔️ Public power rating: ${shown}${n.fakeRating !== null ? ' (masked — true ' + real + ')' : ''} · body ${bodyPower(ctx.u)}\n` +
      `Mask it: .fakerating <number|off> — let them underestimate you.`,
      ['.fakerating 50', '.galaxy']);
  }, ['ladder', 'rating']);
  cmd('fakerating', 'Mask your public power rating', ctx => {
    const n = ensureNovel(ctx.u), arg = (ctx.args[0] || '').toLowerCase();
    if (arg === 'off') { n.fakeRating = null; return R(`⚔️ Mask off. Public rating ${jPower(ctx.u)}.`); }
    const v = parseInt(arg);
    if (!(v >= 0)) return R('Usage: .fakerating <number> | off');
    n.fakeRating = v;
    return R(`🎭 Public rating now reads ${v}. True power ${jPower(ctx.u)} stays your secret. .ladders`, ['.ladders']);
  });

  // ── Hunger upkeep + moon calendar (werewolf) ─────────────────────────────
  cmd('hunger', 'Hunger upkeep: meat restores, transformation/healing spend', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    const moon = moonPhase();
    if (sub === 'buy') {
      const qty = Math.max(1, parseInt(ctx.args[1]) || 1), cost = qty * 30000;
      if (ctx.u.wallet < cost) return R(`Meat ${fmt(30000)}/portion. Wallet ${fmt(ctx.u.wallet)}.`);
      ctx.u.wallet -= cost; n.meat += qty;
      return R(`🥩 Bought ${qty} meat portions (held ${n.meat}). Daily quota is real money — pack/sect work feeds you: .missionhall .jobs`);
    }
    if (sub === 'eat') {
      if (n.meat <= 0) return R('No meat. .hunger buy <qty> · hunt .explore');
      n.meat--; n.hunger = Math.min(100, n.hunger + 35); j.blood = Math.min(100, j.blood + 20);
      j.injury = Math.max(0, (j.injury || 0) - 1);
      return R(`🥩🍖 Feast. Hunger ${n.hunger}/100 · blood/energy ${j.blood} · wounds knit. Meat left ${n.meat}.`, ['.hunger', '.transform']);
    }
    return R(`🐺 *HUNGER ${n.hunger}/100* · meat ${n.meat} · ${moon.name} (age ${moon.age.toFixed(1)}d)\n` +
      `${n.hunger < 30 ? '⚠️ Starving: transformation will fail, healing stalls. Eat.' : 'Fed. Transformation and healing spend hunger; only meat restores it fast.'}\n` +
      `.hunger buy <qty> (${fmt(30000)} each) · .hunger eat · .moon`,
      ['.hunger buy 3', '.hunger eat', '.moon']);
  }, ['meat', 'eat']);
  cmd('moon', 'Moon calendar: full-moon transformation event', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), moon = moonPhase();
    const today = new Date().toISOString().slice(0, 10);
    if ((ctx.args[0] || '').toLowerCase() === 'howl') {
      if (!moon.full) return R(`${moon.name} — the moon is not full. The howl waits.`);
      if (n.moonClaimed === today) return R('Already howled at this full moon.');
      if (n.hunger < 30) return R('Too hungry to transform safely. .hunger eat first — preparation is gameplay.');
      n.moonClaimed = today; n.hunger -= 30; j.transformUntil = Date.now() + 60 * 60000;
      gainQi(ctx.u, 60); n.fame += 3;
      return R(`🌕🐺 *FULL MOON TRANSFORMATION* — prepared, fed, unleashed. Power ×1.5 for 60min, +60 qi, fame +3, hunger -30. Hunt: .contracts .duel`,
        ['.contracts', '.duel']);
    }
    return R(`${moon.name} · moon age ${moon.age.toFixed(1)}/29.5 days · hunger ${n.hunger}/100\nFull moon: prepare meat, then .moon howl. Partial/full/full-moon are three different beasts.`,
      ['.moon howl', '.hunger']);
  });

  // ── Merit skill vault (dragon): power that demands protection ────────────
  cmd('meritvault', 'Merit vault: 1,000 locked skills, unlocked by protecting', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'deed') {
      const kind = (ctx.args[1] || '').toLowerCase();
      const deeds = { save: ['Saved a traveller from bandits', 8], free: ['Freed captives from a slave caravan', 12],
        defend: ['Defended a village through the night', 15], spare: ['Spared a beaten enemy who begged', 6] };
      if (!deeds[kind]) return R('Usage: .meritvault deed save|free|defend|spare');
      if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Merit vault');
      if (kind === 'spare' && j.chaos >= 5) { /* demonic tension: still counts, costs chaos */ j.chaos -= 2; }
      n.merit += deeds[kind][1]; n.deeds++; n.fame += 2; gainQi(ctx.u, 25);
      return R(`🐉✨ *${deeds[kind][0]}.* Merit +${deeds[kind][1]} (total ${n.merit}) · fame +2. The vault notices. .meritvault unlock <id>`,
        ['.meritvault', '.meritvault deed defend']);
    }
    if (sub === 'unlock') {
      const item = VAULT.find(x => x[0] === (ctx.args[1] || '').toLowerCase());
      if (!item) return R('Usage: .meritvault unlock <' + VAULT.map(x => x[0]).join('|') + '>');
      if (n.vault[item[0]]) return R(`Already unlocked: ${item[1]}.`);
      if (n.merit < item[2]) return riteGate(j, item[1], `.meritvault unlock ${item[0]}`, [
        { label: 'merit', kind: 'merit', have: n.merit, need: item[2] }], n, `needs ${item[2]} merit`);
      n.vault[item[0]] = true; j.aura += 1;
      return R(`🐉🔓 *VAULT OPEN — ${item[1]}!* One of a thousand. Aura +1, power ${jPower(ctx.u)}. Power that demands protection.`, ['.meritvault']);
    }
    return R(`🐉 *MERIT VAULT* — 1,000 skills locked behind protection · your merit ${n.merit} · deeds ${n.deeds}\n` +
      VAULT.map(([id, label, cost]) => `${n.vault[id] ? '✅' : '🔒'} .meritvault unlock ${id} — ${label} · ${cost} merit`).join('\n') +
      `\nEarn: .meritvault deed save|free|defend|spare`,
      ['.meritvault deed save', '.meritvault unlock shield']);
  }, ['vault', 'merit']);

  // ── Soul essence (Blood Warlock): typed gains, anti-farm resistance ──────
  cmd('soulhunt', 'Soul essence: typed stat gains, same-prey resistance, orbs/scrolls', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (PREY[sub]) {
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Soul essence');
      const [stat, label] = PREY[sub];
      const kills = n.soul.prey[sub] || 0;
      const resist = Math.pow(0.75, kills); // same prey teaches less every time
      const essence = Math.max(1, Math.round((10 + j.realm * 4) * resist));
      n.soul.prey[sub] = kills + 1; n.soul.essence += essence;
      let extra = '';
      if (kills === 0) { const tech = `${label} Technique`; n.soul.techniques.push(tech); extra = `\n🗝️ *First kill — technique awakened: ${tech}* (skills evolve by theme, never generic XP)`; }
      if (n.soul.essence >= 100) { n.soul.essence -= 100; n.soul.orbs++; extra += '\n🔮 Soul overflow condensed into a *treasure orb* (.soulhunt orb).'; }
      if (ctx.peace.rng() < 0.12) { n.soul.scrolls.push(label + ' Scroll'); extra += `\n📜 Skill scroll dropped: ${label} Scroll.`; }
      j.stats[stat] += essence >= 8 ? 1 : 0;
      gainQi(ctx.u, essence * 2);
      return R(`🔮 *${label} slain.* Soul essence +${essence} (resistance ×${resist.toFixed(2)} after ${kills} prior — vary your hunting)${essence >= 8 ? ` · ${stat.toUpperCase()} +1` : ''} · essence bank ${n.soul.essence}/100${extra}`,
        ['.soulhunt', '.soulhunt serpent']);
    }
    if (sub === 'orb') {
      if (n.soul.orbs <= 0) return R('No treasure orbs. Overflow essence (100) condenses into one.');
      n.soul.orbs--; j.stones += 40; j.crystals += 1;
      return R(`🔮 Treasure orb cracked: +40 spirit stones, +1 crystal. Orbs left ${n.soul.orbs}.`);
    }
    return R(`🔮 *SOUL ESSENCE* bank ${n.soul.essence}/100 · orbs ${n.soul.orbs} · scrolls ${n.soul.scrolls.join(', ') || 'none'}\nTechniques: ${n.soul.techniques.join(' · ') || 'first kills awaken them'}\nHunt varied prey (same-prey resistance): ` +
      Object.entries(PREY).map(([id, [stat, label]]) => `.soulhunt ${id} (${label}, +${stat.toUpperCase()}, kills ${n.soul.prey[id] || 0})`).join('\n'),
      ['.soulhunt wolf', '.soulhunt orb']);
  }, ['soulessence', 'prey']);

  // ── Elder non-intervention law ───────────────────────────────────────────
  cmd('elderlaw', 'Non-intervention: elders may not strike juniors — scheme via proxies', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (ctx.botJid && ctx.mentions[0] === ctx.botJid)
      return R('⚖️ Peace itself is beyond elder law — nothing done, no fee taken.');
    if (ctx.mentions[0] === ctx.from && sub === 'proxy')
      return R('♟️ You cannot scheme against yourself — nothing done, no fee taken.');
    const t = ctx.mentions[0] ? existingOperative(ctx.peace, ctx.mentions[0]) : null;
    if (ctx.mentions[0] && !t) return R('⚖️ That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account.');
    if (sub === 'proxy') {
      if (!t) return R('Usage: .elderlaw proxy @user — elders scheme through juniors, never strike directly');
      if (ctx.u.wallet < 100000) return R('Proxy schemes cost ₦100,000 in intermediaries.');
      ctx.u.wallet -= 100000; j.chaos += 1;
      const tn = ensureNovel(t); tn.fame = Math.max(0, tn.fame - 2);
      return R(`♟️ A junior of a junior spreads the rumour. ${t.name} fame -2, your chaos +1, your hands clean. The law is satisfied; the Galaxy is not fooled.`);
    }
    if (t) {
      const tj = ensureJ(t), gap = j.realm - tj.realm;
      if (gap >= 2) {
        n.elderWarnings++;
        return R(`⚖️🚫 *NON-INTERVENTION LAW* — you (${REALMS[j.realm]}) may not strike ${t.name} (${REALMS[tj.realm]}), ${gap} realms below. Ancestors who break it are erased from the records. Warning ${n.elderWarnings}. Scheme instead: .elderlaw proxy @user`);
      }
      return R(`⚖️ Realm gap ${gap} — within the law. Duel honourably: .duel @user`);
    }
    return R(`⚖️ *ELDER NON-INTERVENTION LAW*\nElders two+ realms above a junior may not strike them directly — punishment is record-erasure. They scheme through proxies, disciples, rumours.\nCheck: .elderlaw @user · scheme: .elderlaw proxy @user (₦100k) · your warnings ${n.elderWarnings}`,
      ['.elderlaw proxy']);
  });

  // ── Manual economy: learn / convert / sell / donate to sect library ──────
  cmd('manual', 'Ability manuals: learn, convert to XP, sell, donate to library', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx);
    const sub = (ctx.args[0] || '').toLowerCase(), id = (ctx.args[1] || '').toLowerCase();
    if (sub === 'library') {
      const rows = Object.entries(w.library).map(([k, v]) => `${k} ×${v}`).join(' · ') || 'empty shelves';
      return R(`📚 *SECT LIBRARY* — donated manuals: ${rows}\nBorrow: .manual borrow <ability> · donate: .manual donate <ability>`);
    }
    if (!id || !(j.books[id] > 0) && sub !== 'borrow') return R('Usage: .manual learn|convert|sell|donate|borrow <ability> — books held: ' +
      (Object.entries(j.books).filter(([, v]) => v > 0).map(([k, v]) => `${k}×${v}`).join(', ') || 'none (.ability book <id>)'));
    if (sub === 'borrow') {
      if (!(w.library[id] > 0)) return R(`No ${id} manual in the library. Donate one and be remembered.`);
      w.library[id]--; j.books[id] = (j.books[id] || 0) + 1; j.abilities[id] ??= { level: 1, sub: 1 };
      return R(`📚 Borrowed the ${id} manual from the sect library. Train: .ability train ${id}. Return by donating when done.`);
    }
    j.books[id]--;
    if (sub === 'learn') { j.abilities[id] ??= { level: 1, sub: 1 }; j.abilities[id].sub = Math.min(8, j.abilities[id].sub + 1);
      return R(`📘 Manual absorbed: ${id} ability Lv${j.abilities[id].level}.${j.abilities[id].sub}.`); }
    if (sub === 'convert') { gainQi(ctx.u, 120); return R(`📘→✨ Manual converted to qi: +120. Knowledge burned for power.`); }
    if (sub === 'sell') { ctx.u.wallet += 80000; return R(`📘 Manual sold for ${fmt(80000)}. Someone else's breakthrough, your caravan fund.`); }
    if (sub === 'donate') { w.library[id] = (w.library[id] || 0) + 1; n.libraryDonated++; j.contribution += 30; n.fame += 2;
      return R(`📚 Donated the ${id} manual to the sect library. +30 contribution, fame +2. Juniors will speak your name.`); }
    j.books[id]++;
    return R('Usage: .manual learn|convert|sell|donate|borrow <ability> · .manual library');
  }, ['library', 'books']);

  // ── Unique-donor blood (vampire) + weakness mitigation ───────────────────
  const BLOOD_TYPES = { human: ['cha', 'Human'], beast: ['str', 'Beast'], noble: ['int', 'Noble'], dragon: ['vit', 'Dragon'], moon: ['agi', 'Moon-blessed'] };
  cmd('bloodbank', 'Blood types: unique donors grant permanent stats, repeats only heal', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (BLOOD_TYPES[sub]) {
      const [stat, label] = BLOOD_TYPES[sub];
      const first = !n.donors[sub];
      n.donors[sub] = (n.donors[sub] || 0) + 1;
      j.blood = Math.min(100, j.blood + 40);
      n.hunger = Math.min(100, n.hunger + 20);
      if (first) { j.stats[stat] += 2; n.weakness = Math.max(0, n.weakness - 15);
        return R(`🧛🩸 *${label} blood — first taste.* ${stat.toUpperCase()} +2 permanent, weakness mitigates to ${n.weakness}% (it fades, never vanishes). Blood ${j.blood}.`, ['.bloodbank']); }
      return R(`🧛 ${label} blood again: heals and refills (blood ${j.blood}) — permanent gains come only from unique donors. Hunt new types.`, ['.bloodbank']);
    }
    return R(`🧛 *BLOOD BANK* — blood ${j.blood}/100 · weakness ${n.weakness}%\n` +
      Object.entries(BLOOD_TYPES).map(([id, [stat, label]]) =>
        `${n.donors[id] ? '✅' : '▫️'} .bloodbank ${id} — ${label} (+${stat.toUpperCase()} first time, tasted ×${n.donors[id] || 0})`).join('\n'),
      ['.bloodbank noble', '.bloodbank dragon']);
  }, ['drinkblood']);

  // ── Qi stages: circulation → infusion → projection ───────────────────────
  cmd('qistage', 'Qi stages: internal circulation, weapon infusion, external projection', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
    const stages = ['Internal Circulation', 'Weapon Infusion', 'External Projection'];
    if ((ctx.args[0] || '').toLowerCase() === 'train') {
      if (n.qiStage >= 2) return R('☯️ External Projection mastered. Qi leaves the body and obeys.');
      const needRealm = n.qiStage; // infusion at Qi Condensation, projection at Foundation
      if (j.realm < needRealm) return R(`*${stages[n.qiStage + 1]}* needs ${REALMS[needRealm]} (you ${REALMS[j.realm]}).`);
      if (j.stones < 30) return stoneGate(j, 30, `Training ${stages[n.qiStage + 1]}`, '.qistage train');
      j.stones -= 30; n.qiStage++; j.aura += 1;
      return R(`☯️⚡ *QI STAGE — ${stages[n.qiStage]}!* Aura +1, power ${jPower(ctx.u)}. ${n.qiStage === 1 ? 'Qi coats your weapon.' : 'Qi strikes at range now.'}`, ['.qistage', '.duel']);
    }
    return R(`☯️ *QI STAGES* — yours: *${stages[n.qiStage]}*\nInternal Circulation → Weapon Infusion (Qi Condensation) → External Projection (Foundation)\nTrain: .qistage train (30 stones)`, ['.qistage train']);
  });

  // ── Pack rules, bond marks, chess grades (werewolf) ──────────────────────
  cmd('packrules', 'Five pack rules, supernaturally enforced; bond marks for promises', ctx => {
    const n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'set') {
      const rule = ctx.args.slice(1).join(' ');
      if (!rule) return R('Usage: .packrules set <rule> — up to five, validated, enforced by the moon');
      if (n.packRules.length >= 5) return R('Five rules stand. The moon allows no sixth.');
      if (/kill|steal from pack/i.test(rule)) return R('🚫 Rule rejected by validation: pack law cannot command pack-harm.');
      n.packRules.push(rule);
      return R(`🐺📜 Pack rule ${n.packRules.length}/5 carved: *${rule}*. Break it and the bond knows.`, ['.packrules']);
    }
    if (sub === 'promise') {
      if (ctx.botJid && ctx.mentions[0] === ctx.botJid)
        return R('🐺 Peace itself cannot hold a bond mark — nothing promised.');
      if (ctx.mentions[0] === ctx.from)
        return R('🐺 You cannot promise yourself a bond mark — nothing promised.');
      const t = ctx.mentions[0] ? existingOperative(ctx.peace, ctx.mentions[0]) : null;
      if (ctx.mentions[0] && !t) return R('🐺 That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account.');
      const text = ctx.args.filter(a => !a.startsWith('@')).slice(1).join(' ');
      if (!t || !text) return R('Usage: .packrules promise @user <promise> — sincere promises leave a bond mark');
      n.bondMarks.push({ to: ctx.mentions[0], toName: t.name, text, broken: false });
      return R(`🐺✨ Bond mark seared: you promised ${t.name} — *${text}*. Break it (.packrules break) and it becomes their hunt quest.`);
    }
    if (sub === 'break') {
      const mark = n.bondMarks.find(m => !m.broken);
      if (!mark) return R('No unbroken bond marks.');
      mark.broken = true; ensureNovel(ctx.u).fame = Math.max(0, n.fame - 5);
      return R(`🐺💔 Bond broken: *${mark.text}* to ${mark.toName}. Fame -5. A hunt quest now exists with your name on it.`);
    }
    return R(`🐺 *PACK RULES* (${n.packRules.length}/5)\n${n.packRules.map((r, i) => `${i + 1}. ${r}`).join('\n') || 'None carved yet.'}\nBond marks: ${n.bondMarks.map(m => `${m.broken ? '💔' : '✨'} ${m.text} → ${m.toName}`).join(' · ') || 'none'}\n.packrules set <rule> · promise @user <text> · break`,
      ['.packrules set No hunting pack kin']);
  });
  cmd('chessgrade', 'Chess grades Pawn→King gate authority and turning', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
    const grades = ['Pawn', 'Knight', 'Bishop', 'Rook', 'Queen', 'King'];
    if ((ctx.args[0] || '').toLowerCase() === 'promote') {
      const cur = grades.indexOf(n.chess);
      if (cur >= grades.length - 1) return R('♟️👑 King. The pack kneels.');
      const cost = (cur + 1) * 10;
      if (n.pawnPts < cost) return R(`Promotion to ${grades[cur + 1]} needs ${cost} pawn points (you ${n.pawnPts}). Earn via .chessgrade earn — self vs pack spending is the choice.`);
      n.pawnPts -= cost; n.chess = grades[cur + 1]; j.rep += 2;
      return R(`♟️⬆️ *${n.chess}!* Authority grows: turning others unlocks at Knight, pack commands at Rook. Rep +2.`, ['.chessgrade']);
    }
    if ((ctx.args[0] || '').toLowerCase() === 'earn') {
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Chess grades Pawn→King gate authority and turning');
      const pts = 4 + Math.floor(ctx.peace.rng() * 5);
      n.pawnPts += pts;
      return R(`♟️ Pack service done: +${pts} pawn points (${n.pawnPts}). Spend on self (promote) or pack — choose like an alpha.`, ['.chessgrade promote']);
    }
    return R(`♟️ *CHESS GRADE — ${n.chess}* · pawn points ${n.pawnPts}\nPawn → Knight → Bishop → Rook → Queen → King. Grades gate authority and turning.\n.chessgrade earn · .chessgrade promote`, ['.chessgrade earn']);
  }, ['chess']);

  // ── Companion contracts (no party slot) + recipe crafting + knights ──────
  cmd('companion', 'Companion contracts: bond 5, never eats a party slot', ctx => {
    const n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'contract') {
      if (ctx.mentions[0] === ctx.from)
        return R('🤝🐾 You cannot sign a companion contract with yourself — nothing sealed. Name another cultivator: .companion contract @user');
      if (ctx.botJid && ctx.mentions[0] === ctx.botJid)
        return R('🤝🐾 Peace itself cannot be contracted — nothing sealed. Name another cultivator: .companion contract @user');
      const t = ctx.mentions[0] ? existingOperative(ctx.peace, ctx.mentions[0]) : null;
      if (ctx.mentions[0] && !t) return R('🤝🐾 That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account.');
      if (!t) return R('Usage: .companion contract @user (bond Lv5: .fame bond @user)');
      if ((n.bond[ctx.mentions[0]] || 0) < 5) return R(`Bond with ${t.name} is Lv${n.bond[ctx.mentions[0]] || 0}/5. Grow it: .fame bond @user`);
      if (n.companions.includes(ctx.mentions[0])) return R(`${t.name} already rides with you.`);
      n.companions.push(ctx.mentions[0]);
      return R(`🤝🐾 *Companion contract sealed with ${t.name}.* They fight beside you and never eat a party slot. Companions: ${n.companions.length}`, ['.companion']);
    }
    return R(`🐾 *COMPANIONS* (${n.companions.length}) — contract at bond Lv5, no party slot used\n${n.companions.map(id => existingOperative(ctx.peace, id)?.name || id).join(' · ') || 'None yet.'}\n.companion contract @user`, ['.fame bond']);
  });
  cmd('recipe', 'Recipe crafting: specific beast cores unlock specific gear', ctx => {
    const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (RECIPES[sub]) {
      const [label, cores, fx] = RECIPES[sub];
      if (j.cores < cores) return coreGate(j, cores, `Crafting the ${label} (specific cores, specific gear — no generic crafting)`, `.recipe ${sub}`);
      j.cores -= cores; fx(j);
      return R(`⚒️🧪 *${label} crafted* from ${cores} cores. Power ${jPower(ctx.u)}. (Combat gear — breakthrough still belongs to the body.)`, ['.recipe', '.duel']);
    }
    return R(`📜 *RECIPES* — cores ${j.cores}\n` + Object.entries(RECIPES).map(([id, [label, cores]]) =>
      `.recipe ${id} — ${label} · ${cores} cores`).join('\n'), ['.recipe fangblade']);
  }, ['recipes', 'craftrecipe']);
  cmd('knights', 'Two knights per leader, capped by rank (families)', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'appoint') {
      if (ctx.mentions[0] === ctx.from)
        return R('⚔️ You cannot appoint yourself your own knight — nothing done. Name another cultivator: .knights appoint @user');
      if (ctx.botJid && ctx.mentions[0] === ctx.botJid)
        return R('⚔️ Peace itself cannot be appointed — nothing done. Name another cultivator: .knights appoint @user');
      const t = ctx.mentions[0] ? existingOperative(ctx.peace, ctx.mentions[0]) : null;
      if (ctx.mentions[0] && !t) return R('⚔️ That cultivator has no account yet — they have not played, so nothing was done. Their own first command creates their account.');
      if (!t) return R('Usage: .knights appoint @user');
      if (n.knights.length >= 2) return R('⚔️ Two knights per leader — the old families allow no third. Dismiss one first: .knights dismiss @user');
      if (n.knights.includes(ctx.mentions[0])) return R(`${t.name} already kneels as your knight.`);
      n.knights.push(ctx.mentions[0]);
      const tj = ensureJ(t);
      // Rep pays on the oath changing hands; dismiss/reappoint
      // cycles paid +2 every lap.
      if (tj.knightOf !== ctx.u.name) tj.rep += 2;
      tj.knightOf = ctx.u.name;
      return R(`⚔️ *${t.name}* appointed knight (${n.knights.length}/2). Blood-bound retainers are capped by rank, not wealth.`, ['.knights']);
    }
    if (sub === 'dismiss') {
      n.knights = n.knights.filter(id => id !== ctx.mentions[0]);
      return R(`⚔️ Knight dismissed. (${n.knights.length}/2)`);
    }
    return R(`⚔️ *KNIGHTS* (${n.knights.length}/2)${j.family ? ` of ${j.family}` : ''}\n${n.knights.map(id => existingOperative(ctx.peace, id)?.name || id).join(' · ') || 'None appointed.'}\n.knights appoint @user · dismiss @user`, ['.family']);
  });

  // ── Death odds table, softened: cripple → constitution damage + cure ─────
  cmd('deathodds', 'Death penalty odds + cure quest for crippled constitution', ctx => {
    const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
    if ((ctx.args[0] || '').toLowerCase() === 'cure') {
      if (!n.crippled) return R('Your constitution is whole. No cure needed.');
      if (j.mats.herbs < 10 || j.stones < 50) return riteGate(j, 'The cure quest (a healer, a furnace, a second chance)', '.deathodds cure', [
        { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 10 },
        { label: 'stones', kind: 'stones', have: j.stones, need: 50 }]);
      j.mats.herbs -= 10; j.stones -= 50; n.crippled = false;
      return R('🪷 *Constitution cured.* Meridians re-knit. Death took its price and gave you back.');
    }
    return R(`💀 *DEATH ODDS* — deaths so far ${j.deaths}${n.crippled ? ' · ⚠️ CRIPPLED constitution (.deathodds cure)' : ''}\n70% nothing · 20% qi scattered · 8% stage loss · 2% crippled (constitution damage + cure quest, never permanent ruin)\nThe novels are crueller. The Galaxy wants you back.`,
      ['.deathodds cure', '.explore']);
  });
}
