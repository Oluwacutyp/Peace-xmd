// Peace-xmd Careers — real-world career ladder (the Real-mode answer to
// Galaxy crafts). Originated past the benchmark floor: 48 careers across
// 6 tiers (Nigerian + global), license fees as a real economy sink,
// paycheck accrual with payslip (tax sink + pension forced-savings into
// safe), performance grades, shift streaks, promotion exams, and a level
// cap that NEVER paywalls: the pass is dormant by owner law (VIP later,
// status/convenience), so Tier 5/6 and Level 11+ open by MERIT (shifts +
// exam) free. If the owner ever flips the pass live, it only speeds the
// road (+15% shift bonus) — the merit road stays open beside it.
// Realm-scoped by construction: career state lives on the realm user.
import { recordLedger, treasuryIn, treasuryPay, econSeasonOf }
  from './groupfocus.js';
import { locationOf } from './geography.js';
import { waitText, doorReply } from './corepack.js';
const R = (text, buttons = []) => ({ text, buttons });
const B = (label, id) => ({ label, id });
const fmt = n => '₦' + (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0).toLocaleString('en-NG');
const intOf = (v, lo = 0) => (typeof v === 'number' && Number.isFinite(v)) ? Math.max(lo, Math.floor(v)) : lo;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
// servercap25: live-tail law (servercap24 sibling) — finite, future,
// <=31d, no coercion; corrupt tails grant no benefit.
const liveUntil=(v,now=Date.now())=>typeof v==='number'&&Number.isFinite(v)&&v>now&&v<=now+31*864e5?v:null;

export const TIERS = [
  { tier: 1, name: 'Street & Service', license: 0, reqLevel: 1, pay: [16000, 38000] },
  { tier: 2, name: 'Skilled Hands', license: 180000, reqLevel: 3, pay: [52000, 96000] },
  { tier: 3, name: 'Specialists', license: 650000, reqLevel: 6, pay: [120000, 215000] },
  { tier: 4, name: 'Elite Professionals', license: 1900000, reqLevel: 10, pay: [260000, 500000] },
  { tier: 5, name: 'Empire Builders', license: 6500000, reqLevel: 15, pay: [680000, 1250000], passTier: true },
  { tier: 6, name: 'Legends', license: 16000000, reqLevel: 22, pay: [1700000, 3200000], passTier: true },
];

// [id, name, icon] per tier — pay band + license come from the tier, each
// career rolls inside its band so no two shifts pay the same.
const RAW = [
  [['okada', 'Okada Rider', '🏍️'], ['keke', 'Keke Driver', '🛺'], ['pos', 'POS Agent', '💳'],
   ['dispatch', 'Dispatch Rider', '📦'], ['tailor', 'Tailor', '🧵'], ['phonerepair', 'Phone Repairer', '📱'],
   ['hair', 'Hair Stylist', '💈'], ['foodvendor', 'Food Vendor', '🍛']],
  [['mechanic', 'Auto Mechanic', '🔧'], ['nurse', 'Nurse', '🩺'], ['accountant', 'Accountant', '🧮'],
   ['dev', 'Software Developer', '💻'], ['electrician', 'Electrician', '⚡'], ['solar', 'Solar Installer', '☀️'],
   ['teacher', 'Teacher', '📚'], ['surveyor', 'Land Surveyor', '🗺️']],
  [['cyber', 'Cyber Analyst', '🛡️'], ['offshore', 'Offshore Technician', '🛢️'], ['lawyer', 'Lawyer', '⚖️'],
   ['pilot', 'Pilot', '✈️'], ['data', 'Data Scientist', '📊'], ['pharmacist', 'Pharmacist', '💊'],
   ['engineer', 'Civil Engineer', '🏗️'], ['filmdirector', 'Film Director', '🎬']],
  [['surgeon', 'Cardiothoracic Surgeon', '🏥'], ['quant', 'Quant Trader', '📈'], ['bankdirector', 'Bank Director', '🏦'],
   ['investigator', 'EFCC Investigator', '🕵️'], ['captain', 'Airline Captain', '🧑‍✈️'], ['aiarchitect', 'AI Architect', '🤖'],
   ['miningexec', 'Mining Executive', '⛏️'], ['agent', 'Football Agent', '⚽']],
  [['conglomerate', 'Conglomerate Chief', '👑'], ['oiltycoon', 'Oil Tycoon', '🛢️'], ['fintech', 'Fintech Founder', '🚀'],
   ['shipping', 'Shipping Magnate', '🚢'], ['estate', 'Real Estate Baron', '🏙️'], ['labelboss', 'Record Label Boss', '🎤'],
   ['pepartner', 'Private Equity Partner', '💼'], ['telecom', 'Telecom Chairman', '📡']],
  [['mogul', 'Industrial Mogul', '🏭'], ['sovereign', 'Sovereign Fund Chief', '🌍'], ['space', 'Space Entrepreneur', '🛰️'],
   ['bankchair', 'Global Bank Chair', '🏛️'], ['energy', 'Energy Emperor', '🔥'], ['unicorn', 'Unicorn Founder', '🦄'],
   ['diamond', 'Diamond Magnate', '💎'], ['clubowner', 'Football Club Owner', '🏆']],
];
export const CAREERS = RAW.flatMap((rows, i) => rows.map(([id, name, icon]) =>
  ({ id, name, icon, tier: i + 1, pay: TIERS[i].pay, license: TIERS[i].license })));
