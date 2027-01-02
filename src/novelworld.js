// Novel world domain (audit Phase 8 split, first extraction):
// the scoped novel-world record cleaners — missions/lots/bounties
// escrow, pools, hall/guild/league state — behind one interface.
// novelsystems keeps the command families; this module owns the
// world-record shape so it can be tested without the 76k-line file.
import { ABILITIES, REGIONS } from './jianghu.js';

export const HALL_UPGRADES = {
  infirmary: [1000, 1, '🩹', 'Infirmary', 'Bond returns +5% on claimed hunts'],
  trainingyard: [1500, 2, '🏋️', 'Training Yard', 'Contracted claims bank +5 hunter standing'],
  vault: [2000, 3, '🏦', 'Guild Vault', 'Underwriting pool fees doubled'],
};

export const novelPlain = v => v && typeof v === 'object' && !Array.isArray(v);
export const novelInt = (v, hi = 1000000000000) =>
  Number.isFinite(v) ? Math.min(hi, Math.max(0, Math.floor(v))) : 0;
export const novelStr = (v, cap = 80) =>
  typeof v === 'string' && v.trim() ? v.slice(0, cap) : null;
export const novelCounter = (n, key) => { if (key) n[key] = novelInt(n[key]); };
export const novelCleanPools = list => {
  if (!Array.isArray(list)) return [];
  for (let i = list.length - 1; i >= 0; i--) {
    const x = list[i];
    if (!novelPlain(x)) { list.splice(i, 1); continue; }
    if ('royaltyPool' in x) x.royaltyPool = novelInt(x.royaltyPool);
    if ('pool' in x) x.pool = novelInt(x.pool);
    if ('bonus' in x) x.bonus = novelInt(x.bonus);
    for (const k of ['holder', 'holderName', 'candidate', 'candidateName'])
      if (k in x) x[k] = novelStr(x[k]);
    if ('royaltyCompound' in x) x.royaltyCompound = x.royaltyCompound === true;
    if ('royaltyAuction' in x) {
      const a = x.royaltyAuction;
      x.royaltyAuction = novelPlain(a) && novelStr(a.opener) ? {
        opener: novelStr(a.opener), openerName: novelStr(a.openerName) || 'Someone',
        pool: novelInt(a.pool), bid: novelInt(a.bid),
        bidder: novelStr(a.bidder), bidderName: novelStr(a.bidderName),
        at: Number.isFinite(a.at) ? a.at : 0 } : null;
    }
  }
  if (list.length > 1000) list.splice(0, list.length - 1000);
  return list;
};
// UX43: reprieveBondPools is the one *Pools world key that is a
// rider-keyed MAP, not a list. The world() sweep below ran it
// through novelCleanPools, which returns [] for non-arrays — so a
// pooled escrow was wiped by the very next novel command, and the
// array form handlers then wrote rider props onto never survived
// JSON persistence. Clean it as a map (legacy array props migrate).
export const novelCleanBondPools = v => {
  const out = {};
  if (!v || typeof v !== 'object') return out;
  for (const [k, bp] of Object.entries(v).slice(0, 1000)) {
    if (!novelPlain(bp) || !novelStr(k, 120)) continue;
    const contributors = {};
    if (novelPlain(bp.contributors))
      for (const [ck, cv] of Object.entries(bp.contributors).slice(0, 1000))
        if (novelStr(ck, 120) && novelInt(cv)) contributors[ck] = novelInt(cv);
    const total = novelInt(bp.total);
    if (!total && !Object.keys(contributors).length) continue;
    bp.total = total; bp.contributors = contributors;
    bp.riderName = novelStr(bp.riderName) || 'Someone';
    out[k] = bp; // in place: captured pool refs stay live
  }
  return out;
};

const novelJid = v => /^[\w.-]{1,32}@(s\.whatsapp\.net|lid)$/.test(v || '');
const novelCap = (v, hi) => Number.isFinite(v)
  ? Math.min(hi, Math.max(0, Math.floor(v))) : 0;
const novelStamp = v => Number.isFinite(v) && v > 0
  && v <= Date.now() + 60000 ? v : Date.now();
