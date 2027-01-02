// JobForge embedded rung — JS port of jobforge/jobsearch core
// (sources/ranking/dedupe/digest/profiles/drafts/bridge) so
// .jobforge works on the 256MB bot-hosting box with NO external
// JobForge host. External JOBFORGE_URL stays preferred when set
// (src/jobforge.js routes; this is the fallback/co-located rung).
//
// 256MB law: no deps, bounded everything — per-source limit 40,
// response cap 2MB, cache 12 entries/15min, store cap 300 jobs /
// 100 drafts, descriptions capped 4000 chars, Jobberman detail
// enrichment top 5 (Python enriches 20 on a real host), one search
// in flight per profile, RSS>220MB halves limits + skips enrich.
// State lives in peace.db.jobforge (persisted + SQLite-mirrored by
// the engine save path); no db (tests) = module memory.
// NEVER submits an application, never contacts an employer.
import { createHash } from 'node:crypto';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const btn = (label, id) => ({ label, id });

// ── textutil port ──────────────────────────────────────────────
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
  nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’',
  lsquo: '‘', rdquo: '”', ldquo: '“' };
export function stripHtml(text, limit = 4000) {
  if (!text) return '';
  let t = String(text)
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>|<\/p>|<\/li>|<\/div>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, e) => ENT[e.toLowerCase()] ?? m);
  return t.split('\n').map(l => l.replace(/\s+/g, ' ').trim())
    .filter(Boolean).join('\n').slice(0, limit);
}
export const norm = s => String(s || '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(['the', 'and', 'for', 'with', 'you', 'will',
  'our', 'are', 'job', 'work', 'team', 'role', 'years',
  'experience', 'required', 'skills']);
export const tokens = s => new Set(norm(s).split(' ')
  .filter(t => t.length > 2 && !STOP.has(t)));
const CCY = { '$': 'USD', '₦': 'NGN', '£': 'GBP', '€': 'EUR',
  usd: 'USD', ngn: 'NGN', naira: 'NGN', gbp: 'GBP', eur: 'EUR' };
export function parseSalary(text) {
  if (!text) return [null, null, ''];
  const low = String(text).toLowerCase();
  let ccy = '';
  for (const [mark, code] of Object.entries(CCY))
    if (low.includes(mark)) { ccy = code; break; }
  const nums = [];
  for (const m of String(text).replace(/,/g, '')
      .matchAll(/(\d[\d,]*\.?\d*)\s*([km])?/gi)) {
    let v = parseFloat(m[1]);
    if (m[2]) v *= m[2].toLowerCase() === 'k' ? 1000 : 1e6;
    if (v >= 100) nums.push(v);
  }
  if (!nums.length) return [null, null, ccy];
  let mult = 1;
  if (/\/month|per month|monthly|\/mo/.test(low)) mult = 12;
  else if (/\/hour|per hour|hourly|\/hr/.test(low)) mult = 2080;
  else if (/\/week|per week|weekly/.test(low)) mult = 52;
  else if (/\/day|per day|daily/.test(low)) mult = 260;
  const vals = nums.slice(0, 2).map(v => v * mult).sort((a, b) => a - b);
  return [vals[0], vals[vals.length - 1], ccy];
}
export function parseDate(value) {
  if (value == null || value === '') return '';
  if (typeof value === 'number' || /^\d+$/.test(String(value))) {
    let ts = Number(value);
    if (ts > 1e12) ts /= 1000;
    const d = new Date(ts * 1000);
    return isNaN(d) ? '' : d.toISOString().slice(0, 10);
  }
  const m = String(value).match(/\d{4}-\d{2}-\d{2}/);
  if (m) return m[0];
  const d = new Date(value);
  return isNaN(d) ? '' : d.toISOString().slice(0, 10);
}
export function daysOld(iso, today = new Date()) {
  if (!iso) return null;
  const d = new Date(String(iso).slice(0, 10) + 'T00:00:00Z');
  if (isNaN(d)) return null;
  return Math.floor((Date.UTC(today.getUTCFullYear(),
    today.getUTCMonth(), today.getUTCDate()) - d) / 864e5);
}

// ── models / fingerprint ───────────────────────────────────────
const job = o => ({ title: '', company: '', location: '', url: '',
  applyUrl: '', source: '', sources: [], description: '', tags: [],
  jobType: '', remote: false, salaryText: '', salaryMin: null,
  salaryMax: null, salaryCurrency: '', postedAt: '', deadline: '',
  externalId: '', status: 'new', ...o });
export function fingerprint(j) {
  let loc = norm(j.location);
  loc = (j.remote || loc.includes('remote')) ? 'remote'
    : (loc.split(' ')[0] || '');
  return createHash('sha1')
    .update([norm(j.company), norm(j.title), loc].join('|'))
    .digest('hex').slice(0, 20);
}
const salary = (j, text) => { j.salaryText = String(text || '').trim();
  [j.salaryMin, j.salaryMax, j.salaryCurrency] = parseSalary(j.salaryText);
  return j; };
export const cleanWs = s => String(s ?? '').replace(/\s+/g, ' ').trim();
// Salary display (live defect: "NGN 1800000-3000000", no commas,
// no period). Stored min/max are annualised by parseSalary, so
// NGN renders back per month, other currencies per year; a
// stated period in the raw text wins and just gains commas.
export function formatSalary(j) {
  const raw = cleanWs(j?.salaryText);
  const comma = n => Math.round(n).toLocaleString('en-US');
  if (/\/(month|mo|hr|hour|week|day|yr|year)|per (month|hour|week|day|year)|monthly|hourly|weekly|daily|annual/i.test(raw))
    return raw.replace(/\d[\d,]*(\.\d+)?/g, m =>
      comma(parseFloat(m.replace(/,/g, ''))));
  const lo = j?.salaryMin, hi = j?.salaryMax;
  if (!lo && !hi) return raw.replace(/\d[\d,]*(\.\d+)?/g, m =>
    comma(parseFloat(m.replace(/,/g, ''))));
  const sym = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' }[j.salaryCurrency]
    || (j.salaryCurrency ? j.salaryCurrency + ' ' : '');
  const monthly = j.salaryCurrency === 'NGN';
  const div = monthly ? 12 : 1;
  const a = lo ? sym + comma(lo / div) : '';
  const b = hi && hi !== lo ? sym + comma(hi / div) : '';
  return cleanWs([a, b].filter(Boolean).join('–') +
    (monthly ? '/month' : '/yr'));
}
// Query fit (live defect: search "accountant" with no profile
// scored every posting [18] — remote+location+pay+fresh, query
// never entered ranking, off-target equal to on-target). The
// search term itself must discriminate: title hits dominate,
// tags/company/description support, no hit = off-target cap.
export function queryFit(j, query) {
  const q = cleanWs(query);
  if (!q) return { points: 0, hits: 0, terms: 0 };
  let terms = [...tokens(q)];
  if (!terms.length)
    terms = norm(q).split(' ').filter(w => w.length >= 2);
  if (!terms.length) return { points: 0, hits: 0, terms: 0 };
  const inField = s => { const n = ' ' + norm(s) + ' ';
    return terms.filter(t => n.includes(' ' + t) ||
      n.includes(t)).length; };
  const titleHits = inField(j.title);
  const tagHits = inField(`${j.company} ${(j.tags || []).join(' ')}`);
  const descHits = inField((j.description || '').slice(0, 2000));
  let points = 40 * titleHits / terms.length +
    10 * tagHits / terms.length + 8 * descHits / terms.length;
  if (terms.length > 1 && norm(j.title).includes(norm(q)))
    points += 10;
  return { points: Math.round(points * 10) / 10,
    hits: titleHits + tagHits + descHits, terms: terms.length };
}

