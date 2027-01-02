// JobForge pagination/labels/ranking fixes: More = next page
// only (further More until end), company in button labels, no
// visible #id competing with rank, header internals owner-only,
// pay-not-stated named, source casing, Nigeria/pay tie-break,
// empty rows demoted.
import test from 'node:test';
import assert from 'node:assert/strict';
import { embeddedJobForge, rankedJobs, scoreJob, sourceLabel }
  from '../src/jobforge-embed.js';

const profile = { target_titles: [], skills: [], locations: [],
  job_types: [], exclude_keywords: [], exclude_companies: [] };
const mkFetch = () => async url => {
  const u = String(url);
  const json = obj => ({ ok: true, status: 200,
    text: async () => JSON.stringify(obj), json: async () => obj });
  if (u.includes('remoteok')) return json([{ legal: 1 },
    ...Array.from({ length: 12 }, (_, i) => ({
      id: i + 1, position: `Accountant ${i + 1}`,
      company: `Co${i + 1}`, location: 'Remote',
      url: `https://remoteok.com/j/${i + 1}`, tags: [],
      description: 'books and reconciliations',
      date: '2027-01-01T00:00:00Z',
      ...(i < 6 ? { salary_min: 40000, salary_max: 60000 } : {}) }))]);
  if (u.includes('remotive')) return json({ jobs: [] });
  if (u.includes('arbeitnow')) return json({ data: [] });
  if (u.includes('jobicy')) return json({ jobs: [] });
  if (u.includes('hn.algolia')) return json({ hits: [] });
  if (u.includes('jobberman'))
    return { ok: true, status: 200,
      text: async () => '<html>no listings</html>' };
  throw new Error(u);
};
const mkCtx = isOwner => ({ from: '1@s.whatsapp.net', isOwner,
  peace: { db: {}, fetch: mkFetch() } });
const doors = r => r.buttons.filter(b => /^\.jobs show \d+$/.test(b.id));
const more = r => r.buttons.find(b => /More matches/.test(b.label));

test('More sends next page only, further More until end', async () => {
  const ctx = mkCtx(false);
  const fetchImpl = ctx.peace.fetch;
  const p1 = await embeddedJobForge(ctx, '.jobs search accountant',
    'wa-t', { fetchImpl });
  assert.match(p1.text, /showing 1–5 of 12 postings/);
  assert.equal(doors(p1).length, 5);
  assert.equal(more(p1).id, '.jobs list 2');
  const p2 = await embeddedJobForge(ctx, '.jobs list 2', 'wa-t',
    { fetchImpl });
  assert.match(p2.text, /showing 6–10 of 12 postings \(page 2 of 3\)/);
  assert.match(p2.text, /\n6\. \[\d+\]/);
  assert.equal(more(p2).id, '.jobs list 3');
  const ids1 = new Set(doors(p1).map(b => b.id));
  for (const b of doors(p2)) assert.ok(!ids1.has(b.id),
    'page 2 repeats page 1: ' + b.id);
  const p3 = await embeddedJobForge(ctx, '.jobs list 3', 'wa-t',
    { fetchImpl });
  assert.match(p3.text, /showing 11–12 of 12 postings \(page 3 of 3\)/);
  assert.match(p3.text, /\n11\. \[\d+\]/);
  assert.equal(doors(p3).length, 2);
  assert.equal(more(p3), undefined, 'More at end: ' +
    JSON.stringify(p3.buttons));
  const beyond = await embeddedJobForge(ctx, '.jobs list 99', 'wa-t',
    { fetchImpl });
  assert.match(beyond.text, /page 3 of 3/);
  assert.equal(more(beyond), undefined);
  // unpaid rows say so instead of silently omitting pay
  assert.match(p2.text + p3.text, /pay not stated/);
});

