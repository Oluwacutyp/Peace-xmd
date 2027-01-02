// Batch 3 economy (items 21-30): the doors that were missing —
// protection simulator, debt/credit, business ownership, tax/public
// works, net-worth oracle view, sanction graph/appeal, and the
// double-entry money ledger audit/treasury views. Core math lives
// where it already lived (groupfocus ledger/treasury/graph/season,
// connections net-worth oracle, syndicate vault, geography nodes,
// forces/nuke protection shapes); this module is the surface that
// composes them, never a parallel economy. Every money move here
// writes balanced ledger legs and pays from a real treasury or
// honestly reduced — no phantom pay, no minting businesses.
import { recordLedger, ledgerAudit, treasuryView, treasuryPay,
  treasuryIn, ensureTreasury, econSeasonOf } from './groupfocus.js';
import { netWorthOf, payFrom, pullNote, heatOf, addHeat,
  clanVaultOf } from './connections.js';
import { locationOf, nodeOf, NODES, bailBondOf, existingOperative } from './geography.js';
import { sameIdentity, waitText, doorReply } from './corepack.js';
import { protectionOf } from './nuke.js';
import { ledgerSummary } from './smdpack.js';

const R = (text, buttons = []) => ({ text, buttons });
const B = (label, id) => ({ label, id });
const fmt = n => '₦' + Math.round(Number.isFinite(Number(n))
  ? Number(n) : 0).toLocaleString('en-NG');
const moneyOf = v => (typeof v === 'number' && Number.isFinite(v) && v > 0)
  ? Math.floor(v) : 0;
// servercap25: live-tail law (servercap24 sibling) — finite, future,
// <=31d, no coercion; corrupt tails grant no benefit.
const liveUntil=(v,now=Date.now())=>typeof v==='number'&&Number.isFinite(v)&&v>now&&v<=now+31*864e5?v:null;
const amtOf = s => {
  if (/^all$/i.test(s || '')) return Infinity;
  const m = String(s || '').match(/^([1-9]\d{0,14}|[1-9]\d*(?:\.\d{1,3})?[km])$/i);
  if (!m) return NaN;
  const suf = /[km]$/i.test(s) ? s.slice(-1).toLowerCase() : null;
  return Math.floor(parseFloat(s) * (suf === 'm' ? 1e6 : suf ? 1e3 : 1));
};
const gangOf = (db, id) => Object.values(db.gangs || {})
  .find(g => g.members?.includes(id)) || null;
const C = [];
const cmd = (name, desc, run, aliases = []) => C.push({ name,
  category: 'economy', desc, run, usage: `.${name}`, aliases,
  ownerOnly: false, groupOnly: false, adminOnly: false });

// ── 21/24 Money ledger: audit + treasury + own movements ──────────
cmd('moneyledger',
  'Double-entry money ledger: movements, audit invariant, treasury reserves (.moneyledger [audit|treasury])',
  ctx => {
    const db = ctx.peace.db, sub = (ctx.args[0] || '').toLowerCase();
    if (ctx.args.length > 1 || (sub && !['audit', 'treasury'].includes(sub)))
      return R(`⚠️ Extra “${ctx.args.join(' ').slice(0, 40)}” — nothing shown. Usage: .moneyledger · .moneyledger audit · .moneyledger treasury`,
        [B('📒 Ledger', '.moneyledger'), B('🏦 Treasury', '.moneyledger treasury')]);
    if (sub === 'audit') {
      const a = ledgerAudit(db);
      const kinds = Object.entries(a.byKind)
        .map(([k, v]) => `${k} ${fmt(v)}`).join(' · ') || 'none yet';
      return R(`📒 *LEDGER AUDIT — double-entry invariant*\n` +
        `Entries retained: ${a.entries}/${a.cap} (bounded ring)\n` +
        `${a.balanced ? '✅ Balanced: every debit = credit, legs sum zero'
          : `⚠️ ${a.unbalanced.length} unbalanced entr${a.unbalanced.length === 1 ? 'y' : 'ies'}: ${a.unbalanced.map(e => `#${e.id} ${e.kind}`).join(', ')}`}\n` +
        `By kind: ${kinds}\n` +
        `Supply: issued ${fmt(a.issued)} · burned ${fmt(a.burned)} · liability ${fmt(a.liability)} · circulating ${fmt(a.circulating)}\n` +
        `Supply reconciliation: ${a.supplyReconciles ? '✅ liability = genesis + issued − burned' : '⚠️ liability drift — see .mint supply'}`,
        [B('🏦 Treasury', '.moneyledger treasury'), B('🏦 Supply', '.mint supply'),
         B('💰 Wallet', '.wallet')]);
    }
    if (sub === 'treasury') {
      const t = treasuryView(db);
      return R(`🏦 *TREASURY RESERVES — solvency is visible*\n` +
        `System reserve: ${fmt(t.system)} (rewards/wages/loans pay from here or honestly reduced)\n` +
        `Issuance liability: ${fmt(t.liability)} · issued ${fmt(t.issued)} · burned ${fmt(t.burned)} · Evidence Locker ${fmt(t.locker)}\n` +
        `Clan treasuries: ${t.clans.map(c => `${c.name} ${fmt(c.treasury)} (+vaults ${fmt(c.personalVaults)})`).join(' · ') || 'none'}\n` +
        `Faction treasuries: ${t.factions.map(f => `${f.id} ${fmt(f.treasury)}`).join(' · ') || 'world not started'}\n` +
        `City funds: ${t.cities.map(c => `${c.id} ${fmt(c.fund)}`).join(' · ') || 'no tax collected yet — .tax'}\n` +
        `No phantom pay: a reward larger than its reserve pays reduced and says so.`,
        [B('📒 Audit', '.moneyledger audit'), B('🧾 Tax & works', '.tax'),
         B('💰 Wallet', '.wallet')]);
    }
    const s = ledgerSummary(db, ctx.from);
    const a = ledgerAudit(db);
    const mine = (db.ledger || []).filter(e =>
      e?.debit?.account === ctx.from || e?.credit?.account === ctx.from)
      .slice(-6).reverse();
    return R(`📒 *MONEY LEDGER — sources & sinks*\n` +
      `In ${fmt(s.in)} · Out ${fmt(s.out)} · movements ${s.entries}\n` +
      (mine.length ? mine.map(e =>
        `│ #${e.id} ${e.kind} ${fmt(e.amount)}${e.detail ? ` — ${e.detail}` : ''}`)
        .join('\n') + '\n' : '│ No double-entry movements yet — work, daily, buys land here.\n') +
      `Invariant: ${a.balanced ? '✅ balanced' : '⚠️ unbalanced entries'} · ${a.entries}/${a.cap} retained · .moneyledger audit · .moneyledger treasury`,
      [B('📒 Audit', '.moneyledger audit'), B('🏦 Treasury', '.moneyledger treasury'),
       B('💰 Wallet', '.wallet')]);
  });