// Source display casing (live defect: "via remoteok/jobberman"
// raw board ids in user text). Internal ids stay lowercase.
export const SOURCE_LABELS = { remoteok: 'RemoteOK',
  remotive: 'Remotive', arbeitnow: 'Arbeitnow', jobicy: 'Jobicy',
  hackernews: 'Hacker News', jobberman: 'Jobberman' };
export const sourceLabel = s => SOURCE_LABELS[String(s || '')
  .toLowerCase()] || cleanWs(s).replace(/\b\w/g, c => c.toUpperCase());

// Nigeria weighting: owner is Nigerian and Jobberman/NGN postings
// are the ones he can actually take — they must not lose ties to
// identical foreign rows. Cities + source + currency, not just
// the word Nigeria (Jobberman rows often say only "Lagos").
const NG_PLACES = ['nigeria', 'lagos', 'abuja', 'ibadan',
  'port harcourt', 'kano', 'kaduna', 'enugu', 'benin city', 'jos',
  'ilorin', 'abeokuta', 'onitsha', 'warri', 'calabar', 'uyo',
  'akure', 'osogbo', 'ado ekiti', 'ikere', 'owerri', 'aba',
  'maiduguri', 'zaria', 'sokoto', 'yola', 'bauchi', 'makurdi',
  'minna', 'awka', 'asaba', 'yenagoa', 'lokoja', 'lafia', 'dutse',
  'gusau', 'birnin kebbi', 'jalingo', 'damaturu', 'gombe'];
export function isNigeriaJob(j) {
  if (j?.source === 'jobberman' ||
      (j?.sources || []).includes('jobberman')) return true;
  if (String(j?.salaryCurrency || '').toUpperCase() === 'NGN')
    return true;
  const loc = ' ' + norm(j?.location) + ' ';
  return NG_PLACES.some(p => loc.includes(' ' + p + ' ') ||
    loc.includes(' ' + p + ','));
}
// Pay tie-break weight: annualised, rough USD-normalised so an
// NGN figure does not dwarf a USD one on raw digits alone.
// Tie-break only — never shown, never a conversion claim.
export function payRank(j) {
  const v = j?.salaryMax || j?.salaryMin || 0;
  if (!v) return 0;
  const f = { NGN: 1 / 1600, GBP: 1.27, EUR: 1.08 }
    [String(j.salaryCurrency || '').toUpperCase()] ?? 1;
  return v * f;
}
// Empty/thin rows (title-only cards with no company, place, pay,
// description or date) must not outrank complete postings.
export function thinFields(j) {
  const missing = [];
  if (!cleanWs(j?.company)) missing.push('company');
  if (!cleanWs(j?.location) && !j?.remote) missing.push('location');
  if (!j?.salaryMin && !cleanWs(j?.salaryText)) missing.push('pay');
  if (cleanWs(j?.description).length < 40) missing.push('description');
  if (!j?.postedAt) missing.push('posted date');
  return missing;
}

// ── ranking port (same weights/reasons as Python) ──────────────
export function matchedSkills(j, p) {
  const hay = norm(`${j.title} ${(j.tags || []).join(' ')} ${j.description}`);
  return (p.skills || []).filter(s => norm(s) && hay.includes(norm(s)));
}
export function scoreJob(j, p, today = new Date(), query = '') {
  const reasons = [];
  const titleN = norm(j.title), companyN = norm(j.company);
  const hay = norm(`${j.title} ${j.company} ${(j.tags || []).join(' ')} ${(j.description || '').slice(0, 2000)}`);
  for (const bad of p.exclude_companies || [])
    if (norm(bad) && companyN.includes(norm(bad)))
      return [0, [`excluded company: ${j.company}`]];
  for (const bad of p.exclude_keywords || [])
    if (norm(bad) && hay.includes(norm(bad)))
      return [0, [`excluded keyword: ${bad}`]];
  if (p.remote_only && !j.remote)
    return [0, ['not remote (profile is remote-only)']];
  if ((p.job_types || []).length && j.jobType &&
      !p.job_types.some(t => norm(j.jobType).includes(norm(t)) ||
        norm(t).includes(norm(j.jobType))))
    return [0, [`job type ${j.jobType} not in profile types`]];
  let score = 0, bestTitle = 0;
  for (const target of p.target_titles || []) {
    const tn = norm(target);
    if (tn && titleN.includes(tn)) bestTitle = Math.max(bestTitle, 35);
    else { const tt = tokens(target), jt = tokens(j.title);
      if (tt.size && jt.size)
        bestTitle = Math.max(bestTitle,
          35 * [...tt].filter(t => jt.has(t)).length / tt.size); }
  }
  if (bestTitle) { score += bestTitle;
    reasons.push(`title fit +${bestTitle.toFixed(0)}`); }
  else if ((p.target_titles || []).length)
    reasons.push('title outside targets');
  const hits = matchedSkills(j, p);
  if ((p.skills || []).length) {
    const pts = 35 * hits.length / p.skills.length;
    score += pts;
    reasons.push(hits.length
      ? `skills ${hits.length}/${p.skills.length}: ${hits.slice(0, 6).join(', ')} +${pts.toFixed(0)}`
      : 'no profile skills named in posting');
  }
  const locN = norm(j.location);
  if (j.remote) { score += 12; reasons.push('remote +12'); }
  else if ((p.locations || []).length && locN) {
    if (p.locations.some(x => locN.includes(norm(x)) || norm(x).includes(locN))) {
      score += 12; reasons.push(`location match: ${j.location} +12`);
    } else reasons.push(`location differs: ${j.location}`);
  } else if (locN) { score += 6;
    reasons.push(`location stated: ${j.location} +6`); }
  // Nigeria weighting (skipped when the profile named places and
  // Nigeria is not one of them — their stated places win).
  if (isNigeriaJob(j) && (!(p.locations || []).length ||
      p.locations.some(x => isNigeriaJob({ location: x })))) {
    score += 6; reasons.push('Nigeria +6'); }
  if (p.salary_floor && j.salaryMin) {
    if (j.salaryCurrency && p.salary_currency &&
        j.salaryCurrency !== p.salary_currency)
      reasons.push(`salary ${formatSalary(j)} (different currency, not compared)`);
    else if ((j.salaryMax || j.salaryMin) >= p.salary_floor) {
      score += 10; reasons.push(`pay meets floor: ${formatSalary(j)} +10`);
    } else reasons.push(`pay below floor: ${formatSalary(j)}`);
  } else if (j.salaryMin) { score += 4;
    reasons.push(`pay stated: ${formatSalary(j)} +4`); }
  else reasons.push('pay not stated');
  const age = daysOld(j.postedAt, today);
  if (age != null) {
    if (age <= 3) { score += 8; reasons.push(`fresh (${age}d old) +8`); }
    else if (age <= 14) { score += 5; reasons.push(`recent (${age}d old) +5`); }
    else if (age <= 30) { score += 2; reasons.push(`${age}d old +2`); }
    else reasons.push(`stale (${age}d old)`);
  }
  // Empty rows demote: 2+ missing fields cost points (one missing
  // field is normal — e.g. pay not stated already earns no +4).
  const thin = thinFields(j);
  if (thin.length >= 2) {
    const penalty = Math.min(8, (thin.length - 1) * 2);
    score -= penalty;
    reasons.push(`thin posting −${penalty} (no ${thin.join(', ')})`); }
  if (j.deadline) { const left = daysOld(j.deadline, today);
    if (left != null && left > 0) {
      reasons.push(`deadline passed ${left}d ago`);
      score = Math.min(score, 5); } }
  const qf = queryFit(j, query);
  if (qf.terms) {
    if (qf.hits) { score += qf.points;
      reasons.push(`matches "${cleanWs(query)}" +${qf.points.toFixed(0)}`); }
    else { reasons.push(`off-target for "${cleanWs(query)}"`);
      score = Math.min(score, 12); }
  }
  return [Math.round(Math.max(0, Math.min(100, score)) * 10) / 10, reasons];
}