export const novelWorldClean = (w, scope = 'arena') => {
  const seen = new Set();
  const escrow = (list, keep) => (Array.isArray(list) ? list : [])
    .filter(x => novelPlain(x) && Number.isInteger(x.id)
      && x.id >= 1 && x.id <= 1000000 && !seen.has(x.id)
      && seen.add(x.id) && keep(x)).slice(-200);
  w.missions = escrow(w.missions, m => {
    if (!novelStr(m.title) || !novelJid(m.poster)
        || !Number.isFinite(m.pay) || m.pay < 10000) return false;
    m.title = novelStr(m.title); m.pay = novelCap(m.pay, 10000000);
    m.posterName = novelStr(m.posterName) || 'Someone';
    m.taker = novelJid(m.taker) ? m.taker : null;
    m.worldId = scope; m.characterId = m.poster;
    m.at = novelStamp(m.at); return true;
  });
  w.lots = escrow(w.lots, l => {
    if (!['cores', 'stones', 'ore', 'herbs', 'pills'].includes(l.kind)
        || !novelJid(l.seller) || !Number.isFinite(l.price)
        || l.price < 1000 || !Number.isFinite(l.qty) || l.qty < 1)
      return false;
    l.qty = novelCap(l.qty, 100000);
    l.price = novelCap(l.price, 10000000);
    l.sellerName = novelStr(l.sellerName) || 'Someone';
    l.bidder = novelJid(l.bidder) ? l.bidder : null;
    l.bidderName = l.bidder ? novelStr(l.bidderName) || 'Someone' : null;
    l.worldId = scope; l.characterId = l.seller;
    l.at = novelStamp(l.at); return true;
  });
  w.bounties = escrow(w.bounties, b => {
    if (!novelJid(b.poster) || !novelJid(b.target)
        || !Number.isFinite(b.stones) || b.stones < 100) return false;
    b.stones = novelCap(b.stones, 1000000);
    b.posterName = novelStr(b.posterName) || 'Someone';
    b.targetName = novelStr(b.targetName) || 'Someone';
    b.vendetta = b.vendetta === true; b.at = novelStamp(b.at);
    b.worldId = scope; b.characterId = b.poster;
    for (const k of ['bond', 'underwriteCover', 'poolCover',
        'poolReinsured'])
      if (k in b) { b[k] = novelCap(b[k], 1000000); if (!b[k]) delete b[k]; }
    for (const k of ['bondHunter', 'underwriter', 'contractHunter'])
      if (k in b && !novelJid(b[k])) delete b[k];
    for (const k of ['bondHunterName', 'underwriterName',
        'contractHunterName'])
      if (k in b) b[k] = novelStr(b[k]) || 'Someone';
    b.poolUnderwriter = b.poolUnderwriter === true || undefined;
    if (!b.poolUnderwriter) delete b.poolUnderwriter;
    return true;
  });
  if (!novelPlain(w.library)) w.library = {};
  for (const [id, v] of Object.entries(w.library))
    if (!Object.hasOwn(ABILITIES, id) || !Number.isFinite(v) || v < 1)
      delete w.library[id];
    else w.library[id] = novelCap(v, 1000);
  for (const k of ['treasuries', 'budgets']) {
    if (!novelPlain(w[k])) w[k] = {};
    for (const [region, rec] of Object.entries(w[k])) {
      if (!Object.hasOwn(REGIONS, region)) { delete w[k][region]; continue; }
      // Mutate in place: replacing the record every world() call
      // detached captured treasury/budget refs — deposits credited
      // a copy while holders read the stale original (money split).
      if (k === 'treasuries') {
        const t = novelPlain(rec) ? rec : {};
        t.balance = novelCap(t.balance, 10000000);
        t.ledger = (Array.isArray(t.ledger) ? t.ledger : [])
          .filter(x => typeof x === 'string').slice(0, 50);
        w[k][region] = t;
      } else {
        const b = novelPlain(rec) ? rec : {};
        const envelopes = {};
        if (novelPlain(b.envelopes))
          for (const [name, v] of Object.entries(b.envelopes).slice(0, 50))
            if (novelStr(name, 40) && Number.isFinite(v) && v >= 0)
              envelopes[name] = novelCap(v, 10000000);
        b.envelopes = envelopes;
        b.auditAt = Number.isFinite(b.auditAt) && b.auditAt > 0
          && b.auditAt <= Date.now() + 60000 ? b.auditAt : 0;
        w[k][region] = b;
      }
    }
  }
  const hall = novelPlain(w.hunterHall) ? w.hunterHall : {};
  hall.fund = novelCap(hall.fund, 100000);
  hall.level = Math.min(5, Math.floor(hall.fund / 1000));
  hall.contributions = novelCap(hall.contributions, 100000);
  if (hall.upgrades !== undefined) {
    const up = {};
    if (novelPlain(hall.upgrades))
      for (const id of Object.keys(HALL_UPGRADES)) {
        const v = hall.upgrades[id];
        if (v === true) up[id] = true;
        else if (Number.isFinite(v) && v >= 1)
          up[id] = Math.min(3, Math.floor(v));
      }
    hall.upgrades = up;
  }
  w.hunterHall = hall;
  const guild = novelPlain(w.hunterGuild) ? w.hunterGuild : {};
  guild.pts = novelCap(guild.pts, 100000);
  guild.contractsDone = novelCap(guild.contractsDone, 100000);
  w.hunterGuild = guild;
  for (const k of ['stableLeague', 'leaguePlayoff',
      'relegationPlayoff', 'reprievePlayoff']) {
    const league = novelPlain(w[k]) ? w[k] : {};
    const entries = {};
    if (novelPlain(league.entries))
      for (const [id, e] of Object.entries(league.entries).slice(0, 200))
        if (novelJid(id) && novelPlain(e))
          entries[id] = { ...e, name: novelStr(e.name) || 'Someone',
            mountName: novelStr(e.mountName) || 'Mount',
            division: novelStr(e.division, 40) || 'Open',
            entry: novelCap(e.entry, 100000), at: novelStamp(e.at) };
    league.entries = entries;
    league.pool = novelCap(league.pool, 1000000);
    league.season = Math.min(10000, Math.max(1,
      Number.isFinite(league.season) ? Math.floor(league.season) : 1));
    w[k] = league;
  }
  const pool = novelPlain(w.underwritingPool) ? w.underwritingPool : {};
  pool.balance = novelCap(pool.balance, 1000000);
  const contributors = {};
  if (novelPlain(pool.contributors))
    for (const [id, v] of Object.entries(pool.contributors).slice(0, 500))
      if (novelJid(id) && Number.isFinite(v) && v > 0)
        contributors[id] = novelCap(v, 1000000);
  pool.contributors = contributors;
  pool.reinsurance = novelPlain(pool.reinsurance)
    && novelJid(pool.reinsurance.by)
    && Number.isFinite(pool.reinsurance.cover)
    && pool.reinsurance.cover > 0
    ? { ...pool.reinsurance,
        name: novelStr(pool.reinsurance.name) || 'Someone',
        cover: novelCap(pool.reinsurance.cover, 1000000) } : null;
  for (const k of ['reinvestedBy', 'yieldCompoundBy'])
    if (pool[k] !== undefined) {
      const rows = {};
      if (novelPlain(pool[k]))
        for (const [id, v] of Object.entries(pool[k]).slice(0, 500))
          // yieldCompoundBy marks are booleans (true) in older saves;
          // preserve them as 1 instead of wiping the compound flag.
          if (novelJid(id) && (v === true || (Number.isFinite(v) && v > 0)))
            rows[id] = v === true ? 1 : novelCap(v, 100000);
      pool[k] = rows;
    }
  if (pool.solvencyReport !== undefined
      && !(novelPlain(pool.solvencyReport)
        && Number.isFinite(pool.solvencyReport.ratio)
        && novelStr(pool.solvencyReport.grade, 20)))
    delete pool.solvencyReport;
  w.underwritingPool = pool;
  const camps = {};
  for (const id of ['true', 'rival']) {
    const c = novelPlain(w.heirFactions?.[id]) ? w.heirFactions[id] : {};
    camps[id] = { pts: novelCap(c.pts, 100000),
      wins: novelCap(c.wins, 100000) };
  }
  w.heirFactions = camps;
  for (const k of ['worldQi', 'tidesRepelled', 'raidsCleared',
      'bossesSlain'])
    w[k] = novelCap(w[k], 100000);
  w.gateOpen = w.gateOpen === true;
  w.firstAscendant = novelStr(w.firstAscendant, 64);
  let mx = 0;
  for (const k of ['missions', 'lots', 'bounties'])
    for (const x of w[k]) mx = Math.max(mx, x.id);
  if (!Number.isInteger(w.seq) || w.seq < 1 || w.seq > 1000000
      || w.seq <= mx) w.seq = mx + 1;
  return w;
};