// ── 25 Net-worth oracle view ───────────────────────────────────────
cmd('networth',
  'Net worth oracle: depreciated assets, business, Galaxy, debts — same total everywhere (.networth [@user])',
  ctx => {
    const extra = ctx.args.filter(a => !/^@/.test(a));
    if (extra.length || ctx.mentions.length > 1)
      return R(`⚠️ Unknown “${ctx.args.join(' ').slice(0, 40)}” — nothing shown. Usage: .networth [@user]`);
    const db = ctx.peace.db;
    const tid = ctx.mentions[0] || ctx.from;
    // servercap28: a view door never seeds. peace.user(@stranger)
    // minted a fresh 100,000 account to display as their net worth.
    const bot = ctx.botJid || ctx.peace?.botJid;
    if (bot && tid !== ctx.from && sameIdentity(db || {}, tid, bot))
      return R('Σ Peace itself has no net worth to show — nothing shown. Usage: .networth [@user]');
    const t = tid === ctx.from ? ctx.u : existingOperative(ctx.peace, tid);
    if (!t) return R('Σ They have no account here yet — never played, nothing shown. Usage: .networth [@user]');
    const nw = netWorthOf(db, tid, t);
    return R(`Σ *NET WORTH — ${t.name || 'Player'}: ${fmt(nw.total)}*\n` +
      `💧 Liquid ${fmt(nw.liquid)} (pocket ${fmt(t.wallet)} · bank ${fmt(t.bank)} · safe ${fmt(t.safe || 0)} · clan vault ${fmt(nw.clanVault)})\n` +
      `🏠 Land ${fmt(nw.land)} (city-priced) · 🚗 Cars ${fmt(nw.cars)} (60% resale depreciation)\n` +
      `🎒 Gear ${fmt(nw.items)} (60% resale) · 🪖 Units ${fmt(nw.units)} (50% sunk-cost value)\n` +
      `🌌 Galaxy ${fmt(nw.galaxy)} (live market price) · 🏪 Business ${fmt(nw.business)} (till + stock 80% + equipment depreciated)\n` +
      (nw.receivable ? `🧾 Pending paycheck receivable ${fmt(nw.receivable)}\n` : '') +
      `− Debts & tax arrears ${fmt(nw.debts)}\n` +
      `One oracle: wallet, leaderboard, Forbes, profile and titles show this same total. Clan treasury/diamonds belong to the clan — never double-counted to members.`,
      [B('💰 Wallet', '.wallet'), B('🏆 Forbes', '.forbes'),
       B('🏦 Loan & credit', '.loan')]);
  }, ['worth']);

// ── 26 Protection simulator ────────────────────────────────────────
// Precedence is the real resolution order in nuke.js/lootShield/
// syndicate breach. Stacking is multiplicative on what remains —
// combined saved can never pass 100%, consumables burn once.
export function protectionReport(db, id, u) {
  const gang = gangOf(db, id);
  const guestHost = Object.values(db.gangs || {}).find(g =>
    (g.bunker?.guests || []).some(x => x.jid === id && liveUntil(x.until)));
  const { amount: clanVault } = clanVaultOf(db, id);
  const nuke = protectionOf(db, id, u, { sheltered: { [id]: true } });
  const blastPct = guestHost || gang?.bunker?.guests?.length
    ? ((guestHost || gang).bunker?.blast > 0 ? 75 : 25) : 0;
  const insured = !!u.insured;
  const combine = pcts => Math.round(100 *
    (1 - pcts.reduce((a, p) => a * (1 - p / 100), 1)));
  const robSaved = combine([insured ? 80 : 0, blastPct]);
  const clashSaved = robSaved;
  const raidSaved = liveUntil(gang?.shieldUntil) ? 100
    : combine([gang?.safehouse ? 25 : 0, blastPct]);
  return { gang, guestHost, clanVault, nuke, blastPct, insured,
    robSaved, clashSaved, raidSaved };
}
cmd('protection',
  'Protection simulator: precedence + % saved per threat — nuke/rob/raid/clash (.protection [threat])',
  ctx => {
    const db = ctx.peace.db, u = ctx.u;
    const sub = (ctx.args[0] || '').toLowerCase();
    if (ctx.args.length > 1 ||
        (sub && !['nuke', 'rob', 'raid', 'clash'].includes(sub)))
      return R(`🛡️ Unknown threat “${ctx.args.join(' ').slice(0, 40)}” — usage: .protection [nuke|rob|raid|clash]`,
        [B('🛡️ Protection', '.protection'), B('💰 Wallet', '.wallet')]);
    const p = protectionReport(db, ctx.from, u);
    const layers = [
      `1. 🌐 Anti-nuke dome ${liveUntil(u.nukeshieldUntil) ? 'ACTIVE (100% nuke)' : 'off — .nukeshield'}`,
      `2. 🚪 Allied bunker guest ${p.guestHost ? `in ${p.guestHost.name} (blast ${p.blastPct}%)` : 'no'} · own bunker item ${(u.items?.bunker || 0) > 0 ? 'held (shelter = 100% nuke)' : 'none'}`,
      `3. 🛡️ Clan shield ${liveUntil(p.gang?.shieldUntil) ? 'ACTIVE (raid blocked 100%)' : 'off — .clan shield'} · safehouse ${p.gang?.safehouse ? 'ON (raid −25%, vault breach halved)' : 'off'}`,
      `4. 📑 Insurance ${p.insured ? 'held (loot −80% once, then consumed)' : 'none — .buy insurance'}`,
      `5. 🏦 Bank ${fmt(u.bank)} · 🔐 Safe ${fmt(u.safe || 0)} · 🏰 Clan vault ${fmt(p.clanVault)} — sealed pools: nuke/rob/clash cannot touch them (vault raid breach cap 25%)`,
      `6. 💰 Pocket ${fmt(u.wallet)} — the exposed pool every threat eats first`,
    ];
    const threats = {
      nuke: `☢️ *Nuke:* precedence dome → guest/fortress → clan shield → own bunker (shelter) → insurance → exposed.\n` +
        `Your cover: *${p.nuke.label}*. Exposed loss = 50% of pocket (${fmt(u.wallet * 0.5)}); insured loss = 10% (${fmt(u.wallet * 0.1)}, 80% saved, policy consumed); bank/safe/clan vault 100% saved.`,
      rob: `🦹 *Rob:* pocket pool (vault rob takes bank 5–15% with a weapon). Insurance −80% first, then blast doors −${p.blastPct}% of what remains — stacking is multiplicative.\n` +
        `Combined saved on loot: *${p.robSaved}%* (never over 100%). Bank/safe/clan vault: 100% saved from street rob.`,
      raid: `🏴‍☠️ *Clan raid:* shield blocks 100% → safehouse −25% treasury loot → blast doors −${p.blastPct}% → personal vault breach capped 25% (safehouse halves it).\n` +
        `Combined saved on treasury loot: *${p.raidSaved}%*. Your clan vault ${fmt(p.clanVault)} risks at most ${fmt(p.clanVault * 0.25)} per breach.`,
      clash: `⚔️ *Clash/shoot/joint:* wallet only. Insurance −80% then blast −${p.blastPct}% of remainder.\n` +
        `Combined saved on loot: *${p.clashSaved}%*. Bank/safe/clan vault/land/gear: 100% saved.`,
    };
    if (!sub) return R(`🛡️ *Your protection at a glance*\n` +
      `💰 Exposed pocket ${fmt(u.wallet)} — threats eat this first. Bank ${fmt(u.bank)}, safe ${fmt(u.safe || 0)}, clan vault ${fmt(p.clanVault)} are sealed.\n` +
      `☢️ Nuke cover: *${p.nuke.label}* · 🦹 Rob saved *${p.robSaved}%* · 🏴‍☠️ Raid saved *${p.raidSaved}%* · ⚔️ Clash saved *${p.clashSaved}%*\n` +
      `📑 Insurance ${p.insured ? 'held (−80% loot once)' : 'none — .buy insurance'} · layers apply in precedence order on what remains.\nTap a threat for exact numbers. Depositing pocket cash is the cheapest protection there is.`,
      [B('☢️ Nuke cover', '.protection nuke'),
       B('🦹 Rob cover', '.protection rob'),
       B('🏴‍☠️ Raid cover', '.protection raid')]);
    return R(`🛡️ *PROTECTION — ${sub.toUpperCase()}*\n${layers.join('\n')}\n${threats[sub]}\n` +
      `Layers apply in order on what remains, consumables burn once, combined saved never passes 100%.`,
      [B('🛡️ All threats', '.protection'),
       B('🏦 Deposit all', '.deposit all'),
       B('🔐 Clan vault', '.clan vault')]);
  }, ['cover']);