const byId = id => CAREERS.find(c => c.id === String(id || '').toLowerCase().replace(/[^a-z]/g, ''));

export const FREE_LEVEL_CAP = 10;
export const PASS_PRICE = 2500000;
export const careerPassLive = peace =>
  peace?.db?.settings?.careerPassLive === true || process.env.PEACE_CAREER_PASS === 'live';

export function ensureCareer(u) {
  // Door guard (next64): a bare-string career internal'd every
  // career door forever; junk resets, real records kept.
  if (!u.career || typeof u.career !== 'object'
      || Array.isArray(u.career)) delete u.career;
  u.career ??= { id: null, level: 1, xp: 0, shifts: 0, streak: 0, lastDay: null,
    lastShiftAt: 0, pendingPay: 0, pendingShifts: 0, earned: 0, licenses: {},
    merit: 0, examPassed: {}, capUnlocked: false, pass: false, log: [], lastGrade: null };
  const c = u.career;
  if (!c.licenses || typeof c.licenses !== 'object' || Array.isArray(c.licenses)) c.licenses = {};
  if (!c.examPassed || typeof c.examPassed !== 'object' || Array.isArray(c.examPassed)) c.examPassed = {};
  if (!Array.isArray(c.log)) c.log = []; c.log = c.log.slice(0, 20);
  // Corrupt career numerics rendered 'level junk', merit 'lots2',
  // and paycheck NaN'd wallet+safe. Counts or 0, never raw.
  c.level = intOf(c.level, 1) || 1;
  for (const k of ['xp', 'shifts', 'streak', 'pendingPay', 'pendingShifts', 'earned', 'merit'])
    c[k] = intOf(c[k]);
  c.lastShiftAt = Number.isFinite(c.lastShiftAt) && c.lastShiftAt > 0
    && c.lastShiftAt <= Date.now() + 3600e3 ? c.lastShiftAt : 0;
  if (!c.pendingPay) c.pendingShifts = 0;
  c.capUnlocked = c.capUnlocked === true; c.pass = c.pass === true;
  c.fatigue = intOf(c.fatigue, 0, 100);
  if (!c.skills || typeof c.skills !== 'object' || Array.isArray(c.skills)) c.skills = {};
  for (const k of Object.keys(c.skills)) c.skills[k] = intOf(c.skills[k], 0, 50);
  if (c.id !== null && !byId(c.id)) c.id = null;
  return c;
}
// City demand (item 33): deterministic per WAT day + node + career,
// season-linked. Shown = applied in clockin pay. Bounded 0.8–1.3.
export function demandOf(db, jobId, nodeId = 'yaba', now = Date.now()) {
  const day = Math.floor((now + 3600e3) / 864e5);
  let h = day * 31;
  for (const ch of `${jobId}:${nodeId}`) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  const base = 0.8 + (h % 51) / 100; // 0.80–1.30
  const season = econSeasonOf(db, now);
  return { mult: Math.round(base * 100) / 100, season: season.name,
    wage: season.work, node: nodeId,
    label: base >= 1.15 ? '🔥 high demand' : base <= 0.9 ? '🧊 low demand' : 'steady demand' };
}
const dayKey = (t = Date.now()) => new Date(t + 3600e3).toISOString().slice(0, 10); // WAT
const effLevel = (u, c) => Math.max(u.level || 1, c.level || 1);
const meritReady = (c, tier) => c.examPassed[tier] || c.merit >= tier * 40;

function freePathButtons() {
  return [B('🎓 Free careers', '.careers 1'), B('💼 My career', '.career'), B('🎁 Daily', '.daily')];
}
function refusal(head, why, extra = []) {
  return R(`${head}\n${why}\n🆓 Free path always open — no dead ends here.`,
    [...extra, ...freePathButtons()].slice(0, 4));
}

const C = [];
const cmd = (name, desc, run, aliases = []) =>
  C.push({ name, category: 'economy', desc, run, usage: `.${name}`, aliases,
    ownerOnly: false, groupOnly: false, adminOnly: false });