test('labels carry company, no visible #id, source casing', async () => {
  const ctx = mkCtx(false);
  const r = await embeddedJobForge(ctx, '.jobs search accountant',
    'wa-t', { fetchImpl: ctx.peace.fetch });
  for (const b of doors(r)) {
    assert.match(b.label, /@ Co\d+/, b.label);
    assert.ok(b.label.length <= 40, b.label);
  }
  assert.ok(!/#\d+/.test(r.text), r.text);
  assert.match(r.text, /via RemoteOK/);
  assert.ok(!/via remoteok/.test(r.text));
  assert.equal(sourceLabel('jobberman'), 'Jobberman');
  assert.equal(sourceLabel('hackernews'), 'Hacker News');
  assert.equal(sourceLabel('arbeitnow'), 'Arbeitnow');
  // internal id still rides the payload
  const show = await embeddedJobForge(ctx, doors(r)[0].id, 'wa-t',
    { fetchImpl: ctx.peace.fetch });
  assert.ok(!/#\d+/.test(show.text), show.text);
  for (const b of show.buttons) assert.match(b.label, /@ Co\d+/);
});

test('header internals owner-only', async () => {
  const guest = mkCtx(false);
  const g = await embeddedJobForge(guest, '.jobs search accountant',
    'wa-g', { fetchImpl: guest.peace.fetch });
  assert.ok(!/fetched|duplicates merged|Boards down/.test(g.text),
    g.text);
  const owner = mkCtx(true);
  const o = await embeddedJobForge(owner, '.jobs search accountant',
    'owner', { fetchImpl: owner.peace.fetch });
  assert.match(o.text, /fetched/);
  assert.match(o.text, /duplicates merged/);
  assert.match(o.text, /Boards down: Jobberman/);
  const gs = await embeddedJobForge(guest, '.jobs sources', 'wa-g',
    { fetchImpl: guest.peace.fetch });
  assert.match(gs.text, /RemoteOK/);
  assert.ok(!/fetched|down:/.test(gs.text), gs.text);
});

const base = o => ({ id: 0, title: 'Accountant', company: 'Co',
  location: 'Remote', remote: true, tags: [],
  description: 'books and reconciliations in detail',
  salaryMin: 50000, salaryMax: 60000, salaryCurrency: 'USD',
  salaryText: '', source: 'remoteok', sources: [],
  postedAt: '2027-01-01', status: 'new', ...o });

test('Nigeria + pay weighting breaks ties', () => {
  const lagos = base({ id: 1, location: 'Lagos, Nigeria',
    remote: false, source: 'jobberman', salaryCurrency: 'NGN',
    salaryMin: 2400000, salaryMax: 3600000 });
  const berlin = base({ id: 2, location: 'Berlin, Germany',
    remote: false, source: 'arbeitnow' });
  const [lagosScore, lagosWhy] = scoreJob(lagos, profile,
    new Date('2027-01-02'), 'accountant');
  const [berlinScore] = scoreJob(berlin, profile,
    new Date('2027-01-02'), 'accountant');
  assert.ok(lagosScore > berlinScore, `${lagosScore} vs ${berlinScore}`);
  assert.ok(lagosWhy.some(r => /Nigeria/.test(r)));
  // exact score tie: Nigeria first, then higher pay first
  const store = { jobs: {
    1: base({ id: 1, title: 'Accountant A', salaryMax: 90000 }),
    2: base({ id: 2, title: 'Accountant B', salaryMax: 50000 }),
    3: base({ id: 3, title: 'Accountant C', location: 'Abuja',
      source: 'jobberman', salaryCurrency: 'NGN',
      salaryMin: 1200000, salaryMax: 1800000 }) } };
  const order = rankedJobs(store, profile, 'accountant')
    .map(j => j.id);
  assert.equal(order[0], 3, 'Nigeria wins tie: ' + order);
  assert.ok(order.indexOf(1) < order.indexOf(2),
    'higher pay wins tie: ' + order);
});

test('empty rows demoted, pay not stated in reasons', () => {
  const full = base({ id: 1 });
  const empty = base({ id: 2, company: '', location: '',
    remote: false, description: '', salaryMin: null,
    salaryMax: null, salaryCurrency: '', postedAt: '' });
  const [fullScore] = scoreJob(full, profile,
    new Date('2027-01-02'), 'accountant');
  const [emptyScore, emptyWhy] = scoreJob(empty, profile,
    new Date('2027-01-02'), 'accountant');
  assert.ok(emptyScore < fullScore - 10,
    `${emptyScore} vs ${fullScore}`);
  assert.ok(emptyWhy.some(r => /pay not stated/.test(r)), emptyWhy);
  assert.ok(emptyWhy.some(r => /thin posting/.test(r)), emptyWhy);
  const order = rankedJobs({ jobs: { 1: full, 2: empty } },
    profile, 'accountant').map(j => j.id);
  assert.deepEqual(order, [1, 2]);
});
