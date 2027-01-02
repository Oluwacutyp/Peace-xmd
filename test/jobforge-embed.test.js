import test from 'node:test';
import assert from 'node:assert/strict';
import { callJobForge } from '../src/jobforge.js';
import { dedupeJobs, embeddedJobForge, parseJsonLdJobs,
  parseListings, scoreJob, stripHtml } from '../src/jobforge-embed.js';

// Fake boards: real shapes, offline. One board down (jobicy 500)
// proves partial failure is named, not fatal.
const JB_HTML = `<html><body>
<a href="/listings/accountant-at-bakery-lagos-abc123">Accountant</a>
<a href="/listings/driver-at-logistics-abuja-def456">Driver</a>
</body></html>`;
const JB_DETAIL = `<html><head>
<script type="application/ld+json">{"@type":"JobPosting",
"title":"Accountant","description":"<p>Excel and reconciliations</p>",
"datePosted":"2027-01-01","employmentType":"FULL_TIME",
"hiringOrganization":{"@id":"#org"},
"@graph":[{"@id":"#org","name":"Bakery Ltd"}]}</script>
<script>var x={"employer_name":"Bakery Ltd","location_name":"Lagos","work_type":"Full Time","category_name":"Accounting"};</script>
</head></html>`;
const fakeFetch = async url => {
  const u = String(url);
  const json = obj => ({ ok: true, status: 200,
    text: async () => JSON.stringify(obj),
    json: async () => obj });
  const text = t => ({ ok: true, status: 200, text: async () => t,
    json: async () => { throw new Error('not json'); } });
  if (u.includes('remoteok.com')) return json([{ legal: 'notice' },
    { id: 1, position: 'Accountant', company: 'Bakery Ltd',
      location: 'Remote', url: 'https://remoteok.com/j/1',
      tags: ['excel'], description: '<p>Excel books</p>',
      date: '2027-01-01T00:00:00Z', salary_min: 40000,
      salary_max: 60000 }]);
  if (u.includes('remotive.com')) return json({ jobs: [
    { id: 2, title: 'Accountant', company_name: 'Bakery Ltd',
      candidate_required_location: 'Worldwide',
      url: 'https://remotive.com/j/2', tags: ['excel'],
      job_type: 'full_time', description: 'Excel',
      publication_date: '2027-01-01', salary: '$50k' }] });
  if (u.includes('arbeitnow.com')) return json({ data: [
    { title: 'Bookkeeper', company_name: 'ShopCo', location: 'Berlin',
      remote: false, url: 'https://arbeitnow.com/j/3', tags: [],
      job_types: ['full-time'], description: 'Books',
      created_at: 1798675200, slug: 'bookkeeper' }] });
  if (u.includes('jobicy.com'))
    return { ok: false, status: 500, text: async () => 'down' };
  if (u.includes('hn.algolia.com')) return json({ hits: [
    { objectID: '9', title: 'FinCo is hiring an Accountant (Remote)',
      url: 'https://finco.example/jobs/9', story_text: 'excel',
      created_at: '2027-01-01T00:00:00Z' }] });
  if (u.includes('jobberman.com/jobs')) return text(JB_HTML);
  if (u.includes('jobberman.com/listings/')) return text(JB_DETAIL);
  throw new Error('unexpected url ' + u);
};
const mkCtx = () => ({ from: '2348000000000@s.whatsapp.net',
  isOwner: true, arg: '', peace: { db: {}, fetch: fakeFetch } });

test('embedded search: no JOBFORGE_URL, boards merged, down board named', async () => {
  const ctx = mkCtx();
  const r = await callJobForge(ctx, '.jobs search accountant',
    { fetchImpl: fakeFetch, env: {} });
  assert.match(r.text, /JOBFORGE/);
  assert.match(r.text, /Accountant/);
  assert.match(r.text, /Boards down: Jobicy/);
  assert.match(r.text, /duplicates merged/);
  assert.ok(r.buttons.some(b => /^\.jobs (show|save|list)/.test(b.id)));
  assert.ok(ctx.peace.db.jobforge.jobs);
  const stored = Object.values(ctx.peace.db.jobforge.jobs);
  assert.ok(stored.length >= 2);
  // RemoteOK+Remotive same role/company/remote deduped to one record
  const bakery = stored.filter(j => j.company === 'Bakery Ltd' &&
    j.title === 'Accountant');
  assert.equal(bakery.length, 1);
  assert.ok(bakery[0].sources.length >= 1);
  // Jobberman card merged into the same Bakery record (fuzzy
  // same-company+title, Python parity) — source unioned, not lost.
  assert.ok(bakery[0].sources.includes('jobberman') ||
    bakery[0].source === 'jobberman');
});