cmd('careers', 'Career ladder: 6 tiers, 48 careers, licenses, pay bands', ctx => {
  const c = ensureCareer(ctx.u);
  if (ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing shown. Usage: .careers [1-6]`);
  if (ctx.args[0] !== undefined && !/^[1-6]$/.test(ctx.args[0]))
    return R(`Unknown tier '${String(ctx.args[0]).slice(0, 40)}'. Tiers are 1-6 — .careers shows the ladder, .careers 1 opens Tier 1.`);
  const arg = ctx.args[0] === undefined ? 0 : parseInt(ctx.args[0]);
  if (arg >= 1 && arg <= 6) {
    const t = TIERS[arg - 1];
    const rows = CAREERS.filter(x => x.tier === arg).map(x =>
      `${x.icon} *.apply ${x.id}* — ${x.name}${c.licenses[x.id] ? ' ✅ licensed' : ''}`);
    return R(`💼 *TIER ${arg} · ${t.name}*\nPay ${fmt(t.pay[0])}–${fmt(t.pay[1])}/shift · ` +
      `license ${t.license ? fmt(t.license) : 'FREE'} · level ${t.reqLevel}+` +
      `${t.passTier ? '\n👑 Empire tier — merit road (shifts + exam) or pass when live. Never paywalled.' : ''}\n\n${rows.join('\n')}`,
      [B('▶ Clock in', '.clockin'), B('💼 My career', '.career'),
       B(arg < 6 ? `⬆ Tier ${arg + 1}` : '⬇ Tier 1', `.careers ${arg < 6 ? arg + 1 : 1}`)]);
  }
  const rows = TIERS.map(t =>
    `*Tier ${t.tier} ${t.name}* — ${fmt(t.pay[0])}–${fmt(t.pay[1])}/shift · license ${t.license ? fmt(t.license) : 'FREE'} · .careers ${t.tier}`);
  return R(`💼 *PEACE CAREER LADDER* — 48 careers, Nigerian + global\n${rows.join('\n')}\n\n` +
    `Apply: .apply <id> · work: .clockin · collect: .paycheck\n` +
    `Level cap ${FREE_LEVEL_CAP} free — promotion exam breaks it free. Pass dormant, merit road open.`,
    [B('🎓 Tier 1 free', '.careers 1'), B('💼 My career', '.career'), B('▶ Clock in', '.clockin')]);
});

cmd('apply', 'Apply for a career (license = economy sink, owned forever)', ctx => {
  const u = ctx.u, c = ensureCareer(u);
  if (ctx.args.length !== 1)
    return refusal('💼 Which career?', ctx.args.length
      ? `Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — one career id only, nobody hired. .careers <1-6> lists every id.`
      : 'Pick from the ladder — .careers <1-6> lists every id.',
      [B('💼 Ladder', '.careers')]);
  const job = byId(ctx.args[0]);
  if (!job) return refusal(`💼 Unknown career “${String(ctx.args[0]).slice(0, 40)}”.`,
    'Nobody hired, no license charged. Pick from the ladder — .careers <1-6> lists every id.',
    [B('💼 Ladder', '.careers')]);
  const t = TIERS[job.tier - 1];
  if (effLevel(u, c) < t.reqLevel)
    return refusal(`🔒 *${job.name}* needs level ${t.reqLevel} (you: ${effLevel(u, c)}).`,
      `Level up on shifts, .daily, .math — Tier 1 hires today, free.`);
  if (t.passTier && !meritReady(c, job.tier) && !(careerPassLive(ctx.peace) && c.pass))
    return refusal(`👑 *${job.name}* is Tier ${job.tier} empire ground.`,
      careerPassLive(ctx.peace)
        ? `Two roads: merit (earn ${job.tier * 40} merit on shifts, pass .careerexam ${job.tier}) or the pass (.careerpass). Merit is free, forever.`
        : `Pass is dormant — not for sale, by design. Merit road: earn ${job.tier * 40} merit on shifts (have ${c.merit}), pass .careerexam ${job.tier}, then apply. Free.`,
      [B('🎓 Promotion exam', `.careerexam ${job.tier}`), B('▶ Clock in', '.clockin')]);
  if (!c.licenses[job.id] && job.license > 0) {
    if (u.wallet < job.license)
      return refusal(`🪪 *${job.name}* license is ${fmt(job.license)} (wallet ${fmt(u.wallet)}).`,
        `License is a one-time sink, owned forever. Earn it on Tier ${Math.max(1, job.tier - 1)} shifts.`);
    u.wallet -= job.license; c.licenses[job.id] = Date.now();
    treasuryIn(ctx.peace.db, job.license, { kind: 'sink', from: ctx.from,
      detail: `career license ${job.id}` });
  }
  c.id = job.id; c.startedAt = Date.now();
  return R(`🎉 *HIRED — ${job.icon} ${job.name}* (Tier ${job.tier} ${t.name})\n` +
    `Pay ${fmt(job.pay[0])}–${fmt(job.pay[1])}/shift, performance-graded. License ${job.license ? 'paid ' + fmt(job.license) : 'FREE'}.\n` +
    `Clock in: .clockin · paycheck accrues, collect with .paycheck`,
    [B('▶ Clock in', '.clockin'), B('💼 My career', '.career'), B('🏦 Deposit all', '.depositall')]);
});

cmd('career', 'Your career: level, streak, fatigue, demand, strike, rival, skills (.career demand|strike|rival|skills)', ctx => {
  const u = ctx.u, c = ensureCareer(u);
  const job = byId(c.id);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub && !['demand','strike','rival','skills'].includes(sub))
    return R(`💼 Unknown career door “${String(ctx.args[0]).slice(0,40)}” — nothing changed. Doors: demand · strike · rival · skills · bare .career`,
      [B('💼 My career', '.career'), B('▶ Clock in', '.clockin')]);
  if (sub) {
    if (!job) return refusal('💼 No career yet in this realm.',
      'Tier 1 hires free today — okada, POS, tailor, dispatch and more.');
    const node = locationOf(u).node;
    const dem = demandOf(ctx.peace.db, job.id, node.id);
    if (sub === 'demand')
      return R(`📈 *CITY DEMAND — ${job.icon} ${job.name} in ${node.name}*\n${dem.label} ×${dem.mult} · 🍂 ${dem.season} wages ×${dem.wage} · fatigue ${c.fatigue}/100${c.fatigue>=60?' (pay −'+Math.round((c.fatigue-50)/2)+'% until rested)':''}\nDemand rotates daily by city — travel where your trade is hot: .whereami map · shift: .clockin`,
        [B('▶ Clock in', '.clockin'), B('🗺️ Map', '.whereami map'), B('💼 Career', '.career')]);
    if (sub === 'skills') {
      const rows = Object.entries(c.skills);
      return R(`🛠️ *${job.name} skills* — ${rows.length ? rows.map(([k,v])=>`${k} Lv${v}`).join(' · ') : 'none yet — S/A grades train skills on shift'}\nSkill levels raise grade odds and promotion merit. Fatigue ${c.fatigue}/100 · merit ${c.merit} · level ${c.level}`,
        [B('▶ Clock in', '.clockin'), B('🎓 Exam', '.careerexam')]);
    }
    if (sub === 'rival') {
      c.rival ??= { name: ['Tunde','Adaeze','Musa','Funmi','Segun'][job.id.length % 5],
        merit: 0, level: 1 };
      const ahead = c.merit >= c.rival.merit;
      return R(`🥊 *WORKPLACE RIVAL — ${c.rival.name}* (${job.name})\nYou: merit ${c.merit} · level ${c.level} · skills ${Object.values(c.skills).reduce((a,n)=>a+n,0)} levels\n${c.rival.name}: merit ${c.rival.merit} · level ${c.rival.level} — ${ahead ? 'you lead the promotion race 🏆' : 'they lead — S/A shifts and skills close the gap'}\nPromotion: .careerexam · demand here ×${dem.mult}`,
        [B('▶ Clock in', '.clockin'), B('🎓 Exam', '.careerexam'), B('📈 Demand', '.career demand')]);
    }
    // strike: collective action with real cost — you sit out, the
    // trade's city demand wage rises when enough workers join.
    const db = ctx.peace.db;
    if (!db.strikes || typeof db.strikes !== 'object'
        || Array.isArray(db.strikes)) db.strikes = {};
    const key = `${job.id}:${node.id}`;
    let st = db.strikes[key];
    if (!st || typeof st !== 'object' || Array.isArray(st)
        || !Array.isArray(st.strikers)
        || !Number.isFinite(st.until)
        || st.until > Date.now() + 25 * 3600e3) {
      st = { count: 0, until: 0, strikers: [] };
      db.strikes[key] = st;
    }
    st.strikers = [...new Set(st.strikers.filter(x =>
      typeof x === 'string' && x))].slice(-50);
    if (!liveUntil(st.until)) { st.count = 0; st.strikers = []; }
    if (st.strikers.includes(ctx.from))
      return R(`✊ Already on strike for ${job.name} in ${node.name} — ${st.count} worker(s) out, demand wage ${st.count>=3?'+15% won':'needs 3+ for +15%'}. Next shift after the strike settles.`,
        [B('📈 Demand', '.career demand'), B('💼 Career', '.career')]);
    st.strikers = [...st.strikers, ctx.from].slice(-50);
    st.count = st.strikers.length;
    st.until = Date.now() + 24*3600e3;
    c.lastShiftAt = Date.now(); // sitting out costs the shift slot
    c.fatigue = Math.max(0, c.fatigue - 20);
    const won = st.count >= 3;
    return R(`✊ *STRIKE — ${job.icon} ${job.name} workers in ${node.name}* (${st.count} out)\nYou sat out this shift (fatigue −20, now ${c.fatigue}/100). ${won ? '🎉 3+ workers: city demand wage +15% for this trade for 24h — shown in .career demand, applied on shift.' : 'Reach 3 strikers in this city+trade to win +15% demand wage for 24h.'} Union dues: none. Freedom with consequences, never a lock.`,
      [B('📈 Demand', '.career demand'), B('💼 Career', '.career')]);
  }
  if (!job) return refusal('💼 No career yet in this realm.',
    'Tier 1 hires free today — okada, POS, tailor, dispatch and more.');
  const t = TIERS[job.tier - 1];
  const cap = c.capUnlocked || c.pass ? '∞ (unlocked)' : FREE_LEVEL_CAP;
  return R(`${job.icon} *${job.name}* · Tier ${job.tier} ${t.name}\n` +
    `Career level ${c.level}/${cap} · xp ${c.xp} · merit ${c.merit}\n` +
    `Shifts ${c.shifts} · 🔥 streak ${c.streak}d · last grade ${c.lastGrade || '—'}\n` +
    `💸 Pending paycheck ${fmt(c.pendingPay)} (${c.pendingShifts} shifts) · lifetime earned ${fmt(c.earned)}\n` +
    `Spend it where it lives: .club · .shop · .slots — or bank it safe.`,
    [B('▶ Clock in', '.clockin'), B('💸 Paycheck', '.paycheck'),
     B('🏦 Deposit all', '.depositall'), B('🍾 Club', '.club')]);
}, ['mycareer']);

cmd('clockin', 'Work a career shift — graded pay accrues to paycheck', ctx => {
  const u = ctx.u, c = ensureCareer(u), rng = ctx.peace.rng;
  const job = byId(c.id);
  if (!job) return refusal('💼 No career to clock into.', 'Apply first — Tier 1 is free.');
  const COOL = 3 * 3600e3, left = c.lastShiftAt + COOL - Date.now();
  if (c.lastShiftAt && left > 0)
    return doorReply(`⏳ *Rest, ${job.name}* — next shift in ${waitText(left)} on the ` +
      `3h shift clock; tired shifts pay less, so the rest is part of the wage. ` +
      (c.pendingPay > 0
        ? `${fmt(c.pendingPay)} of paycheck already waits behind it — collect it now.`
        : `No paycheck is waiting; the next shift starts the till.`),
      [{ label: '💸 Paycheck', id: '.paycheck', why: 'Collect what you earned' },
       { label: '💼 My career', id: '.career', why: 'Level, streak, merit' },
       { label: '🏦 Deposit all', id: '.depositall', why: 'Pocket safe from robbers' }],
      '⏳ Shift doors');
  // streak: consecutive WAT days
  const today = dayKey(), yesterday = dayKey(Date.now() - 86400e3);
  c.streak = c.lastDay === today ? Math.max(1, c.streak)
    : c.lastDay === yesterday ? c.streak + 1 : 1;
  c.lastDay = today; const prevShiftAt = c.lastShiftAt; c.lastShiftAt = Date.now(); c.shifts++;
  // performance grade: rng + streak + level; pay rolls inside the band
  const roll = rng() + Math.min(0.12, c.streak * 0.015) + Math.min(0.08, c.level * 0.004);
  const grade = roll >= 0.92 ? 'S' : roll >= 0.72 ? 'A' : roll >= 0.45 ? 'B' : 'C';
  const gMult = { S: 1.35, A: 1.15, B: 1, C: 0.82 }[grade];
  const season = econSeasonOf(ctx.peace.db);
  // Fatigue (item 33): rests decay by hours since last shift; tired
  // shifts pay less. Alt accounts inherit the same band+demand cap —
  // farming alts never beats the wage band.
  const restedHrs = prevShiftAt ? (Date.now() - prevShiftAt) / 3600e3 : 24;
  c.fatigue = Math.max(0, c.fatigue - Math.floor(restedHrs * 4));
  const node = locationOf(u).node;
  const dem = demandOf(ctx.peace.db, job.id, node.id);
  const strikeSt = ctx.peace.db.strikes?.[`${job.id}:${node.id}`];
  const strikeBonus = strikeSt && liveUntil(strikeSt.until) && strikeSt.count >= 3 ? 1.15 : 1;
  const fatigueMult = c.fatigue >= 60 ? 1 - (c.fatigue - 50) / 200 : 1;
  let pay = Math.round((job.pay[0] + rng() * (job.pay[1] - job.pay[0])) * gMult * season.work * dem.mult * strikeBonus * fatigueMult);
  c.fatigue = Math.min(100, c.fatigue + 18 + job.tier * 2);
  const skillId = ['craft','speed','people','grit'][c.shifts % 4];
  if (grade === 'S' || grade === 'A') c.skills[skillId] = Math.min(50, (c.skills[skillId]||0) + 1);
  if (c.rival) { c.rival.merit += Math.floor(rng() * 6); if (c.rival.merit > c.rival.level * 120) c.rival.level++; }
  if (c.pass && careerPassLive(ctx.peace)) pay = Math.round(pay * 1.15);
  const tip = grade === 'S' ? Math.round(pay * 0.2) : 0;
  pay += tip;
  c.pendingPay += pay; c.pendingShifts++; c.lastGrade = grade;
  c.merit += job.tier * ({ S: 6, A: 4, B: 3, C: 2 }[grade]);
  const xpGain = 40 + job.tier * 25;
  c.xp += xpGain;
  let levelNote = '';
  while (c.xp >= c.level * 100) {
    if (c.level >= FREE_LEVEL_CAP && !c.capUnlocked && !c.pass) {
      levelNote = `\n🔒 Level capped at ${FREE_LEVEL_CAP} (free tier) — xp banked, never lost. ` +
        `Break it free: .careerexam (merit road)${careerPassLive(ctx.peace) ? ' or .careerpass' : ' · pass dormant'}.`;
      break;
    }
    c.xp -= c.level * 100; c.level++;
    levelNote = `\n⬆️ Career level ${c.level}!`;
  }
  c.log.unshift({ job: job.id, grade, pay, at: Date.now() }); c.log = c.log.slice(0, 20);
  return R(`💼 *SHIFT DONE — ${job.icon} ${job.name}* · grade *${grade}*${tip ? ` · tip ${fmt(tip)}` : ''}\n` +
    `Paycheck +${fmt(pay)} → pending ${fmt(c.pendingPay)} (${c.pendingShifts} shifts) · 🍂 ${season.name} wages ×${season.work} · 📈 ${node.name} demand ×${dem.mult}${strikeBonus>1?' · ✊ strike +15%':''} · 🥵 fatigue ${c.fatigue}/100${fatigueMult<1?' (tired pay cut applied)':''}\n` +
    `🔥 Streak ${c.streak}d · merit ${c.merit} · level ${c.level}${levelNote}`,
    [B('💸 Paycheck', '.paycheck'), B('🏦 Deposit all', '.depositall'),
     B('🍾 Club', '.club'), B('🎲 Slots', '.slots 10000')]);
}, ['clock']);

cmd('paycheck', 'Collect paycheck — payslip: gross, tax, pension to safe, net', ctx => {
  const u = ctx.u, c = ensureCareer(u);
  if (!c.pendingPay)
    return R('💸 No pending paycheck. Clock in and earn one.',
      [B('▶ Clock in', '.clockin'), B('💼 Ladder', '.careers 1')]);
  const job = byId(c.id), gross = c.pendingPay, shifts = c.pendingShifts;
  const taxRate = job && job.tier >= 4 ? 0.08 : job && job.tier >= 3 ? 0.05 : 0.02;
  const tax = Math.round(gross * taxRate), pension = Math.round(gross * 0.03);
  const net = gross - tax - pension;
  // Paycheck pays from the system reserve (solvency-honest); tax
  // funds the player's city public works.
  const pay = treasuryPay(ctx.peace.db, gross, { kind: 'wage',
    to: ctx.from, detail: `paycheck ${job?.id || 'career'}` });
  const scale = gross ? pay.paid / gross : 0;
  const netPaid = Math.round(net * scale);
  const pensionPaid = Math.round(pension * scale);
  const taxPaid = Math.max(0, pay.paid - netPaid - pensionPaid);
  u.wallet = intOf(u.wallet) + netPaid;
  u.safe = intOf(u.safe) + pensionPaid;
  if (taxPaid > 0) treasuryIn(ctx.peace.db, taxPaid,
    { to: `city:${locationOf(u).node.id}`, kind: 'tax', from: ctx.from,
      detail: 'paycheck tax' });
  c.earned += gross; c.pendingPay = 0; c.pendingShifts = 0;
  return R(`🧾 *PAYSLIP — ${job ? job.icon + ' ' + job.name : 'Career'}* (${shifts} shifts)\n` +
    `Gross ${fmt(gross)}${pay.reduced ? ` (treasury reduced to ${fmt(pay.paid)})` : ''}\n− Tax ${fmt(taxPaid)} (${Math.round(taxRate * 100)}% → ${locationOf(u).node.name} city fund)\n` +
    `− Pension ${fmt(pensionPaid)} → safe (forced savings, yours)\n= *Net ${fmt(netPaid)}* → wallet ${fmt(u.wallet)}`,
    [B('🏦 Deposit all', '.depositall'), B('▶ Clock in', '.clockin'),
     B('🍾 Club', '.club'), B('🛒 Shop', '.shop')]);
}, ['payslip', 'salary']);

cmd('careerexam', 'Promotion exam — breaks level cap / empire merit gate, free', ctx => {
  const u = ctx.u, c = ensureCareer(u), rng = ctx.peace.rng;
  if (ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — no exam sat. Usage: .careerexam [5|6]`,
      [B('🎓 Exam', '.careerexam'), B('💼 My career', '.career')]);
  if (ctx.args.length === 1 && !/^[56]$/.test(ctx.args[0]))
    return R(`🎓 Unknown exam “${String(ctx.args[0]).slice(0, 40)}” — empire exams are Tier 5 or 6, cap exam is bare .careerexam. No exam sat.`,
      [B('🎓 Cap exam', '.careerexam'), B('👑 Tier 5 exam', '.careerexam 5')]);
  const tier = parseInt(ctx.args[0]) || 0;
  if (tier >= 5) {
    if (c.merit < tier * 40)
      return refusal(`🎓 Tier ${tier} exam needs ${tier * 40} merit (have ${c.merit}).`,
        'Merit earns on every shift, grades S/A earn fastest. Clock in.');
    if (rng() < 0.25 + Math.min(0.6, c.streak * 0.05 + c.level * 0.02)) {
      c.examPassed[tier] = true;
      return R(`🎓 *EXAM PASSED — Tier ${tier} merit unlocked.* Empire careers open, no pass needed. Apply: .careers ${tier}`,
        [B(`👑 Tier ${tier}`, `.careers ${tier}`), B('💼 My career', '.career')]);
    }
    return R('🎓 Exam failed — merit kept, nothing lost. Streak up, retry after a shift.',
      [B('▶ Clock in', '.clockin'), B('🎓 Retry exam', `.careerexam ${tier}`)]);
  }
  if (c.level < FREE_LEVEL_CAP && !c.capUnlocked)
    return R(`🎓 Level ${c.level}/${FREE_LEVEL_CAP} — cap exam opens at ${FREE_LEVEL_CAP}. Keep shifting.`,
      [B('▶ Clock in', '.clockin'), B('💼 My career', '.career')]);
  if (c.capUnlocked) return R('🎓 Cap already broken. Level free, forever.',
    [B('▶ Clock in', '.clockin')]);
  // banked xp past the cap IS the readiness proof — exam never luck-gates it
  if (c.xp >= c.level * 100 || rng() < 0.3 + Math.min(0.6, c.streak * 0.05 + c.merit / 500)) {
    c.capUnlocked = true;
    while (c.xp >= c.level * 100) { c.xp -= c.level * 100; c.level++; }
    return R(`🎓 *PROMOTION EXAM PASSED — level cap broken free.* Career level ${c.level}, banked xp released.`,
      [B('▶ Clock in', '.clockin'), B('💼 My career', '.career')]);
  }
  return R('🎓 Exam failed — banked xp kept. Build streak/merit, retry after a shift.',
    [B('▶ Clock in', '.clockin'), B('🎓 Retry exam', '.careerexam')]);
}, ['promotionexam']);