// ── 27 Debt / credit ───────────────────────────────────────────────
export function creditScoreOf(db, id, u) {
  // next78: counts are generated non-negative integers — a
  // negative/string defaults must never boost score/limit,
  // and a future created must never hold shield age.
  const c = u.credit && typeof u.credit === 'object'
    && !Array.isArray(u.credit) ? u.credit : {};
  const cnt = v => (typeof v === 'number' && Number.isFinite(v) && v > 0)
    ? Math.min(100000, Math.floor(v)) : 0;
  const born = Number.isFinite(u.created) && u.created > 0
    && u.created <= Date.now() + 3600e3 ? u.created : Date.now();
  const ageDays = Math.max(0, Math.min(100,
    Math.floor((Date.now() - born) / 864e5)));
  const flags = (db.sanctionFlags || [])
    .filter(f => f.from === id && f.status === 'open').length;
  const score = Math.max(250, Math.min(850, 500 + ageDays +
    cnt(c.repaid) * 15 - cnt(c.defaults) * 80 - flags * 20 -
    Math.round(heatOf(u) / 2) +
    Math.min(100, Math.floor(netWorthOf(db, id, u).total / 1_000_000))));
  u.creditScore = score;
  return score;
}
const loanRate = score => score >= 700 ? 0.003 : score >= 550 ? 0.005
  : score >= 400 ? 0.008 : 0.01; // per day