test('embedded lifecycle: onboard -> list -> show -> save -> draft -> digest', async () => {
  const ctx = mkCtx();
  await callJobForge(ctx, '.jobs search accountant',
    { fetchImpl: fakeFetch, env: {} });
  let r = await embeddedJobForge(ctx, '.jobs onboard', 'owner',
    { fetchImpl: fakeFetch });
  assert.match(r.text, /full name/);
  r = await embeddedJobForge(ctx, '.jobs answer Ada Lovelace', 'owner',
    { fetchImpl: fakeFetch });
  assert.match(r.text, /Headline/);
  // skip to target_titles/skills via direct profile seed + answers
  const prof = ctx.peace.db.jobforge.profiles.owner.profile;
  prof.target_titles = ['Accountant']; prof.skills = ['excel'];
  prof.email = 'ada@example.com'; prof.summary = 'Books kept clean.';
  r = await embeddedJobForge(ctx, '.jobs list', 'owner',
    { fetchImpl: fakeFetch });
  const id = r.buttons.find(b => /^\.jobs show \d+$/.test(b.id)).id.split(' ')[2];
  assert.ok(!/#\d+/.test(r.text), r.text);
  r = await embeddedJobForge(ctx, `.jobs show ${id}`, 'owner',
    { fetchImpl: fakeFetch });
  assert.match(r.text, /Why this score/);
  r = await embeddedJobForge(ctx, `.jobs save ${id}`, 'owner',
    { fetchImpl: fakeFetch });
  assert.match(r.text, /Saved/);
  r = await embeddedJobForge(ctx, `.jobs draft ${id}`, 'owner',
    { fetchImpl: fakeFetch });
  assert.match(r.text, /Draft queued/);
  assert.match(r.text, /Ada Lovelace/);
  assert.match(r.text, /never submits/);
  r = await embeddedJobForge(ctx, '.jobs drafts', 'owner',
    { fetchImpl: fakeFetch });
  assert.match(r.text, /\[draft\] Accountant/);
  r = await embeddedJobForge(ctx, '.jobs digest', 'owner',
    { fetchImpl: fakeFetch });
  assert.match(r.text, /JobForge digest/);
  assert.match(r.text, /Top matches/);
  r = await embeddedJobForge(ctx, '.jobs sources', 'owner',
    { fetchImpl: fakeFetch });
  assert.match(r.text, /boards & your matches/);
  assert.ok(!/rung|JOBFORGE_URL/.test(r.text), r.text);
  assert.match(r.text, /Jobberman/);
});

test('external preferred when set; down external falls back embedded', async () => {
  const ctx = mkCtx();
  let hit = '';
  const extFetch = async url => { hit = String(url);
    if (hit.includes('/bridge'))
      return { ok: true, status: 200,
        json: async () => ({ text: 'EXTERNAL ANSWER', buttons: [] }) };
    return fakeFetch(url); };
  let r = await callJobForge(ctx, '.jobs list',
    { fetchImpl: extFetch, env: { JOBFORGE_URL: 'http://host:8765' } });
  assert.equal(r.text, 'EXTERNAL ANSWER');
  const downFetch = async url => {
    if (String(url).includes('/bridge')) {
      const e = new Error('refused'); e.cause = { code: 'ECONNREFUSED' };
      throw e; }
    return fakeFetch(url); };
  r = await callJobForge(ctx, '.jobs search accountant',
    { fetchImpl: downFetch, env: { JOBFORGE_URL: 'http://host:8765' } });
  assert.match(r.text, /External JobForge unreachable/);
  assert.match(r.text, /embedded rung answered/);
  assert.match(r.text, /Accountant/);
});

test('all boards down = honest failure, stored matches offered', async () => {
  const ctx = mkCtx();
  const dead = async () => { throw new Error('offline'); };
  const r = await embeddedJobForge(ctx, '.jobs search x', 'owner',
    { fetchImpl: dead });
  assert.match(r.text, /every board failed/);
  assert.match(r.text, /nothing was faked/);
});

test('ranking/dedupe/strip port sanity', () => {
  assert.equal(stripHtml('<p>A &amp; B</p><script>x</script>'), 'A & B');
  const [score, reasons] = scoreJob(
    { title: 'Accountant', company: 'X', location: 'Remote',
      remote: true, tags: ['excel'], description: 'excel',
      salaryMin: null, postedAt: new Date().toISOString().slice(0, 10) },
    { target_titles: ['Accountant'], skills: ['excel'],
      locations: [], job_types: [], exclude_keywords: [],
      exclude_companies: [] });
  assert.ok(score >= 80, String(score));
  assert.ok(reasons.some(r => r.includes('title fit')));
  const [unique, merged] = dedupeJobs([
    { title: 'Accountant', company: 'X', location: 'Remote',
      remote: true, url: 'https://a/1', source: 'remoteok',
      sources: [], tags: [], description: '' },
    { title: 'Accountant', company: 'X', location: 'Worldwide',
      remote: true, url: 'https://b/2', source: 'remotive',
      sources: [], tags: [], description: 'longer '.repeat(50) }]);
  assert.equal(unique.length, 1);
  assert.equal(merged, 1);
  assert.equal(parseListings(JB_HTML, 'https://www.jobberman.com/jobs',
    /\/listings\//, 'jobberman').length, 2);
  assert.equal(parseJsonLdJobs(JB_DETAIL, 'https://x/1', 'jobberman')[0]
    .company, 'Bakery Ltd');
});