cmd('careerpass', 'Career pass — dormant by law; merit road always open', ctx => {
  const u = ctx.u, c = ensureCareer(u);
  if (ctx.args.length > 1 || (ctx.args.length === 1 && ctx.args[0] !== 'buy'))
    return R(`👑 Unknown pass door “${ctx.args.join(' ').slice(0, 40)}” — nothing bought. Usage: .careerpass · .careerpass buy (merit road free: .careerexam)`,
      [B('🎓 Merit exam', '.careerexam'), B('💼 Ladder', '.careers')]);
  if (!careerPassLive(ctx.peace))
    return R('👑 *Career pass is dormant* — not for sale. Play, love the world first.\n' +
      'Everything it would unlock opens free by merit: shifts → merit → .careerexam. ' +
      'When it ever goes live it only adds +15% shift bonus — never a wall.',
      [B('🎓 Exam', '.careerexam'), B('▶ Clock in', '.clockin'), B('💼 Ladder', '.careers')]);
  if (c.pass) return R('👑 Pass active — +15% shift bonus, cap unlocked.',
    [B('▶ Clock in', '.clockin')]);
  if ((ctx.args[0] || '') !== 'buy')
    return R(`👑 Career pass ${fmt(PASS_PRICE)} — +15% shifts, cap + empire instant. ` +
      `Merit road stays free beside it. Buy: .careerpass buy`,
      [B('👑 Buy pass', '.careerpass buy'), B('🎓 Merit exam', '.careerexam')]);
  if (u.wallet < PASS_PRICE)
    return refusal(`👑 Pass is ${fmt(PASS_PRICE)} (wallet ${fmt(u.wallet)}).`, 'Merit road is free meanwhile.');
  u.wallet -= PASS_PRICE; c.pass = true; c.capUnlocked = true;
  treasuryIn(ctx.peace.db, PASS_PRICE, { kind: 'sink', from: ctx.from, detail: 'career pass' });
  return R('👑 *PASS ACTIVE* — +15% shift bonus, level cap + empire tiers unlocked.',
    [B('▶ Clock in', '.clockin'), B('👑 Tier 5', '.careers 5')]);
});