export function accrueDebts(u, now = Date.now()) {
  for (const d of u.debts || []) {
    const days = Math.max(0, (now - (d.lastAccrual || d.borrowedAt)) / 864e5);
    if (days > 0 && d.owed > 0) {
      d.owed = Math.round(d.owed * Math.pow(1 + d.rate, days));
      d.lastAccrual = now;
    }
  }
  return u.debts || [];
}
// Default settlement: collateral seized toward the debt, remainder
// stays owed (alt-escape fails: debt lives on the identity record
// and travels on realm import), heat + credit consequences.
export function settleDefaults(db, id, u, now = Date.now()) {
  accrueDebts(u, now);
  const notes = [];
  for (const d of [...(u.debts || [])]) {
    if (d.owed <= 0 || now <= d.dueAt + 3 * 864e5 || d.defaulted) continue;
    d.defaulted = true;
    u.credit ??= {}; u.credit.defaults = (u.credit.defaults || 0) + 1;
    let seized = 0;
    if (d.collateral === 'bank' && (u.bankLocked || 0) > 0) {
      seized = Math.min(d.owed, u.bankLocked, u.bank || 0);
      u.bank -= seized; u.bankLocked -= seized;
    } else if (d.collateral?.startsWith('land:')) {
      const plot = d.collateral.slice(5);
      if ((u.land?.[plot] || 0) > 0) { u.land[plot]--;
        seized = Math.min(d.owed, 270000); }
    } else if (d.collateral?.startsWith('car:')) {
      const car = d.collateral.slice(4);
      if ((u.cars?.[car] || 0) > 0) { u.cars[car]--;
        seized = Math.min(d.owed, 210000); }
    }
    if (seized > 0) {
      d.owed -= seized;
      if (d.lender === 'clan') { const g = gangOf(db, id);
        if (g) g.treasury = (g.treasury || 0) + seized; }
      else treasuryIn(db, seized, { kind: 'loan', from: id,
        detail: `default collateral seizure ${d.id}` });
      recordLedger(db, { kind: 'seizure', from: id,
        to: `treasury:${d.lender}`, amount: seized,
        detail: `loan default seizure ${d.id}` });
    }
    if (d.lender === 'clan') { const g = gangOf(db, id);
      if (g) { g.heat = Math.min(100, (g.heat || 0) + 5);
        g.rep = Math.max(0, (g.rep || 0) - 2); } }
    addHeat(u, 10);
    notes.push(`🚨 *DEFAULT* on loan ${d.id}: collateral seized ${fmt(seized)}, still owed ${fmt(d.owed)}, heat +10, credit hit. Debt follows your identity across realms — a fresh alt starts at the bottom of the ladder, not clean.`);
    if (d.owed <= 0) u.debts = u.debts.filter(x => x !== d);
  }
  return notes;
}
cmd('loan',
  'Debt & credit: borrow/repay/bail bond/clan credit, interest, collateral, default (.loan [borrow <amt> [bank|land|car|clan]|repay <amt|all>|bailbond])',
  ctx => {
    const db = ctx.peace.db, u = ctx.u;
    const sub = (ctx.args[0] || '').toLowerCase();
    const defaultNotes = settleDefaults(db, ctx.from, u);
    const score = creditScoreOf(db, ctx.from, u);
    const limit = Math.max(0, Math.min(20_000_000, (score - 300) * 20000));
    const owed = (u.debts || []).reduce((a, d) => a + d.owed, 0);
    if (!sub || sub === 'status') {
      if (ctx.args.length > 1)
        return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — usage: .loan · .loan borrow <amt> [bank|land|car|clan] · .loan repay <amt|all> · .loan bailbond`,
          [B('🏦 Loan', '.loan')]);
      return R(`🏦 *CREDIT — score ${score}/850* · limit ${fmt(limit)} · rate ${(loanRate(score) * 100).toFixed(1)}%/day\n` +
        (defaultNotes.length ? defaultNotes.join('\n') + '\n' : '') +
        ((u.debts || []).length
          ? (u.debts || []).map(d => `│ ${d.id}: owed ${fmt(d.owed)} (principal ${fmt(d.principal)}, lender ${d.lender}, collateral ${d.collateral || 'none'}, due ${new Date(d.dueAt).toLocaleDateString('en-GB')}${d.defaulted ? ' DEFAULTED' : ''})`).join('\n')
          : '│ No debts. Clean slate earns cheaper credit.') +
        `\nBorrow: .loan borrow <amt> [bank|land|car|clan] — collateral locks, clan credit draws your syndicate treasury.\n` +
        `Bail bond: .loan bailbond posts court bail as debt (+10% fee). Repay: .loan repay <amt|all>.`,
        [B('💸 Repay all', '.loan repay all'), B('⚖️ Bail bond', '.loan bailbond'),
         B('Σ Net worth', '.networth')]);
    }
    if (sub === 'bailbond') {
      // servercap22: one bond truth (geography bailBondOf) — a
      // corrupt negative/Infinity bail can never post as debt.
      const bond = bailBondOf(u);
      if (!bond) return R('⚖️ No open case or jail bail to bond. Bail bonds post an existing bail as debt — .court shows your case.',
        [B('⚖️ Court', '.court'), B('🏦 Loan', '.loan')]);
      const fee = Math.round(bond * 0.1);
      const node = locationOf(u).node.id;
      treasuryIn(db, bond, { to: `city:${node}`, kind: 'loan',
        from: ctx.from, detail: 'bail bond posted to court' });
      u.debts ??= [];
      const d = { id: 'LN' + Math.random().toString(36).slice(2, 8).toUpperCase(),
        principal: bond + fee, owed: bond + fee, lender: 'system',
        collateral: 'none', rate: loanRate(score),
        borrowedAt: Date.now(), lastAccrual: Date.now(),
        dueAt: Date.now() + 3 * 864e5, kind: 'bailbond' };
      u.debts.push(d);
      delete u.case; delete u.jailUntil; delete u.jailBail;
      u.heat = Math.max(0, Math.min(100, typeof u.heat === 'number' && Number.isFinite(u.heat) ? u.heat : 0) - 20);
      return R(`⚖️ *BAIL BOND POSTED* — ${fmt(bond)} to ${nodeOf(node).name} court, case closed, heat −20.\n` +
        `Debt ${d.id}: owed ${fmt(d.owed)} (bond + 10% fee ${fmt(fee)}), due in 3 days at ${(d.rate * 100).toFixed(1)}%/day. Repay: .loan repay all`,
        [B('💸 Repay all', '.loan repay all'), B('🏦 Loan', '.loan')]);
    }
    if (sub === 'borrow') {
      const amt = amtOf(ctx.args[1]);
      const collateral = (ctx.args[2] || 'none').toLowerCase();
      if (ctx.args.length > 3 || !(amt > 0) || amt === Infinity ||
          !['none', 'bank', 'land', 'car', 'clan'].includes(collateral))
        return R('🏦 Usage: .loan borrow <amount> [bank|land|car|clan] — e.g. .loan borrow 500k bank (collateral locks until repaid)',
          [B('🏦 Loan', '.loan')]);
      if (owed + amt > limit)
        return R(`🏦 Credit limit ${fmt(limit)} (score ${score}) — already owed ${fmt(owed)}. Repay or build score: shifts, clean days, net worth.`,
          [B('💸 Repay all', '.loan repay all'), B('🏦 Loan', '.loan')]);
      let lender = 'system', collat = 'none';
      if (collateral === 'bank') {
        if ((u.bank || 0) - (u.bankLocked || 0) < amt)
          return R(`🏦 Bank collateral needs ${fmt(amt)} free in bank (free ${fmt((u.bank || 0) - (u.bankLocked || 0))}). Deposit first: .deposit all`,
            [B('🏦 Deposit all', '.deposit all'), B('🏦 Loan', '.loan')]);
        u.bankLocked = (u.bankLocked || 0) + amt; collat = 'bank';
      } else if (collateral === 'land' || collateral === 'car') {
        const bag = collateral === 'land' ? u.land : u.cars;
        const id0 = Object.keys(bag || {}).find(k => bag[k] > 0);
        if (!id0) return R(`🏦 No ${collateral} to pledge. Buy one: ${collateral === 'land' ? '.shop land' : '.cars'} — or borrow against bank.`,
          [B('🏦 Loan', '.loan')]);
        collat = `${collateral}:${id0}`;
      } else if (collateral === 'clan') {
        const g = gangOf(db, ctx.from);
        if (!g) return R('🏴‍☠️ Clan credit needs a syndicate — .clan to join or found one.',
          [B('🏴‍☠️ Clan', '.clan')]);
        if ((g.treasury || 0) < amt)
          return R(`🏴‍☠️ ${g.name} treasury holds ${fmt(g.treasury)} — clan credit cannot pay ${fmt(amt)} it does not hold. Deposit: .clan deposit`,
            [B('🏴‍☠️ Clan', '.clan')]);
        g.treasury -= amt; lender = 'clan'; collat = 'clan';
      }
      let paid = amt, reducedNote = '';
      if (lender === 'system') {
        const pay = treasuryPay(db, amt, { kind: 'loan', to: ctx.from,
          detail: `loan principal collateral ${collat}` });
        paid = pay.paid;
        if (pay.reduced) reducedNote = `\n⚠️ Treasury solvency: paid reduced ${fmt(paid)} of ${fmt(amt)} — the reserve cannot lend what it does not hold.`;
        if (!paid) { if (collat === 'bank') u.bankLocked -= amt;
          return R('🏦 System reserve is empty — no phantom loans. Fees/taxes refill it; clan credit may still lend: .loan borrow <amt> clan',
            [B('🏦 Treasury', '.moneyledger treasury')]); }
      } else {
        recordLedger(db, { kind: 'loan', from: 'treasury:clan',
          to: ctx.from, amount: amt, detail: 'clan credit principal' });
      }
      u.wallet = moneyOf(u.wallet) + paid;
      u.debts ??= [];
      const d = { id: 'LN' + Math.random().toString(36).slice(2, 8).toUpperCase(),
        principal: paid, owed: paid, lender, collateral: collat,
        rate: loanRate(score), borrowedAt: Date.now(),
        lastAccrual: Date.now(), dueAt: Date.now() + 7 * 864e5 };
      u.debts.push(d);
      return R(`🏦 *LOAN ${d.id}* — ${fmt(paid)} from ${lender === 'clan' ? 'clan treasury' : 'system reserve'} → wallet ${fmt(u.wallet)}${reducedNote}\n` +
        `Rate ${(d.rate * 100).toFixed(1)}%/day · due ${new Date(d.dueAt).toLocaleDateString('en-GB')} · collateral ${collat}${collat === 'bank' ? ' (locked, unspendable)' : ''}\n` +
        `Default after due+3d seizes collateral; remainder stays owed across realms. Repay early: .loan repay all`,
        [B('💸 Repay all', '.loan repay all'), B('Σ Net worth', '.networth')]);
    }
    if (sub === 'repay') {
      accrueDebts(u);
      if (!(u.debts || []).length)
        return R('🏦 No debts to repay. Clean credit, cheap rates.',
          [B('🏦 Loan', '.loan')]);
      let amt = amtOf(ctx.args[1] || 'all');
      if (ctx.args.length > 2 || !(amt > 0))
        return R('🏦 Usage: .loan repay <amount|all>', [B('🏦 Loan', '.loan')]);
      const totalOwed = u.debts.reduce((a, d) => a + d.owed, 0);
      amt = Math.min(amt === Infinity ? totalOwed : amt, totalOwed);
      const pay = payFrom(u, amt);
      if (!pay.ok)
        return R(`🏦 Repay ${fmt(amt)} needs pocket+free bank — pocket ${fmt(u.wallet)} · bank ${fmt(u.bank)} (${fmt(u.bankLocked || 0)} locked as collateral). Earn: .work · .biz collect`,
          [B('💼 Work', '.work'), B('🏦 Loan', '.loan')]);
      let left = amt; const cleared = [];
      for (const d of [...u.debts]) {
        if (left <= 0) break;
        const part = Math.min(left, d.owed);
        d.owed -= part; left -= part;
        if (d.lender === 'clan') { const g = gangOf(db, ctx.from);
          if (g) g.treasury = (g.treasury || 0) + part;
          recordLedger(db, { kind: 'loan', from: ctx.from,
            to: 'treasury:clan', amount: part, detail: `repay ${d.id}` });
        } else treasuryIn(db, part, { kind: 'loan', from: ctx.from,
          detail: `repay ${d.id}` });
        if (d.owed <= 0) { cleared.push(d.id);
          if (d.collateral === 'bank')
            u.bankLocked = Math.max(0, (u.bankLocked || 0) - d.principal);
          u.debts = u.debts.filter(x => x !== d);
          u.credit ??= {}; u.credit.repaid = (u.credit.repaid || 0) + 1;
        }
      }
      return R(`🏦 *REPAID ${fmt(amt)}*${pullNote(pay, fmt)}${cleared.length ? ` — cleared ${cleared.join(', ')}, collateral unlocked, credit +` : ''}\n` +
        `Still owed ${fmt((u.debts || []).reduce((a, d) => a + d.owed, 0))} · score ${creditScoreOf(db, ctx.from, u)}/850 · wallet ${fmt(u.wallet)}`,
        [B('🏦 Loan', '.loan'), B('Σ Net worth', '.networth')]);
    }
    return R(`🏦 Unknown loan door “${String(ctx.args[0]).slice(0, 40)}” — usage: .loan · .loan borrow <amt> [bank|land|car|clan] · .loan repay <amt|all> · .loan bailbond`,
      [B('🏦 Loan', '.loan')]);
  }, ['debt', 'credit', 'repay']);

// ── 28 Business ownership ──────────────────────────────────────────
export const BIZ_TYPES = {
  stall: { name: 'Market Stall', icon: '🧺', cost: 2_000_000,
    stockCost: 800, sale: 1500, stockCap: 500, staffCap: 3,
    wage: 15000, rent: 20000, demand: 40 },
  shopfront: { name: 'Shopfront', icon: '🏪', cost: 8_000_000,
    stockCost: 2000, sale: 3800, stockCap: 1500, staffCap: 6,
    wage: 25000, rent: 60000, demand: 90 },
  restaurant: { name: 'Restaurant', icon: '🍛', cost: 15_000_000,
    stockCost: 3000, sale: 6500, stockCap: 1200, staffCap: 10,
    wage: 30000, rent: 90000, demand: 110 },
  garage: { name: 'Auto Garage', icon: '🔧', cost: 12_000_000,
    stockCost: 5000, sale: 11000, stockCap: 600, staffCap: 8,
    wage: 35000, rent: 70000, demand: 45 },
  studio: { name: 'Creative Studio', icon: '🎬', cost: 10_000_000,
    stockCost: 4000, sale: 9500, stockCap: 500, staffCap: 6,
    wage: 40000, rent: 65000, demand: 40 },
  logistics: { name: 'Logistics Depot', icon: '🚚', cost: 25_000_000,
    stockCost: 6000, sale: 12500, stockCap: 2000, staffCap: 12,
    wage: 30000, rent: 120000, demand: 130 },
};
cmd('biz',
  'Business ownership: open/stock/staff/collect/upgrade/close — income from customers (city/market), never minted (.biz [open <type>|stock <n>|staff hire|collect])',
  ctx => {
    const db = ctx.peace.db, u = ctx.u;
    // Door guard (next65): junk biz records internal'd .biz
    // and over-cap stock/staff rendered past every cap;
    // sanitizeUserState counts fields, the door honours the
    // type caps it owns.
    u.biz = (Array.isArray(u.biz) ? u.biz : [])
      .filter(b => b && typeof b === 'object' && !Array.isArray(b))
      .slice(0, 3);
    for (const b of u.biz) {
      const bt = BIZ_TYPES[b.type] || BIZ_TYPES.stall;
      b.level = Math.min(100, Math.max(1,
        Number.isFinite(b.level) ? Math.floor(b.level) : 1));
      b.stock = Math.min(bt.stockCap * b.level,
        Number.isFinite(b.stock) && b.stock > 0
          ? Math.floor(b.stock) : 0);
      b.staff = Math.min(bt.staffCap,
        Number.isFinite(b.staff) && b.staff > 0
          ? Math.floor(b.staff) : 0);
      b.till = moneyOf(b.till);
    }
    const sub = (ctx.args[0] || '').toLowerCase();
    const node = locationOf(u).node;
    const season = econSeasonOf(db);
    if (!sub || sub === 'status') {
      if (ctx.args.length > 1)
        return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — usage: .biz · .biz open <type> · .biz stock <n> · .biz staff hire|fire · .biz collect · .biz upgrade · .biz close`,
          [B('🏪 Business', '.biz')]);
      const mine = u.biz.map((b, i) => {
        const t = BIZ_TYPES[b.type] || BIZ_TYPES.stall;
        return `│ ${i + 1}. ${t.icon} *${t.name}* Lv${b.level || 1} @ ${nodeOf(b.node).name} — stock ${b.stock}/${t.stockCap} · staff ${b.staff}/${t.staffCap} · till ${fmt(b.till)}`;
      }).join('\n');
      return R(`🏪 *BUSINESS — customers pay, nobody mints*\n` +
        (mine ? mine + '\n' : '│ No business yet. Extend your shop/land/career into ownership:\n') +
        Object.entries(BIZ_TYPES).map(([id, t]) =>
          `│ ${t.icon} .biz open ${id} — ${t.name} ${fmt(t.cost)} · demand ~${t.demand}/day @ ${fmt(t.sale)} · rent ${fmt(t.rent)}/day`).join('\n') +
        `\n📍 ${node.name} prices ×${node.price} · ${season.name} (${season.note})\n` +
        `Stock from suppliers (.biz stock <n>), staff wages/theft risk, collect revenue − rent − wages − tax. Max 3 businesses.`,
        [B('🧺 Open stall', '.biz open stall'), B('💸 Collect', '.biz collect'),
         B('Σ Net worth', '.networth')]);
    }
    if (sub === 'open') {
      const type = (ctx.args[1] || '').toLowerCase();
      const t = BIZ_TYPES[type];
      if (!t || ctx.args.length > 3)
        return R(`🏪 Open what? ${Object.keys(BIZ_TYPES).join(' · ')} — e.g. .biz open stall`,
          [B('🏪 Business', '.biz')]);
      if (u.biz.length >= 3)
        return R('🏪 Three businesses max — close or upgrade one first (.biz close).',
          [B('🏪 Business', '.biz')]);
      if ((ctx.args[2] || '').toLowerCase() !== 'confirm')
        return R(`🏪 *Open ${t.icon} ${t.name} in ${node.name}?* Cost ${fmt(t.cost)} (permits to city, equipment yours), rent ${fmt(Math.round(t.rent * node.price))}/day, demand ~${t.demand} sales/day at ${fmt(t.sale)}.\nNothing charged yet — confirm to open.`,
          [B(`✅ Open ${t.name}`, `.biz open ${type} confirm`),
           B('🏪 Business', '.biz')]);
      const pay = payFrom(u, t.cost);
      if (!pay.ok)
        return R(`🏪 ${t.name} costs ${fmt(t.cost)} — pocket ${fmt(u.wallet)} + free bank ${fmt(Math.max(0, u.bank - (u.bankLocked || 0)))}. Earn: .work · .loan borrow`,
          [B('🏦 Loan', '.loan'), B('💼 Work', '.work')]);
      treasuryIn(db, Math.round(t.cost * 0.2), { to: `city:${node.id}`,
        kind: 'biz', from: ctx.from, detail: `${type} permits` });
      treasuryIn(db, t.cost - Math.round(t.cost * 0.2), { kind: 'biz',
        from: ctx.from, detail: `${type} equipment/lease` });
      u.biz.push({ id: 'BZ' + Math.random().toString(36).slice(2, 8).toUpperCase(),
        type, node: node.id, level: 1, stock: 0, stockCost: t.stockCost,
        equip: Math.round(t.cost * 0.6), equipAt: Date.now(),
        till: 0, staff: 0, openedAt: Date.now(),
        lastCollectAt: Date.now() });
      return R(`🏪 *${t.icon} ${t.name} OPEN in ${node.name}*${pullNote(pay, fmt)}\n` +
        `Stock it: .biz stock 50 (${fmt(t.stockCost)}/unit from suppliers) · staff: .biz staff hire · collect daily: .biz collect\n` +
        `Customers pay from the ${node.name} city fund/market — if the city is broke, sales pay reduced and say so.`,
        [B('📦 Stock 50', '.biz stock 50'), B('👥 Hire staff', '.biz staff hire'),
         B('🏪 Business', '.biz')]);
    }
    const b = u.biz[0];
    if (!b) return R('🏪 No business yet — .biz lists types, .biz open stall starts one.',
      [B('🧺 Open stall', '.biz open stall'), B('🏪 Business', '.biz')]);
    const t = BIZ_TYPES[b.type] || BIZ_TYPES.stall;
    if (sub === 'stock') {
      const qty = amtOf(ctx.args[1]);
      if (ctx.args.length > 2 || !(qty > 0) || qty === Infinity)
        return R(`📦 Usage: .biz stock <qty> — ${fmt(t.stockCost)}/unit, cap ${t.stockCap} (have ${b.stock})`,
          [B('🏪 Business', '.biz')]);
      const room = t.stockCap * (b.level || 1) - b.stock;
      const buy = Math.min(qty, room);
      if (buy <= 0) return R(`📦 Stock full (${b.stock}). Sell through .biz collect or upgrade.`,
        [B('💸 Collect', '.biz collect')]);
      const cost = buy * t.stockCost;
      const pay = payFrom(u, cost);
      if (!pay.ok)
        return R(`📦 ${buy} units cost ${fmt(cost)} — pocket ${fmt(u.wallet)} + free bank. Stock is bought, never duplicated.`,
          [B('💰 Wallet', '.wallet')]);
      treasuryIn(db, cost, { to: `city:${b.node}`, kind: 'biz',
        from: ctx.from, detail: `${b.type} supplier stock x${buy}` });
      b.stock += buy; b.stockCost = t.stockCost;
      return R(`📦 *Stocked ${buy} units* for ${fmt(cost)}${pullNote(pay, fmt)} — stock ${b.stock}, paid to ${nodeOf(b.node).name} suppliers/city fund.\nCollect sales: .biz collect`,
        [B('💸 Collect', '.biz collect'), B('🏪 Business', '.biz')]);
    }
    if (sub === 'staff') {
      const act = (ctx.args[1] || '').toLowerCase();
      if (ctx.args.length > 2 || !['hire', 'fire'].includes(act))
        return R(`👥 Usage: .biz staff hire|fire — staff ${b.staff}/${t.staffCap}, wage ${fmt(t.wage)}/day each. Staff lift demand; absent owners risk till skim.`,
          [B('👥 Hire staff', '.biz staff hire'), B('🏪 Business', '.biz')]);
      if (act === 'hire') {
        if (b.staff >= t.staffCap)
          return R(`👥 Staff full (${b.staff}/${t.staffCap}) — upgrade for more slots.`,
            [B('⬆️ Upgrade', '.biz upgrade')]);
        b.staff++;
        return R(`👥 *Staff hired* — ${b.staff}/${t.staffCap} at ${fmt(t.wage)}/day. Demand up; keep collecting or the till gets skimmed.`,
          [B('💸 Collect', '.biz collect'), B('🏪 Business', '.biz')]);
      }
      if (!b.staff) return R('👥 No staff to fire.', [B('🏪 Business', '.biz')]);
      b.staff--;
      return R(`👥 Staff let go — ${b.staff}/${t.staffCap} remain. Wages fall, demand falls with them.`,
        [B('🏪 Business', '.biz')]);
    }
    if (sub === 'collect') {
      if (ctx.args.length > 1)
        return R('⚠️ Extra words — bare .biz collect settles sales/rent/wages/tax.',
          [B('💸 Collect', '.biz collect')]);
      const now = Date.now();
      const days = Math.min(7, Math.max(0,
        (now - (b.lastCollectAt || now)) / 864e5));
      const bnode = nodeOf(b.node);
      const demand = Math.floor(t.demand * (b.level || 1) * days *
        bnode.price * (1 + b.staff * 0.15) *
        (season.id === 'festival' || season.id === 'boom' ? 1.2 : 1));
      const sold = Math.min(b.stock, demand);
      const gross = sold * t.sale;
      // Customers pay from city fund first, system reserve second —
      // solvency-capped, honest reduced, never minted.
      let paid = 0;
      if (gross > 0) {
        const cityPay = treasuryPay(db, gross, { from: `city:${b.node}`,
          kind: 'biz', to: ctx.from, detail: `${b.type} customer sales x${sold}` });
        paid += cityPay.paid;
        if (paid < gross) {
          const sysPay = treasuryPay(db, gross - paid, { kind: 'biz',
            to: ctx.from, detail: `${b.type} market sales x${sold}` });
          paid += sysPay.paid;
        }
      }
      b.stock -= sold; b.till = moneyOf(b.till) + paid;
      // Staff theft: absent owner + staff + fat till = bounded skim.
      let skim = 0;
      if (b.staff > 0 && days >= 2 && b.till > 0) {
        skim = Math.min(b.till,
          Math.round(b.till * 0.02 * b.staff * Math.min(days, 5)));
        b.till -= skim;
        recordLedger(db, { kind: 'biz', from: ctx.from, to: 'staff:skim',
          amount: skim, detail: `${b.type} staff theft skim` });
      }
      const rent = Math.round(t.rent * bnode.price * days);
      const wages = Math.round(t.wage * b.staff * days);
      const tax = Math.round(paid * taxRateOf(db, b.node));
      const costs = rent + wages + tax;
      const payout = Math.max(0, b.till - costs);
      const shortfall = Math.max(0, costs - b.till);
      if (tax > 0) treasuryIn(db, tax, { to: `city:${b.node}`,
        kind: 'tax', from: ctx.from, detail: `${b.type} sales tax` });
      if (rent + wages > 0) treasuryIn(db, rent + wages,
        { to: `city:${b.node}`, kind: 'biz', from: ctx.from,
          detail: `${b.type} rent+wages` });
      b.till = 0; b.lastCollectAt = now;
      u.wallet = moneyOf(u.wallet) + payout;
      if (shortfall > 0) u.taxArrears = moneyOf(u.taxArrears) + shortfall;
      return R(`🏪 *COLLECT — ${t.icon} ${t.name}* (${days.toFixed(1)}d, ${bnode.name}, ${season.name})\n` +
        `Sales: ${sold} units · revenue ${fmt(paid)}${paid < gross ? ` (reduced from ${fmt(gross)} — city/market solvency)` : ''} · stock left ${b.stock}\n` +
        (skim ? `🕵️ Staff theft skim ${fmt(skim)} — absent ${days.toFixed(0)}d with ${b.staff} staff. Collect oftener or staff leaner.\n` : '') +
        `− Rent ${fmt(rent)} − wages ${fmt(wages)} − tax ${fmt(tax)} → *payout ${fmt(payout)}* → wallet ${fmt(u.wallet)}` +
        (shortfall ? `\n⚠️ Shortfall ${fmt(shortfall)} added to tax arrears (.tax pay).` : ''),
        [B('📦 Stock 50', '.biz stock 50'), B('🏪 Business', '.biz'),
         B('🧾 Tax', '.tax')]);
    }
    if (sub === 'upgrade') {
      const cost = Math.round(t.cost * 0.8 * (b.level || 1));
      const pay = payFrom(u, cost);
      if (!pay.ok)
        return R(`⬆️ Upgrade to Lv${(b.level || 1) + 1} costs ${fmt(cost)} — pocket ${fmt(u.wallet)} + free bank.`,
          [B('🏪 Business', '.biz')]);
      treasuryIn(db, cost, { kind: 'biz', from: ctx.from,
        detail: `${b.type} upgrade` });
      b.level = (b.level || 1) + 1;
      b.equip = moneyOf(b.equip) + Math.round(cost * 0.6);
      b.equipAt = Date.now();
      return R(`⬆️ *${t.name} Lv${b.level}*${pullNote(pay, fmt)} — demand/stock cap scaled, equipment refreshed.`,
        [B('💸 Collect', '.biz collect'), B('🏪 Business', '.biz')]);
    }
    if (sub === 'close') {
      const stockVal = Math.round(b.stock * t.stockCost * 0.6);
      const equipVal = Math.round(moneyOf(b.equip) * 0.5);
      const pay = treasuryPay(db, stockVal + equipVal + moneyOf(b.till),
        { kind: 'biz', to: ctx.from, detail: `${b.type} closure sale` });
      u.wallet = moneyOf(u.wallet) + pay.paid;
      u.biz = u.biz.filter(x => x !== b);
      return R(`🏪 *${t.name} closed* — stock/equipment/till sold for ${fmt(pay.paid)}${pay.reduced ? ' (reduced: reserve solvency)' : ''} → wallet ${fmt(u.wallet)}.`,
        [B('🏪 Business', '.biz'), B('💰 Wallet', '.wallet')]);
    }
    return R(`🏪 Unknown business door “${String(ctx.args[0]).slice(0, 40)}” — usage: .biz · .biz open <type> · .biz stock <n> · .biz staff hire|fire · .biz collect · .biz upgrade · .biz close`,
      [B('🏪 Business', '.biz')]);
  }, ['company', 'shopfront', 'enterprise']);