// ── dedupe port ────────────────────────────────────────────────
const urlKey = u => String(u || '').trim().toLowerCase()
  .replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
  .split('?')[0].split('#')[0];
const richness = j => Math.floor((j.description || '').length / 200) +
  (j.salaryMin ? 3 : 0) + (j.company ? 2 : 0) + (j.postedAt ? 2 : 0) +
  (j.tags || []).length + (j.applyUrl ? 1 : 0);
function mergeInto(keep, other) {
  for (const s of [other.source, ...(other.sources || [])])
    if (s && s !== keep.source && !keep.sources.includes(s))
      keep.sources.push(s);
  for (const t of other.tags || [])
    if (!keep.tags.includes(t)) keep.tags.push(t);
  for (const f of ['company', 'location', 'applyUrl', 'jobType',
      'salaryText', 'salaryCurrency', 'postedAt', 'deadline', 'externalId'])
    if (!keep[f] && other[f]) keep[f] = other[f];
  if (keep.salaryMin == null && other.salaryMin != null) {
    keep.salaryMin = other.salaryMin; keep.salaryMax = other.salaryMax; }
  if ((other.description || '').length > (keep.description || '').length)
    keep.description = other.description;
  keep.remote = keep.remote || other.remote;
  if (other.postedAt && (!keep.postedAt || other.postedAt > keep.postedAt))
    keep.postedAt = other.postedAt;
}
export function dedupeJobs(jobs) {
  const groups = new Map(), order = [];
  let merged = 0;
  for (const j of jobs) {
    if (!j.title.trim()) { merged++; continue; }
    const fp = fingerprint(j);
    let hit = groups.get(fp) || null;
    if (!hit && (j.url || j.applyUrl)) {
      const uk = urlKey(j.url || j.applyUrl);
      hit = order.find(c => uk && uk === urlKey(c.url || c.applyUrl)) || null;
    }
    if (!hit && norm(j.company)) {
      const jt = tokens(j.title);
      hit = order.find(c => norm(c.company) === norm(j.company) &&
        jt.size && tokens(c.title).size &&
        [...jt].filter(t => tokens(c.title).has(t)).length /
          new Set([...jt, ...tokens(c.title)]).size >= 0.85) || null;
    }
    if (!hit) {
      j.sources = (j.sources || []).filter(s => s && s !== j.source);
      groups.set(fp, j); order.push(j);
    } else {
      merged++;
      if (richness(j) > richness(hit)) {
        mergeInto(j, hit);
        j.sources = j.sources.filter(s => s !== j.source);
        order[order.indexOf(hit)] = j;
        groups.set(fp, j); groups.set(fingerprint(hit), j);
      } else mergeInto(hit, j);
    }
  }
  return [order, merged];
}