cmd('resign', 'Resign current career (licenses + merit kept)', ctx => {
  const c = ensureCareer(ctx.u), job = byId(c.id);
  if (!job) return R('💼 No career to resign from.', freePathButtons());
  const pending = c.pendingPay;
  c.id = null;
  return R(`📄 Resigned as ${job.name}. Licenses, merit, level kept — re-apply any time free.` +
    (pending ? `\n💸 Pending paycheck ${fmt(pending)} still yours: .paycheck` : ''),
    [B('💼 Ladder', '.careers'), B('💸 Paycheck', '.paycheck')]);
}, ['quitjob']);

cmd('activeworks', 'Active works: pending paycheck, shift timer, exam readiness', ctx => {
  const u = ctx.u, c = ensureCareer(u), job = byId(c.id);
  const left = c.lastShiftAt + 3 * 3600e3 - Date.now();
  return R(`🛠️ *ACTIVE WORKS*\n` +
    `Career: ${job ? job.icon + ' ' + job.name : 'none — .careers 1'}\n` +
    `Pending paycheck: ${fmt(c.pendingPay)} (${c.pendingShifts} shifts)\n` +
    `Next shift: ${!job ? '—' : left > 0 ? waitText(left) : 'NOW'}\n` +
    `Exam: ${c.level >= FREE_LEVEL_CAP && !c.capUnlocked ? 'cap exam ready .careerexam' : `merit ${c.merit}`}`,
    [B('▶ Clock in', '.clockin'), B('💸 Paycheck', '.paycheck'), B('🏦 Deposit all', '.depositall')]);
});