// ── 29 Tax / public works ──────────────────────────────────────────
export function taxRateOf(db, nodeId) {
  const n = nodeOf(nodeId);
  const set = db.cityTax?.[nodeId];
  const base = typeof set === 'number' && Number.isFinite(set)
    ? set : 0.03 + n.police * 0.01 + n.hospital * 0.005;
  return Math.max(0, Math.min(0.3, base));
}
export function worksOf(db, nodeId) {
  db.cityWorks ??= {};
  const w = db.cityWorks[nodeId] ??= { hospital: 0, road: 0, police: 0, events: 0 };
  for (const k of ['hospital', 'road', 'police', 'events'])
    w[k] = typeof w[k] === 'number' && Number.isFinite(w[k])
      ? Math.max(0, Math.min(5, Math.floor(w[k]))) : 0;
  return w;
}
export function revoltPressure(db, nodeId) {
  const w = worksOf(db, nodeId);
  const works = w.hospital + w.road + w.police + w.events;
  const corr = db.cityCorruption?.[nodeId];
  return Math.max(0, Math.round(
    (typeof corr === 'number' && Number.isFinite(corr)
      ? Math.min(100000, Math.max(0, corr)) : 0) +
    taxRateOf(db, nodeId) * 200 - works * 3));
}
const authority = ctx => ctx.isOwner || ctx.isAdmin ||
  ctx.peace.db.president === ctx.from ||
  ['boss', 'coboss'].includes(
    gangOf(ctx.peace.db, ctx.from)?.ranks?.[ctx.from]);