// ── sources (default boards, same shapes as Python) ────────────
const cache = new Map(); // url -> {at, text} bounded
async function getText(fetchImpl, url) {
  const hit = cache.get(url);
  if (hit && hit.impl === fetchImpl &&
      Date.now() - hit.at < 900000) return hit.text;
  let res;
  try {
    res = await fetchImpl(url, { signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': 'JobForge/1.0 (+personal job search; polite crawler)',
        Accept: 'application/json,text/html,*/*' } });
  } catch (e) {
    throw new Error(`network error from ${new URL(url).host}: ${e?.cause?.code || e?.name || 'fetch failed'}`);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${new URL(url).host}`);
  let text = await res.text();
  if (text.length > 2_000_000) text = text.slice(0, 2_000_000);
  if (cache.size >= 8) cache.clear();
  if (text.length < 1_500_000)
    cache.set(url, { at: Date.now(), text, impl: fetchImpl });
  return text;
}
async function getJSON(fetchImpl, url) {
  const raw = await getText(fetchImpl, url);
  try { return JSON.parse(raw); }
  catch { throw new Error(`non-JSON response from ${url.slice(0, 80)}`); }
}
function filterJobs(jobs, query, limit) {
  let out = jobs;
  if (query) {
    const words = query.toLowerCase().split(/[^a-z0-9+#.]+/)
      .filter(w => w.length > 1);
    out = jobs.filter(j => { const hay = `${j.title} ${j.company} ${(j.tags || []).join(' ')} ${(j.description || '').slice(0, 800)}`.toLowerCase();
      return words.some(w => hay.includes(w)); });
  }
  return out.slice(0, limit);
}
const shape = (name, rows) => { if (!Array.isArray(rows))
  throw new Error(`${name}: unexpected shape`); return rows; };

export const EMBED_SOURCES = {
  async remoteok(f, q, limit) {
    const data = shape('remoteok', await getJSON(f, 'https://remoteok.com/api'));
    const jobs = [];
    for (const row of data) {
      if (!row?.position) continue;
      const j = job({ title: row.position, company: row.company || '',
        location: row.location || 'Remote', remote: true,
        url: row.url || '', applyUrl: row.apply_url || row.url || '',
        source: 'remoteok', tags: row.tags || [],
        description: stripHtml(row.description || ''),
        postedAt: parseDate(row.date || row.epoch),
        externalId: String(row.id || '') });
      if (row.salary_min || row.salary_max) {
        j.salaryMin = row.salary_min; j.salaryMax = row.salary_max;
        j.salaryCurrency = 'USD';
        j.salaryText = `$${j.salaryMin || '?'}–$${j.salaryMax || '?'}`; }
      jobs.push(j);
    }
    return filterJobs(jobs, q, limit);
  },
  async remotive(f, q, limit) {
    let url = `https://remotive.com/api/remote-jobs?limit=${Math.max(limit, 50)}`;
    if (q) url += '&search=' + encodeURIComponent(q);
    const rows = shape('remotive', (await getJSON(f, url))?.jobs);
    return rows.map(row => salary(job({ title: row.title || '',
      company: row.company_name || '',
      location: row.candidate_required_location || 'Remote',
      remote: true, url: row.url || '', applyUrl: row.url || '',
      source: 'remotive', tags: row.tags || [],
      jobType: row.job_type || '',
      description: stripHtml(row.description || ''),
      postedAt: parseDate(row.publication_date),
      externalId: String(row.id || '') }), row.salary || ''))
      .filter(j => j.title).slice(0, limit);
  },
  async arbeitnow(f, q, limit) {
    const rows = shape('arbeitnow',
      (await getJSON(f, 'https://www.arbeitnow.com/api/job-board-api'))?.data);
    return filterJobs(rows.map(row => job({ title: row.title || '',
      company: row.company_name || '', location: row.location || '',
      remote: !!row.remote, url: row.url || '', applyUrl: row.url || '',
      source: 'arbeitnow', tags: row.tags || [],
      jobType: (row.job_types || []).join(', '),
      description: stripHtml(row.description || ''),
      postedAt: parseDate(row.created_at),
      externalId: String(row.slug || '') })).filter(j => j.title), q, limit);
  },
  async jobicy(f, q, limit) {
    const rows = shape('jobicy', (await getJSON(f,
      `https://jobicy.com/api/v2/remote-jobs?count=${Math.min(Math.max(limit, 10), 100)}`))?.jobs);
    const jobs = rows.map(row => {
      const j = job({ title: row.jobTitle || '',
        company: row.companyName || '', location: row.jobGeo || 'Remote',
        remote: true, url: row.url || '', applyUrl: row.url || '',
        source: 'jobicy',
        tags: Array.isArray(row.jobIndustry) ? row.jobIndustry : [],
        jobType: Array.isArray(row.jobType) ? row.jobType.join(', ')
          : String(row.jobType || ''),
        description: stripHtml(row.jobDescription || row.jobExcerpt || ''),
        postedAt: parseDate(row.pubDate),
        externalId: String(row.id || '') });
      if (row.annualSalaryMin || row.annualSalaryMax) {
        j.salaryMin = row.annualSalaryMin; j.salaryMax = row.annualSalaryMax;
        j.salaryCurrency = row.salaryCurrency || '';
        j.salaryText = `${j.salaryCurrency} ${j.salaryMin || '?'}–${j.salaryMax || '?'}`; }
      return j;
    }).filter(j => j.title);
    return filterJobs(jobs, q, limit);
  },
  async hackernews(f, q, limit) {
    const since = Math.floor(Date.now() / 1000) - 90 * 86400;
    const url = 'https://hn.algolia.com/api/v1/search_by_date?tags=job' +
      `&query=${encodeURIComponent(q || 'hiring')}` +
      `&numericFilters=${encodeURIComponent('created_at_i>' + since)}` +
      `&hitsPerPage=${Math.min(limit, 100)}`;
    const rows = shape('hackernews', (await getJSON(f, url))?.hits);
    return rows.map(row => {
      const m = String(row.title || '').match(/^(.+?)\s+is hiring/i);
      return job({ title: row.title || '',
        company: m ? m[1].trim() : '',
        remote: /remote/i.test(row.title || ''),
        url: row.url || `https://news.ycombinator.com/item?id=${row.objectID || ''}`,
        applyUrl: row.url || '', source: 'hackernews',
        description: stripHtml(row.story_text || ''),
        postedAt: parseDate(row.created_at),
        externalId: String(row.objectID || '') });
    }).filter(j => j.title).slice(0, limit);
  },
  async jobberman(f, q, limit, enrich = 5) {
    const url = 'https://www.jobberman.com/jobs' +
      (q ? '?q=' + encodeURIComponent(q) : '');
    const html = await getText(f, url);
    if (html.slice(0, 4000).toLowerCase().includes('just a moment'))
      throw new Error('jobberman: bot-challenge page, not job data');
    const jobs = parseListings(html, url, /\/listings\/[^"'#?]+/, 'jobberman');
    if (!jobs.length)
      throw new Error('jobberman: no listing anchors matched — page shape may have changed');
    const out = filterJobs(jobs, q, limit);
    // Bounded detail enrichment: fills company/location/description.
    for (const j of out.slice(0, enrich)) {
      if (j.description && j.company && j.location) continue;
      try { enrichJobberman(j, await getText(f, j.url)); }
      catch { /* card stays intact, never fatal */ }
    }
    return out;
  },
};
export function parseListings(html, pageUrl, pattern, source) {
  const jobs = [], seen = new Set();
  for (const m of String(html).matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1];
    if (!pattern.test(href)) continue;
    let url;
    try { url = new URL(href.split('?')[0], pageUrl).href; }
    catch { continue; }
    if (seen.has(url) || url.replace(/\/$/, '') === pageUrl.replace(/\/$/, ''))
      continue;
    seen.add(url);
    let title = stripHtml(m[2], 200).split('\n')[0].trim();
    if (title.length < 4) {
      const slug = url.replace(/\/$/, '').split('/').pop()
        .replace(/-[a-z0-9]{5,8}$/, '');
      title = slug.replace(/-/g, ' ').trim()
        .replace(/\b\w/g, c => c.toUpperCase());
    }
    let salaryText = '', location = '';
    if (title.includes('|')) {
      const parts = title.split('|').map(p => p.trim()).filter(Boolean);
      title = parts[0];
      for (const seg of parts.slice(1))
        if (/[$₦£€]|\/hr|\/month/.test(seg)) salaryText = seg;
        else if (!location) location = seg;
    }
    if (title.length < 4) continue;
    const j = job({ title, url, applyUrl: url, source, location,
      remote: /remote/i.test(title + ' ' + location) });
    if (salaryText) salary(j, salaryText);
    jobs.push(j);
  }
  return jobs;
}
export function parseJsonLdJobs(html, pageUrl, source) {
  const jobs = [];
  for (const m of String(html || '')
      .matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try { data = JSON.parse(m[1]); } catch { continue; }
    const byId = {}, stack = [data];
    while (stack.length) {
      const n = stack.pop();
      if (Array.isArray(n)) stack.push(...n);
      else if (n && typeof n === 'object') {
        // Stub {"@id": x} must never overwrite the named node.
        if (n['@id'] && (!byId[n['@id']] ||
            (!byId[n['@id']].name && n.name))) byId[n['@id']] = n;
        stack.push(...Object.values(n)
          .filter(v => v && typeof v === 'object'));
      }
    }
    const walk = [data];
    while (walk.length) {
      const n = walk.pop();
      if (Array.isArray(n)) { walk.push(...n); continue; }
      if (!n || typeof n !== 'object') continue;
      walk.push(...Object.values(n).filter(v => v && typeof v === 'object'));
      if (n['@type'] !== 'JobPosting') continue;
      let org = n.hiringOrganization || {};
      if (org && !org.name && org['@id']) org = byId[org['@id']] || org;
      let loc = n.jobLocation || {};
      if (Array.isArray(loc)) loc = loc[0] || {};
      const addr = loc.address || {};
      const location = typeof addr === 'string' ? addr
        : ['addressLocality', 'addressRegion', 'addressCountry']
          .map(k => addr[k]).filter(Boolean).join(', ');
      const j = job({ title: stripHtml(String(n.title || ''), 300),
        company: typeof org === 'object' ? (org.name || '') : String(org),
        location: location ||
          (n.jobLocationType === 'TELECOMMUTE' ? 'Remote' : ''),
        remote: n.jobLocationType === 'TELECOMMUTE',
        url: n.url || pageUrl, applyUrl: n.url || pageUrl, source,
        jobType: String(n.employmentType || '').replace(/_/g, '-')
          .toLowerCase().replace(/\b\w/g, c => c.toUpperCase()),
        description: stripHtml(String(n.description || '')),
        postedAt: parseDate(n.datePosted),
        deadline: parseDate(n.validThrough),
        tags: ['industry', 'occupationalCategory', 'qualifications']
          .map(k => n[k]).filter(Boolean).map(String),
        externalId: String(n['@id'] || '').includes('listing-')
          ? String(n['@id']).split('-').pop() : '' });
      const sal = n.baseSalary || {}, sv = sal.value || {};
      if (sv && (sv.minValue || sv.maxValue || sv.value)) {
        const mult = { month: 12, hour: 2080, week: 52, day: 260 }
          [String(sv.unitText || '').toLowerCase()] || 1;
        j.salaryMin = (sv.minValue || sv.value) * mult || null;
        j.salaryMax = (sv.maxValue || sv.value) * mult || null;
        j.salaryCurrency = sal.currency || '';
        j.salaryText = `${j.salaryCurrency} ${j.salaryMin || '?'}–${j.salaryMax || '?'}`;
      }
      if (j.title) jobs.push(j);
    }
  }
  return jobs;
}
const JB_EMBEDDED = { company: /"employer_name"\s*:\s*"([^"]+)"/,
  location: /"location_name"\s*:\s*"([^"]+)"/,
  jobType: /"work_type"\s*:\s*"([^"]+)"/,
  category: /"category_name"\s*:\s*"([^"]+)"/,
  level: /"experience_level"\s*:\s*"([^"]+)"/ };