cmd('depositall', 'Deposit whole wallet to bank', ctx => {
  const u = ctx.u, amt = intOf(u.wallet); u.bank = intOf(u.bank);
  if (liveUntil(u.depositSanctionUntil))
    return doorReply(`⛔ *DEPOSIT SANCTION* — bank door shut for ` +
      `${waitText(u.depositSanctionUntil - Date.now())}, deposit-all included, so pocket ` +
      `${fmt(u.wallet)} stays exposed. Clan vault seals but heats your syndicate; ` +
      `transfers get graph-priced. Doors still open:`,
      [{ label: '🔐 Clan vault', id: '.clan vault', why: 'Seal it, heat the syndicate' },
       { label: '👁️ Sanction file', id: '.sanction', why: 'Why the door is shut' }],
      '⛔ Sanction doors');
  if (amt <= 0) return R('🏦 Wallet empty — nothing to deposit.', [B('▶ Clock in', '.clockin')]);
  u.wallet = 0; u.bank += amt;
  recordLedger(ctx.peace.db, { kind: 'transfer', from: ctx.from + ':wallet',
    to: ctx.from + ':bank', amount: amt, detail: 'depositall' });
  return R(`🏦 Deposited ${fmt(amt)}. Bank: ${fmt(u.bank)} — robbers eat dust.`,
    [B('💼 My career', '.career'), B('▶ Clock in', '.clockin')]);
}, ['depall']);