cmd('tax',
  'City tax & public works: rate, fund, hospital/road/police/events, arrears, corruption/audit/revolt (.tax [pay <amt>|works <kind>|rate <pct>|skim <amt>|audit|revolt])',
  ctx => {
    const db = ctx.peace.db, u = ctx.u;
    ensureTreasury(db);
    const node = locationOf(u).node;
    const sub = (ctx.args[0] || '').toLowerCase();
    // Daily property assessment: land/cars owe city tax; arrears are
    // a lien on net worth and travel on realm import (no evasion by
    // bringing an account from a lax realm).
    const day = Math.floor((Date.now() + 3600e3) / 864e5);
    if (u.lastTaxDay !== day) {
      const nw = netWorthOf(db, ctx.from, u);
      const due = Math.round((nw.land + nw.cars) * taxRateOf(db, node.id) / 30);
      if (u.lastTaxDay && due > 0)
        u.taxArrears = moneyOf(u.taxArrears) + due;
      u.lastTaxDay = day;
    }
    const fund = moneyOf(db.cityFunds[node.id]);
    const w = worksOf(db, node.id);
    const pressure = revoltPressure(db, node.id);
    if (!sub || sub === 'status') {
      if (ctx.args.length > 1)
        return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — usage: .tax · .tax pay <amt|all> · .tax works <hospital|road|police|events> · .tax rate <pct> · .tax audit · .tax revolt`,
          [B('🧾 Tax', '.tax')]);
      return R(`🧾 *${node.name} CITY TAX — rate ${(taxRateOf(db, node.id) * 100).toFixed(1)}%*\n` +
        `City fund: ${fmt(fund)} (rent/paycheck/business tax + permits land here)\n` +
        `Public works: 🏥 hospital Lv${w.hospital} (treatment −${w.hospital * 10}%) · 🛣️ road Lv${w.road} (travel −${w.road * 5}%) · 🚔 police Lv${w.police} (checkpoint +${w.police * 2}%) · 🎉 events Lv${w.events} (work +${w.events * 3}%)\n` +
        `Your arrears: ${fmt(u.taxArrears || 0)} (.tax pay all) · corruption index ${Math.round(db.cityCorruption?.[node.id] || 0)} · revolt pressure ${pressure}/100${pressure >= 50 ? ' 🔥 REVOLT READY — .tax revolt' : ''}\n` +
        `Authority: .tax works <kind> spends fund · .tax rate <pct> · .tax skim <amt> (corruption — citizens audit). Geography prices it: ${node.name} ×${node.price}, police ${node.police}/3, hospital tier ${node.hospital}.`,
        [B('💸 Pay arrears', '.tax pay all'), B('🏥 Fund hospital', '.tax works hospital'),
         B('🔍 Audit city', '.tax audit')]);
    }
    if (sub === 'pay') {
      let amt = amtOf(ctx.args[1] || 'all');
      if (ctx.args.length > 2 || !(amt > 0))
        return R('🧾 Usage: .tax pay <amount|all>', [B('🧾 Tax', '.tax')]);
      amt = Math.min(amt === Infinity ? moneyOf(u.taxArrears) : amt,
        moneyOf(u.taxArrears));
      if (!amt) return R('🧾 No tax arrears. The city thanks you.',
        [B('🧾 Tax', '.tax')]);
      const pay = payFrom(u, amt);
      if (!pay.ok)
        return R(`🧾 Arrears ${fmt(amt)} — pocket ${fmt(u.wallet)} + free bank. Arrears lien your net worth until paid.`,
          [B('💼 Work', '.work')]);
      u.taxArrears -= amt;
      treasuryIn(db, amt, { to: `city:${node.id}`, kind: 'tax',
        from: ctx.from, detail: 'arrears paid' });
      return R(`🧾 *Tax arrears paid ${fmt(amt)}*${pullNote(pay, fmt)} → ${node.name} city fund ${fmt(db.cityFunds[node.id])}. Arrears left ${fmt(u.taxArrears)}.`,
        [B('🧾 Tax', '.tax'), B('💰 Wallet', '.wallet')]);
    }
    if (sub === 'works') {
      const kind = (ctx.args[1] || '').toLowerCase();
      if (!['hospital', 'road', 'police', 'events'].includes(kind) ||
          ctx.args.length > 2)
        return R('🏗️ Usage: .tax works <hospital|road|police|events> — authority spends the city fund.',
          [B('🧾 Tax', '.tax')]);
      if (!authority(ctx))
        return R('🏗️ Spending public money needs authority (owner/admin/president/clan Boss). Citizens: .tax audit keeps them honest.',
          [B('🔍 Audit city', '.tax audit')]);
      if (w[kind] >= 5) return R(`🏗️ ${kind} works maxed Lv5 in ${node.name}.`,
        [B('🧾 Tax', '.tax')]);
      const cost = 500_000 * (w[kind] + 1);
      if (fund < cost)
        return R(`🏗️ ${kind} Lv${w[kind] + 1} costs ${fmt(cost)} — city fund holds ${fmt(fund)}. Tax income refills it (rent/paycheck/business).`,
          [B('🧾 Tax', '.tax')]);
      db.cityFunds[node.id] -= cost; w[kind]++;
      recordLedger(db, { kind: 'tax', from: `treasury:city:${node.id}`,
        to: `works:${kind}`, amount: cost,
        detail: `${node.id} ${kind} works Lv${w[kind]}` });
      return R(`🏗️ *${node.name} ${kind} works Lv${w[kind]}* — paid ${fmt(cost)} from city fund (${fmt(db.cityFunds[node.id])} left). Effect live: ${{ hospital: 'treatment cheaper', road: 'travel cheaper', police: 'checkpoints hotter', events: 'work pay up' }[kind]}.`,
        [B('🧾 Tax', '.tax'), B('📍 Where am I', '.whereami')]);
    }
    if (sub === 'rate') {
      const pct = Number(ctx.args[1]);
      if (!authority(ctx))
        return R('🧾 Setting the tax rate needs authority (owner/admin/president/clan Boss).',
          [B('🧾 Tax', '.tax')]);
      if (!Number.isFinite(pct) || pct < 0 || pct > 30 || ctx.args.length > 2)
        return R('🧾 Usage: .tax rate <0-30> — percent. High rates feed revolt pressure.',
          [B('🧾 Tax', '.tax')]);
      (db.cityTax ??= {})[node.id] = pct / 100;
      return R(`🧾 *${node.name} tax rate set ${pct}%* — revolt pressure now ${revoltPressure(db, node.id)}/100. Works spending cools it; corruption heats it.`,
        [B('🧾 Tax', '.tax')]);
    }
    if (sub === 'skim') {
      const amt = amtOf(ctx.args[1]);
      if (!authority(ctx))
        return R('🕵️ Skimming the city fund needs authority — and leaves evidence. Citizens audit.',
          [B('🔍 Audit city', '.tax audit')]);
      if (!(amt > 0) || amt === Infinity || ctx.args.length > 2)
        return R('🕵️ Usage: .tax skim <amount> — corruption gameplay: money now, audit/revolt later.',
          [B('🧾 Tax', '.tax')]);
      const taken = Math.min(amt, fund);
      if (!taken) return R(`🕵️ ${node.name} city fund is empty — nothing to skim.`,
        [B('🧾 Tax', '.tax')]);
      db.cityFunds[node.id] -= taken;
      u.wallet = moneyOf(u.wallet) + taken;
      db.cityCorruption ??= {}; db.citySkim ??= {}; db.citySkimmer ??= {};
      db.cityCorruption[node.id] = (db.cityCorruption[node.id] || 0) +
        Math.ceil(taken / 100_000);
      db.citySkim[node.id] = moneyOf(db.citySkim[node.id]) + taken;
      db.citySkimmer[node.id] = ctx.from;
      addHeat(u, 5);
      recordLedger(db, { kind: 'tax', from: `treasury:city:${node.id}`,
        to: ctx.from, amount: taken, detail: 'corruption skim' });
      return R(`🕵️ *Skimmed ${fmt(taken)}* from ${node.name} city fund → wallet ${fmt(u.wallet)}. Corruption index ${Math.round(db.cityCorruption[node.id])}, revolt pressure ${revoltPressure(db, node.id)}/100, heat +5. Citizens can .tax audit — evidence is on the ledger.`,
        [B('🧾 Tax', '.tax')]);
    }
    if (sub === 'audit') {
      const corruption = db.cityCorruption?.[node.id] || 0;
      if (!corruption)
        return R(`🔍 *Audit clean* — ${node.name} books balance, corruption index 0, fund ${fmt(fund)}. Works: hospital ${w.hospital} · road ${w.road} · police ${w.police} · events ${w.events}.`,
          [B('🧾 Tax', '.tax')]);
      const skimmed = moneyOf(db.citySkim?.[node.id]);
      const recovered = Math.min(skimmed,
        treasuryPay(db, Math.round(skimmed * 0.5), { kind: 'tax',
          to: `city:${node.id}`, detail: 'audit recovery' }).paid);
      db.cityFunds[node.id] = moneyOf(db.cityFunds[node.id]) + recovered;
      db.cityCorruption[node.id] = Math.floor(corruption / 2);
      if (db.citySkim) db.citySkim[node.id] =
        Math.max(0, skimmed - recovered * 2);
      const skimmer = db.citySkimmer?.[node.id];
      const su = skimmer && skimmer !== ctx.botJid ? existingOperative(ctx.peace, skimmer) : null;
      if (su) addHeat(su, 10);
      return R(`🔍 *AUDIT EXPOSED corruption in ${node.name}* — index was ${Math.round(corruption)}, skimmed ${fmt(skimmed)} on the ledger.\n` +
        `Recovered ${fmt(recovered)} to the city fund (now ${fmt(db.cityFunds[node.id])}), corruption halved, skimmer heat +10. Revolt pressure ${revoltPressure(db, node.id)}/100.`,
        [B('🧾 Tax', '.tax'), B('📒 Ledger audit', '.moneyledger audit')]);
    }
    if (sub === 'revolt') {
      if (pressure < 50)
        return R(`✊ Revolt pressure ${pressure}/100 in ${node.name} — not ripe. Corruption + high tax heat it; public works cool it.`,
          [B('🔍 Audit city', '.tax audit'), B('🧾 Tax', '.tax')]);
      const seized = Math.round(fund * 0.25);
      db.cityFunds[node.id] = fund - seized;
      (db.cityTax ??= {})[node.id] = taxRateOf(db, node.id) / 2;
      if (db.cityCorruption) db.cityCorruption[node.id] = 0;
      if (db.citySkim) db.citySkim[node.id] = 0;
      // Seized fund redistributes to citizens present in this realm.
      const citizens = Object.entries(db.users || {})
        .filter(([, x]) => locationOf(x).node.id === node.id);
      const each = citizens.length ? Math.floor(seized / citizens.length) : 0;
      for (const [, x] of citizens) x.wallet = moneyOf(x.wallet) + each;
      recordLedger(db, { kind: 'tax', from: `treasury:city:${node.id}`,
        to: 'citizens', amount: seized,
        detail: `${node.id} tax revolt redistribution` });
      return R(`✊ *TAX REVOLT in ${node.name}!* Pressure ${pressure}/100 broke: rate halved to ${(taxRateOf(db, node.id) * 100).toFixed(1)}%, corruption purged, ${fmt(seized)} seized from the fund and split ${fmt(each)} each to ${citizens.length} citizen(s) present.`,
        [B('🧾 Tax', '.tax'), B('💰 Wallet', '.wallet')]);
    }
    return R(`🧾 Unknown tax door “${String(ctx.args[0]).slice(0, 40)}” — usage: .tax · .tax pay <amt|all> · .tax works <kind> · .tax rate <pct> · .tax skim <amt> · .tax audit · .tax revolt`,
      [B('🧾 Tax', '.tax')]);
  }, ['publicworks', 'citytax']);

// ── 22 Sanction graph / appeal ─────────────────────────────────────
cmd('sanction',
  'Sanction graph: your flags, circular-transfer evidence, appeal false positives (.sanction [appeal <id>])',
  ctx => {
    const db = ctx.peace.db, u = ctx.u;
    const sub = (ctx.args[0] || '').toLowerCase();
    const mine = (db.sanctionFlags || [])
      .filter(f => f.from === ctx.from || f.to === ctx.from);
    if (sub === 'appeal') {
      const id = Number(ctx.args[1]);
      const flag = mine.find(f => f.id === id && f.from === ctx.from);
      if (!flag || ctx.args.length > 2)
        return R('⚖️ Usage: .sanction appeal <flag id> — your open flags are listed by .sanction.',
          [B('👁️ Sanction file', '.sanction')]);
      if (flag.status !== 'open')
        return R(`⚖️ Flag #${id} already ${flag.status}.`,
          [B('👁️ Sanction file', '.sanction')]);
      // False-positive guard re-check: established account, no active
      // sanction now, first flag — ordinary commerce, refund the fee.
      const established = Date.now() - (u.created || 0) > 30 * 864e5;
      const sanctionedNow = !!liveUntil(u.depositSanctionUntil);
      const first = mine.filter(f => f.from === ctx.from).length <= 1;
      if (established && !sanctionedNow && first) {
        flag.status = 'appeal-upheld';
        const refund = treasuryPay(db, flag.fee || 0, { kind: 'fee',
          to: ctx.from, detail: `appeal refund flag ${id}` }).paid;
        u.wallet = moneyOf(u.wallet) + refund;
        u.heat = Math.max(0, (u.heat || 0) - (flag.heat || 0));
        return R(`⚖️ *Appeal upheld* — flag #${id} (${flag.reasons.join(', ')}) read as ordinary commerce: established account, no active sanction, first flag.\nFee refunded ${fmt(refund)}, heat −${flag.heat || 0}. The graph keeps watching; repeat cycles will not read as accidents.`,
          [B('👁️ Sanction file', '.sanction'), B('💰 Wallet', '.wallet')]);
      }
      flag.status = 'appeal-denied';
      return R(`⚖️ *Appeal denied* — flag #${id} evidence stands: ${flag.reasons.join(', ')} (${fmt(flag.amount)}). ${sanctionedNow ? 'Deposit sanction still active.' : !established ? 'Account too new for the established-commerce guard.' : 'Repeat flags are a pattern, not an accident.'} Fee ${fmt(flag.fee || 0)} stays with the treasury.`,
        [B('👁️ Sanction file', '.sanction'), B('⚖️ Court', '.court')]);
    }
    if (sub && sub !== 'status')
      return R(`👁️ Unknown sanction door “${String(ctx.args[0]).slice(0, 40)}” — usage: .sanction · .sanction appeal <id>`,
        [B('👁️ Sanction file', '.sanction')]);
    return doorReply(`👁️ *SANCTION GRAPH FILE*\n` +
      `Heat ${heatOf(u)}/100 · deposit sanction ${liveUntil(u.depositSanctionUntil) ? waitText(u.depositSanctionUntil - Date.now()) + ' left, bank door shut, pocket ' + fmt(u.wallet) + ' exposed' : 'none'} · watchlist ${liveUntil(u.watchlist?.until) ? waitText(u.watchlist.until - Date.now()) + ' left, intercept odds raised' : 'none'}\n` +
      (mine.length ? mine.slice(-6).map(f =>
        `│ Flag #${f.id} ${fmt(f.amount)} — ${f.reasons.join(', ')} · fee ${fmt(f.fee || 0)} · ${f.status}`).join('\n')
        : '│ No graph flags. Circular transfers and sanction funnels get priced (fee + heat), never locked.') +
      `\nAppeal a false positive: .sanction appeal <id> — established, unsanctioned, first flag refunds.`,
      [{ label: '⚖️ Court File', id: '.court watchlist',
         why: 'tail clock, effect, how to shed it' },
       liveUntil(u.depositSanctionUntil) && u.wallet > 0 &&
         { label: '🔐 Seal Pocket in Clan Vault', id: '.clan vault deposit all',
           why: 'bank shut — vault seals, heats your syndicate' },
       { label: '📒 Ledger', id: '.moneyledger', why: 'flags and fees, priced' },
       { label: '💰 Wallet', id: '.wallet', why: 'pocket exposed, bank sealed' }
      ].filter(Boolean).slice(0, 3), 'Sanction file — applied at once');
  }, ['appeal']);

export const ECONOMY_COMMANDS = C;
export { NODES };