export function enrichJobberman(j, html) {
  if (!html || html.slice(0, 4000).toLowerCase().includes('just a moment'))
    return j;
  const [d] = parseJsonLdJobs(html, j.url, 'jobberman');
  if (d) {
    j.company ||= d.company; j.location ||= d.location;
    j.jobType ||= d.jobType; j.remote ||= d.remote;
    j.postedAt ||= d.postedAt; j.deadline ||= d.deadline;
    j.externalId ||= d.externalId;
    if (d.description.length > j.description.length)
      j.description = d.description;
    if (d.salaryMin && !j.salaryMin) {
      j.salaryMin = d.salaryMin; j.salaryMax = d.salaryMax;
      j.salaryCurrency = d.salaryCurrency; j.salaryText = d.salaryText; }
    for (const t of d.tags) if (!j.tags.includes(t)) j.tags.push(t);
  }
  for (const [field, re] of Object.entries(JB_EMBEDDED)) {
    const m = html.match(re);
    if (!m) continue;
    const v = stripHtml(m[1].replace(/\\\//g, '/'), 200).trim();
    if (!v) continue;
    if (field === 'category' || field === 'level') {
      if (!j.tags.includes(v)) j.tags.push(v);
    } else if (!j[field] || (field === 'location' && v.length > j.location.length))
      j[field] = v;
  }
  if (/remote/i.test(j.location)) j.remote = true;
  if (!j.description) {
    const m = html.match(/<meta[^>]+property="og:description"[^>]+content="([^"]+)"/i);
    if (m) j.description = stripHtml(m[1], 2000);
  }
  return j;
}
export const DEFAULT_EMBED_SOURCES = ['remoteok', 'remotive',
  'arbeitnow', 'jobicy', 'hackernews', 'jobberman'];

// ── profiles / onboarding port ─────────────────────────────────
export const QUESTIONS = [
  ['name', 'Your full name (as it should appear on applications)', 'text'],
  ['headline', "Headline, e.g. 'Customer support specialist, 3 yrs'", 'text'],
  ['email', 'Email employers should reply to', 'text'],
  ['phone', 'Phone / WhatsApp number', 'text'],
  ['location', 'Where you live (city, state)', 'text'],
  ['target_titles', 'Job titles you want (comma separated)', 'list'],
  ['skills', 'Skills, tools, languages (comma separated)', 'list'],
  ['years_experience', 'Years of experience (number, blank if unsure)', 'number'],
  ['education', "Highest education, e.g. 'BSc Accounting, UNILAG 2022'", 'text'],
  ['summary', 'Two or three sentences about your work so far', 'text'],
  ['achievements', 'Achievements with numbers if you have them (comma separated)', 'list'],
  ['links', 'Links: LinkedIn, portfolio, GitHub (comma separated)', 'list'],
  ['locations', 'Places you can work (comma separated; blank = anywhere stated)', 'list'],
  ['remote_only', 'Remote only? (yes/no)', 'bool'],
  ['job_types', 'Job types: full-time, part-time, contract, internship (comma separated)', 'list'],
  ['salary_floor', 'Minimum monthly pay you would accept in NGN (blank = no floor)', 'money'],
  ['exclude_keywords', "Words that kill a job for you, e.g. 'commission only' (comma separated)", 'list'],
  ['exclude_companies', 'Companies to never show (comma separated)', 'list'],
];
const FIELDS = QUESTIONS.map(q => q[0]);
export const blankProfile = () => ({ name: '', headline: '', email: '',
  phone: '', location: '', skills: [], target_titles: [],
  years_experience: null, education: '', summary: '', achievements: [],
  links: [], remote_only: false, locations: [], job_types: [],
  salary_floor: null, salary_currency: 'NGN', exclude_keywords: [],
  exclude_companies: [] });
const splitList = v => { const out = [], seen = new Set();
  for (const item of (Array.isArray(v) ? v : String(v || '').split(/[,;\n]/))) {
    const s = String(item).trim();
    if (s && !seen.has(s.toLowerCase())) {
      seen.add(s.toLowerCase()); out.push(s.slice(0, 120)); } }
  return out.slice(0, 40); };
export function applyAnswer(profile, field, raw) {
  const kind = (QUESTIONS.find(q => q[0] === field) || [])[2];
  if (!kind) return [`unknown profile field: ${field}`];
  if (raw == null || raw === '') return [];
  if (kind === 'list') profile[field] = splitList(raw);
  else if (kind === 'bool') {
    const s = String(raw).trim().toLowerCase();
    if (['yes', 'y', 'true', '1', 'remote'].includes(s)) profile[field] = true;
    else if (['no', 'n', 'false', '0'].includes(s)) profile[field] = false;
    else return [`${field}: answer yes or no, got '${raw}'`];
  } else if (kind === 'number' || kind === 'money') {
    let text = String(raw).replace(/[₦$,\s]/g, '').toLowerCase(), mult = 1;
    if (text.endsWith('k')) { mult = 1000; text = text.slice(0, -1); }
    else if (text.endsWith('m')) { mult = 1e6; text = text.slice(0, -1); }
    const value = parseFloat(text) * mult;
    if (isNaN(value)) return [`${field}: not a number: '${raw}'`];
    if (value < 0 || (kind === 'number' && value > 60))
      return [`${field}: out of range: '${raw}'`];
    profile[field] = kind === 'money' ? value * 12 : value;
    if (kind === 'money') profile.salary_currency = 'NGN';
  } else profile[field] = String(raw).trim().slice(0, 2000);
  if (field === 'email' && profile.email && !profile.email.includes('@'))
    return ['email: does not look like an email address'];
  return [];
}
export function completeness(p) {
  const answered = FIELDS.filter(f =>
    ![null, '', false].includes(p[f]) && !(Array.isArray(p[f]) && !p[f].length));
  const missing = FIELDS.filter(f => !answered.includes(f));
  return { percent: Math.round(100 * answered.length / FIELDS.length),
    missing, ready: !!(p.target_titles?.length && p.skills?.length) };
}
export const nextQuestion = (p, skipped = []) => {
  for (const [field, prompt, kind] of QUESTIONS) {
    if (skipped.includes(field)) continue;
    const v = p[field];
    if (v == null || v === '' || (Array.isArray(v) && !v.length))
      return { field, prompt, kind };
  }
  return null;
};

// ── draft port (facts only, placeholders named) ────────────────
export function draftApplication(j, p) {
  const missing = [];
  const ph = label => { const tag = `[${label}]`;
    if (!missing.includes(tag)) missing.push(tag); return tag; };
  const hits = matchedSkills(j, p);
  const name = p.name || ph('your full name');
  const company = j.company || 'your organisation';
  const role = j.title || 'the advertised role';
  const lines = [`Dear ${company} Hiring Team,`, ''];
  let intro = `I am writing to apply for the ${role} position` +
    (j.location ? ` (${j.location})` : '') + '.';
  if (p.headline) intro += ` I am a ${p.headline}` +
    (p.years_experience ? ` with ${p.years_experience} years of experience` : '') + '.';
  else if (p.years_experience)
    intro += ` I bring ${p.years_experience} years of relevant experience.`;
  else intro += ' ' + ph('one line: your current role / headline');
  lines.push(intro, '');
  if (hits.length) lines.push(`The posting calls for ${hits.slice(0, 6).join(', ')} — these are core parts of my work` +
    (p.skills?.length ? ` (${p.skills.slice(0, 8).join(', ')})` : '') + '.', '');
  else if (p.skills?.length)
    lines.push(`My core skills include ${p.skills.slice(0, 8).join(', ')}.`, '');
  else lines.push(ph('your key skills relevant to this role'), '');
  if (p.summary) lines.push(p.summary.trim(), '');
  if (p.achievements?.length)
    lines.push('Relevant highlights:',
      ...p.achievements.slice(0, 5).map(a => `- ${a}`), '');
  if (p.education) lines.push(`Education: ${p.education}.`, '');
  if (p.links?.length)
    lines.push(`Work samples / profiles: ${p.links.join(' · ')}`, '');
  lines.push(`I would welcome the chance to discuss how I can contribute to ${company}. Thank you for your consideration.`,
    '', 'Kind regards,', name);
  const contact = [p.email, p.phone, p.location].filter(Boolean).join(' · ');
  lines.push(contact || ph('your email / phone'));
  if (!p.salary_floor) ph('salary expectation');
  ph('notice period / start date');
  return { coverLetter: lines.join('\n'), matchedSkills: hits,
    missingInfo: missing };
}

// ── store (peace.db.jobforge, bounded) ─────────────────────────
let memStore = null;
export function embedStore(ctx) {
  const db = ctx?.peace?.db;
  if (db && typeof db === 'object') {
    if (!db.jobforge || typeof db.jobforge !== 'object')
      db.jobforge = { seq: 0, draftSeq: 0, jobs: {}, profiles: {},
        drafts: [], lastSearch: null };
    return db.jobforge;
  }
  return memStore ??= { seq: 0, draftSeq: 0, jobs: {}, profiles: {},
    drafts: [], lastSearch: null };
}
const profRec = (store, key) => store.profiles[key] ??=
  { profile: blankProfile(), skipped: [], seen: [] };
function prune(store) {
  const ids = Object.keys(store.jobs);
  if (ids.length <= 300) return;
  const sorted = ids.map(id => store.jobs[id])
    .sort((a, b) => (a.status === 'dismissed' ? 0 : 1) -
      (b.status === 'dismissed' ? 0 : 1) || a.id - b.id);
  for (const j of sorted.slice(0, ids.length - 300))
    delete store.jobs[j.id];
  if (store.drafts.length > 100) store.drafts = store.drafts.slice(-100);
}
function upsert(store, j) {
  const fp = fingerprint(j);
  const existing = Object.values(store.jobs)
    .find(x => x.fingerprint === fp);
  if (existing) {
    const keepStatus = existing.status, keepId = existing.id;
    mergeInto(existing, j);
    existing.id = keepId; existing.status = keepStatus;
    existing.fingerprint = fp;
    return [existing, false];
  }
  j.id = ++store.seq; j.fingerprint = fp;
  store.jobs[j.id] = j;
  return [j, true];
}
// Tie-breaks after score/query fit: Nigeria first, then pay
// (stated + higher, USD-normalised), then complete rows over
// empty ones, then freshest. Equal scores must not fall through
// to alphabetical foreign rows.
const ranked = (store, p, query = '') => Object.values(store.jobs)
  .map(j => { const [score, reasons] = scoreJob(j, p, new Date(), query);
    return { ...j, score, scoreReasons: reasons,
      queryHits: queryFit(j, query).hits }; })
  .sort((a, b) => b.score - a.score || b.queryHits - a.queryHits ||
    (isNigeriaJob(b) ? 1 : 0) - (isNigeriaJob(a) ? 1 : 0) ||
    payRank(b) - payRank(a) ||
    thinFields(a).length - thinFields(b).length ||
    String(b.postedAt || '').localeCompare(String(a.postedAt || '')) ||
    a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
export const rankedJobs = ranked;
// List/digest keep discriminating on the last search term while
// the profile is empty; a real profile ranks on its own targets.
const rankQuery = (store, p) =>
  (!(p.target_titles || []).length && !(p.skills || []).length)
    ? (store.lastSearch?.query || '') : '';

// ── search pipeline ────────────────────────────────────────────
const inflight = new Map();
export async function embeddedSearch(ctx, store, key, query, fetchImpl) {
  if (inflight.has(key)) return inflight.get(key);
  const run = (async () => {
    const p = profRec(store, key).profile;
    const q = query || (p.target_titles || [])[0] || '';
    const heavy = process.memoryUsage().rss > 220 * 1024 * 1024;
    const limit = heavy ? 20 : 40;
    const settled = await Promise.allSettled(
      DEFAULT_EMBED_SOURCES.map(async name => {
        const jobs = name === 'jobberman'
          ? await EMBED_SOURCES.jobberman(fetchImpl, q, limit, heavy ? 0 : 5)
          : await EMBED_SOURCES[name](fetchImpl, q, limit);
        return { name, jobs };
      }));
    const perSource = [], all = [];
    settled.forEach((s, i) => {
      if (s.status === 'fulfilled') {
        perSource.push({ source: s.value.name, ok: true,
          fetched: s.value.jobs.length });
        all.push(...s.value.jobs);
      } else perSource.push({ source: DEFAULT_EMBED_SOURCES[i],
        ok: false, error: String(s.reason?.message || s.reason) });
    });
    if (!perSource.some(s => s.ok))
      throw new Error('all sources failed: ' +
        perSource.map(s => `${s.source}: ${s.error}`).join('; '));
    const [unique, merged] = dedupeJobs(all);
    let fresh = 0;
    for (const j of unique) { const [, isNew] = upsert(store, j);
      if (isNew) fresh++; }
    prune(store);
    const report = { query: q, fetched: all.length,
      unique: unique.length, merged, fresh, perSource };
    store.lastSearch = { at: Date.now(), query: q, fetched: all.length,
      fresh, failed: perSource.filter(s => !s.ok).map(s => s.source) };
    return report;
  })();
  inflight.set(key, run);
  try { return await run; } finally { inflight.delete(key); }
}

// ── bridge-shaped handler (same intents/buttons as Python) ─────
const HELP = '🧭 *JOBFORGE — real jobs, ranked for you*\n' +
  'Jobs found, ranked, drafted. You always send applications yourself.\n' +
  '│ .jobforge search <words> — search every board now\n' +
  '│ .jobforge list — your top matches, page by page\n' +
  '│ Tap a posting to view it, save it, dismiss it or draft\n' +
  '│ a cover letter for your review\n' +
  '│ .jobforge drafts — draft queue\n' +
  '│ .jobforge digest — what is new for you\n' +
  '│ .jobforge profile — your profile + completeness\n' +
  '│ .jobforge onboard — answer questions so ranking knows you\n' +
  '│ .jobforge sources — boards + rung status\n' +
  '│ Boards: Jobberman 🇳🇬 · RemoteOK · Remotive · Arbeitnow · Jobicy · Hacker News';
// Buttons say WHICH posting — rank, title AND company (same
// title at two companies must not read as one door). Company is
// preserved when truncating; the title gives up the space.
// Internal id rides the payload only, never the label.
const doorLabel = (verb, j, rank) => {
  const prefix = `${verb} ${rank ? rank + '. ' : ''}`;
  let company = cleanWs(j.company);
  if (company.length > 16) company = company.slice(0, 15).trimEnd() + '…';
  const suffix = company ? ` @ ${company}` : '';
  const room = 40 - prefix.length - suffix.length;
  let title = cleanWs(j.title);
  if (title.length > room)
    title = title.slice(0, Math.max(6, room - 1)).trimEnd() + '…';
  return prefix + title + suffix;
};
const jobButtons = (j, rank) => [
  btn(doorLabel('👀', j, rank), `.jobs show ${j.id}`),
  btn(doorLabel('⭐ Save', j, rank), `.jobs save ${j.id}`),
  btn(doorLabel('✍️ Draft', j, rank), `.jobs draft ${j.id}`),
  btn(doorLabel('🚫 Not', j, rank), `.jobs dismiss ${j.id}`)];
const postingDoors = (jobs, offset = 0) => jobs.map((j, i) =>
  btn(doorLabel('👀', j, offset + i + 1), `.jobs show ${j.id}`));
// Sequential rank first (live defect: five equal [18] with no
// order); score stays as the why, rank is the reading order.
// No visible #id — it competed with the rank; id stays internal
// (button payloads). Pay absence is named, source is cased.
const jobText = (j, rank) => {
  const bits = [`${rank ? rank + '. ' : ''}[${Math.round(j.score ?? 0)}] *${cleanWs(j.title)}*`];
  if (cleanWs(j.company)) bits.push(`@ ${cleanWs(j.company)}`);
  if (cleanWs(j.location)) bits.push(`(${cleanWs(j.location)})`);
  bits.push(formatSalary(j) || 'pay not stated');
  bits.push(`via ${sourceLabel(j.source)}${j.sources?.length
    ? ' +' + j.sources.map(sourceLabel).join(', ') : ''}`);
  return cleanWs(bits.join(' ')) + (j.url ? `\n${j.url}` : '');
};
const jobList = (jobs, offset = 0) =>
  jobs.map((j, i) => jobText(j, offset + i + 1));
// Pagination: More sends the NEXT page only (never page 1 again),
// and every page carries a further More until the last page,
// which carries none. Page rides the payload (.jobs list 2).
export const JOB_PAGE_SIZE = 5;
const pageOf = (all, page) => {
  const pages = Math.max(1, Math.ceil(all.length / JOB_PAGE_SIZE));
  const p = Math.min(pages, Math.max(1, Math.floor(page) || 1));
  const start = (p - 1) * JOB_PAGE_SIZE;
  return { jobs: all.slice(start, start + JOB_PAGE_SIZE),
    page: p, pages, start, end: Math.min(all.length,
      start + JOB_PAGE_SIZE) };
};
const pageButtons = ({ page, pages }) => [
  ...(page < pages
    ? [btn(`🏆 More matches — page ${page + 1} of ${pages}`,
        `.jobs list ${page + 1}`)] : []),
  ...(page > 1
    ? [btn(`⬅️ Page ${page - 1} of ${pages}`, `.jobs list ${page - 1}`)]
    : [])];
export function parseEmbedded(text) {
  const t = String(text || '').trim()
    .replace(/^[./!]jobs?\b/i, '').trim();
  if (!t || ['help', 'menu', '?'].includes(t.toLowerCase()))
    return ['help', ''];
  const [head, ...rest] = t.split(/\s+/);
  const known = ['search', 'list', 'show', 'save', 'dismiss', 'draft',
    'drafts', 'digest', 'profile', 'onboard', 'answer', 'skip',
    'top', 'new', 'sources', 'status'];
  if (known.includes(head.toLowerCase()))
    return [['top', 'new'].includes(head.toLowerCase()) ? 'list'
      : head.toLowerCase(), rest.join(' ')];
  return ['search', t];
}

export async function embeddedJobForge(ctx, text, key,
    { fetchImpl = null } = {}) {
  const store = embedStore(ctx);
  const rec = profRec(store, key);
  const p = rec.profile;
  const doFetch = fetchImpl || ctx?.peace?.fetch || globalThis.fetch;
  const [intent, arg] = parseEmbedded(text);

  if (intent === 'help')
    return R(HELP, { buttons: [btn('🔎 Search jobs', '.jobs search'),
      btn('🏆 My top matches', '.jobs list'),
      btn('🧭 Set up my profile', '.jobs onboard'),
      btn('📰 Today\'s digest', '.jobs digest')] });

  if (intent === 'sources' || intent === 'status') {
    const counts = {};
    for (const j of Object.values(store.jobs))
      counts[j.status] = (counts[j.status] || 0) + 1;
    const last = store.lastSearch;
    // Header internals (fetched counts, boards down, store
    // breakdown) are owner-only; everyone else gets boards +
    // their own match/draft counts.
    return R('🧭 *JOBFORGE — boards & your matches*\n' +
      `│ Boards: ${DEFAULT_EMBED_SOURCES.map(sourceLabel).join(' · ')}\n` +
      (ctx?.isOwner
        ? `│ Stored: ${Object.keys(store.jobs).length} jobs ` +
          `(${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(', ') || 'none yet'}) · ${store.drafts.length} drafts\n` +
          (last ? `│ Last search: "${last.query || 'all'}" — ${last.fetched} fetched, ${last.fresh} new` +
            (last.failed.length
              ? `, down: ${last.failed.map(sourceLabel).join(', ')}` : '') + '\n'
            : '│ No search yet this install.\n')
        : `│ Your matches: ${Object.keys(store.jobs).length} stored · ${store.drafts.length} drafts\n` +
          (last ? `│ Last search: "${last.query || 'all'}"\n`
            : '│ No search yet.\n')) +
      '│ Search any time: .jobforge search <words> — you always send applications yourself.',
      { buttons: [btn('🔎 Search jobs', '.jobs search'),
        btn('🏆 My top matches', '.jobs list')] });
  }

  if (intent === 'search') {
    let report;
    try { report = await embeddedSearch(ctx, store, key, arg, doFetch); }
    catch (e) {
      return R('🧭 *JOBFORGE — every board failed*\n' +
        (ctx?.isOwner ? `│ ${e.message}\n`
          : '│ The boards could not be reached just now.\n') +
        '│ Your stored matches are still here; nothing was faked.',
        { buttons: [btn('🏆 Show stored matches', '.jobs list'),
          btn('🔁 Try again', '.jobs search')] });
    }
    const failed = report.perSource.filter(s => !s.ok);
    const all = ranked(store, p, report.query)
      .filter(j => j.status !== 'dismissed');
    const pg = pageOf(all, 1);
    const jobs = pg.jobs;
    // Fetched/new/merged/boards-down are header internals:
    // owner-only. Everyone else sees range + query + order.
    const lines = [`🧭 *JOBFORGE* — showing ${jobs.length
        ? `${pg.start + 1}–${pg.end}` : 0} of ` +
      `${all.length} postings for "${cleanWs(report.query) || 'you'}"` +
      (ctx?.isOwner
        ? ` (${report.fetched} fetched, ${report.fresh} new, ` +
          `${report.merged} duplicates merged)` +
          (failed.length ? `. Boards down: ${failed
            .map(s => sourceLabel(s.source)).join(', ')}` : '')
        : '') +
      ' — best first, ranked for you.'];
    lines.push(...jobList(jobs, pg.start));
    if (!completeness(p).ready)
      lines.push('Ranking sharpens with your profile (target titles + skills): .jobforge onboard');
    return R(lines.join('\n\n'), { exactButtons: true, buttons: jobs.length
      ? [...postingDoors(jobs, pg.start),
         ...pageButtons(pg),
         btn('📰 Digest', '.jobs digest')]
      : [btn('🧭 Set up my profile', '.jobs onboard')] });
  }

  if (intent === 'list') {
    const all = ranked(store, p, rankQuery(store, p))
      .filter(j => j.status !== 'dismissed');
    if (!all.length)
      return R('No jobs stored yet. Search first — e.g. .jobforge search accountant',
        { buttons: [btn('🔎 Search now', '.jobs search')] });
    // .jobs list [page] — More payloads land here with the next
    // page number; out-of-range clamps to the last page.
    const pg = pageOf(all, parseInt(arg, 10) || 1);
    return R(`🧭 *Your matches* — showing ${pg.start + 1}–${pg.end} of ` +
      `${all.length} postings (page ${pg.page} of ${pg.pages}), best first.\n\n` +
      jobList(pg.jobs, pg.start).join('\n\n'),
      { exactButtons: true, buttons: [...postingDoors(pg.jobs, pg.start),
        ...pageButtons(pg),
        btn('🔎 Search fresh jobs', '.jobs search'),
        btn('📰 Digest', '.jobs digest')] });
  }

  if (['show', 'save', 'dismiss', 'draft'].includes(intent)) {
    const m = arg.match(/\d+/);
    const stored = m ? store.jobs[m[0]] : null;
    if (!stored)
      return R('Which job? Send .jobforge list, then tap the posting.',
        { buttons: [btn('🏆 My top matches', '.jobs list')] });
    const [score, reasons] = scoreJob(stored, p, new Date(), rankQuery(store, p));
    const j = { ...stored, score, scoreReasons: reasons };
    if (intent === 'show') {
      const hits = matchedSkills(stored, p);
      return R(jobText(j) +
        `\nStatus: ${j.status} · posted ${j.postedAt || '?'}` +
        (j.deadline ? ` · closes ${j.deadline}` : '') +
        `\nWhy this score: ${reasons.join('; ') || 'not ranked yet'}` +
        (hits.length ? `\nYour skills named: ${hits.join(', ')}` : '') +
        `\n\n${(j.description || '(no description captured)').slice(0, 1500)}`,
        { buttons: jobButtons(j).slice(1) });
    }
    if (intent === 'save' || intent === 'dismiss') {
      stored.status = intent === 'save' ? 'saved' : 'dismissed';
      return R(cleanWs(`${intent === 'save' ? '⭐ Saved' : '🚫 Dismissed'}: ${j.title} @ ${j.company || '?'}`),
        { buttons: [btn('🏆 My top matches', '.jobs list')] });
    }
    const draft = draftApplication(stored, p);
    const rec2 = { id: ++store.draftSeq, jobId: stored.id,
      status: 'draft', at: Date.now(), ...draft };
    store.drafts.push(rec2);
    if (store.drafts.length > 100) store.drafts = store.drafts.slice(-100);
    stored.status = 'drafted';
    return R(cleanWs(`✍️ Draft queued for ${j.title} @ ${j.company || '?'}.`) +
      (draft.missingInfo.length
        ? `\nFill before sending: ${draft.missingInfo.join(', ')}` : '') +
      `\n\n${draft.coverLetter}\n\nReview it, then apply yourself at the posting link — JobForge never submits for you.`,
      { buttons: [btn('📥 Draft queue', '.jobs drafts'),
        btn('🏆 My top matches', '.jobs list')] });
  }

  if (intent === 'drafts') {
    if (!store.drafts.length)
      return R('Draft queue is empty.',
        { buttons: [btn('🏆 My top matches', '.jobs list')] });
    return R(store.drafts.slice(-10).map(d => {
      const j = store.jobs[d.jobId];
      return `✍️ [${d.status}] ${j?.title || '?'} @ ${j?.company || '?'}` +
        (d.missingInfo.length ? ` · missing ${d.missingInfo.length}` : '');
    }).join('\n'), { buttons: [btn('🏆 My top matches', '.jobs list')] });
  }

  if (intent === 'digest') {
    const seen = new Set(rec.seen || []);
    const all = ranked(store, p, rankQuery(store, p));
    const fresh = all.filter(j => !seen.has(j.id) &&
      j.status === 'new' && j.score >= 25).slice(0, 10);
    const freshTotal = all.filter(j => !seen.has(j.id) &&
      j.status === 'new' && j.score >= 25).length;
    const top = all.filter(j => ['new', 'saved'].includes(j.status))
      .slice(0, 5);
    const soon = all.filter(j => j.deadline &&
      ['new', 'saved'].includes(j.status) &&
      daysOld(j.deadline) != null &&
      daysOld(j.deadline) >= -7 && daysOld(j.deadline) <= 0);
    const comp = completeness(p);
    const out = ['📰 *JobForge digest — your matches*'];
    if (!comp.ready)
      out.push(`Profile ${comp.percent}% complete — ranking is weak until target titles + skills are set. Missing: ${comp.missing.slice(0, 6).join(', ')}`);
    out.push(`*New for you — showing ${fresh.length} of ${freshTotal}*`,
      ...(fresh.length ? jobList(fresh)
        : ['Nothing new above your score bar.']));
    if (soon.length) out.push('*Closing within 7 days*', ...jobList(soon));
    out.push('*Top matches overall*',
      ...(top.length ? jobList(top)
        : ['No jobs stored yet — run a search.']));
    const waiting = store.drafts.filter(d => d.status === 'draft').length;
    if (waiting) out.push(`${waiting} draft(s) waiting for your review. Nothing is ever submitted for you.`);
    rec.seen = [...seen, ...fresh.map(j => j.id)].slice(-500);
    return R(out.join('\n\n'), { exactButtons: true, buttons: [
      ...postingDoors((fresh.length ? fresh : top).slice(0, 3)),
      btn('🔎 Search fresh jobs', '.jobs search'),
      btn('🏆 My top matches', '.jobs list')] });
  }

  if (intent === 'profile') {
    const comp = completeness(p);
    return R(`🧭 Your profile${p.name ? ' (' + cleanWs(p.name) + ')' : ''}: ${comp.percent}% complete.\n` +
      `Targets: ${(p.target_titles || []).join(', ') || 'not set'}\n` +
      `Skills: ${(p.skills || []).join(', ') || 'not set'}\n` +
      (comp.missing.length
        ? `Still missing: ${comp.missing.slice(0, 8).join(', ')}`
        : 'Complete — ranking and drafts have everything.'),
      { buttons: [btn('🧭 Continue setup', '.jobs onboard'),
        btn('🏆 My top matches', '.jobs list')] });
  }

  if (['onboard', 'answer', 'skip'].includes(intent)) {
    rec.skipped ??= [];
    if (intent === 'skip') {
      const q = nextQuestion(p, rec.skipped);
      if (q && !rec.skipped.includes(q.field)) rec.skipped.push(q.field);
    } else if (intent === 'answer' || (intent === 'onboard' && arg)) {
      const q = nextQuestion(p, rec.skipped);
      if (q) {
        const errors = applyAnswer(p, q.field, arg);
        if (errors.length)
          return R(`That didn't parse: ${errors.join('; ')}\n${q.prompt}`,
            { buttons: [btn('⏭️ Skip this one', '.jobs skip')] });
      }
    }
    const q = nextQuestion(p, rec.skipped);
    const comp = completeness(p);
    if (!q)
      return R(`✅ Profile setup done (${comp.percent}% answered` +
        (rec.skipped.length ? `, skipped: ${rec.skipped.join(', ')}` : '') +
        '). Ranking and drafts use what you gave; skipped facts stay blank, never invented.',
        { buttons: [btn('🔎 Search jobs', '.jobs search'),
          btn('🏆 My top matches', '.jobs list')] });
    return R(`🧭 Setting up your profile (${comp.percent}% done). ${q.prompt}\nReply: .jobs answer <your answer> — or tap Skip. Blank facts are never invented.`, 
      { buttons: [btn('⏭️ Skip this one', '.jobs skip')] });
  }

  return R(HELP, { buttons: [btn('🔎 Search jobs', '.jobs search')] });
}