// Spend sinks connected to the paycheck loop: flex that costs real money,
// titles that show in the realm, zero power sold.
cmd('club', 'Club — entry, bottles, flex titles (spend sink)', ctx => {
  const u = ctx.u;
  return R(`🍾 *PEACE CLUB*\nWallet ${fmt(u.wallet)} · flex spent ${fmt(u.flex || 0)}\n` +
    `.popbottle — ₦250,000 bottle, club sees it\n.popbottle gold — ₦2,000,000 gold bottle, realm sees it\n` +
    `Flex buys status only, never power. Earn it back: .clockin`,
    [B('🍾 Pop bottle', '.popbottle'), B('👑 Gold bottle', '.popbottle gold'), B('▶ Clock in', '.clockin')]);
});
cmd('popbottle', 'Pop a bottle in the club (flex sink)', ctx => {
  const u = ctx.u;
  if (ctx.args.length > 1 || (ctx.args.length === 1 && ctx.args[0] !== 'gold'))
    return refusal(`🍾 Unknown bottle “${ctx.args.join(' ').slice(0, 40)}” — nothing popped, nothing charged.`,
      'Usage: .popbottle · .popbottle gold');
  const gold = (ctx.args[0] || '') === 'gold';
  const price = gold ? 2000000 : 250000;
  if (u.wallet < price)
    return refusal(`🍾 ${gold ? 'Gold bottle' : 'Bottle'} is ${fmt(price)} (wallet ${fmt(u.wallet)}).`,
      'Paycheck first, flex after.');
  u.wallet = intOf(u.wallet) - price; u.flex = intOf(u.flex) + price;
  treasuryIn(ctx.peace.db, price, { kind: 'sink', from: ctx.from, detail: 'club bottle' });
  const title = u.flex >= 10000000 ? 'Club Legend' : u.flex >= 2000000 ? 'Big Spender' : 'Club Regular';
  return R(`🍾💥 *${u.name} popped ${gold ? 'a GOLD bottle' : 'a bottle'}!* −${fmt(price)}\n` +
    `Flex total ${fmt(u.flex)} · title: *${title}* · wallet ${fmt(u.wallet)}`,
    [B('🍾 Another', '.popbottle'), B('▶ Clock in', '.clockin'), B('🏦 Deposit all', '.depositall')]);
}, ['bottle']);

export const CAREER_COMMANDS = C;
