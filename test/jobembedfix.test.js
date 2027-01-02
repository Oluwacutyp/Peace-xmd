// Live defects 2027-01-02 (self-chat tap): jobforge ranking all
// [18] off-target equal, no showing label, salary no commas/
// period, double spaces, internals wording, generic buttons;
// nativeform step1 duplicate overview + cancel hint missing on
// later steps; desk % unlabelled, GBP dropped, Portfolio label.
import test from 'node:test';
import assert from 'node:assert/strict';
import { embeddedJobForge, formatSalary, queryFit, scoreJob }
  from '../src/jobforge-embed.js';
import { formFallbackText, fillReply, FORM_TEMPLATES,
  takeTextFormAnswer, TextFormSessions } from '../src/nativeform.js';
import { ALL_COMMANDS } from '../src/registry.js';

const emptyProfile = { target_titles: [], skills: [], locations: [],
  job_types: [], exclude_keywords: [], exclude_companies: [] };
const mkJob = o => ({ title: '', company: '', location: 'Remote',
  remote: true, tags: [], description: '', salaryMin: 50000,
  salaryMax: 60000, salaryCurrency: 'USD', salaryText: '',
  postedAt: new Date().toISOString().slice(0, 10), ...o });

test('query term discriminates with NO profile (not all [18])', () => {
  const on = mkJob({ title: 'Accountant', company: 'Bakery Ltd' });
  const off = mkJob({ title: 'Truck Driver', company: 'Logistics Co' });
  const [onScore, onWhy] = scoreJob(on, emptyProfile, new Date(),
    'accountant');
  const [offScore, offWhy] = scoreJob(off, emptyProfile, new Date(),
    'accountant');
  assert.ok(onScore > offScore + 30, `${onScore} vs ${offScore}`);
  assert.ok(offScore <= 12, `off-target capped: ${offScore}`);
  assert.ok(onWhy.some(r => r.includes('matches "accountant"')));
  assert.ok(offWhy.some(r => r.includes('off-target')));
  assert.equal(queryFit(off, 'accountant').hits, 0);
  assert.ok(queryFit(on, 'accountant').points >= 40);
});

test('salary commas + period, NGN monthly / USD yearly', () => {
  assert.equal(formatSalary({ salaryMin: 1800000, salaryMax: 3000000,
    salaryCurrency: 'NGN', salaryText: 'NGN 1800000–3000000' }),
    '₦150,000–₦250,000/month');
  assert.equal(formatSalary({ salaryMin: 50000, salaryMax: 70000,
    salaryCurrency: 'USD', salaryText: '$50000–$70000' }),
    '$50,000–$70,000/yr');
  assert.equal(formatSalary({ salaryText: '₦200000/month' }),
    '₦200,000/month');
});

test('search reply: showing label, sequential ranks, doors, clean', async () => {
  const jobs = Array.from({ length: 7 }, (_, i) => ({
    id: i + 1, position: `Accountant ${i + 1}`,
    company: `Co${i}`, location: 'Remote',
    url: `https://remoteok.com/j/${i}`, tags: [],
    description: 'books', date: '2027-01-01T00:00:00Z',
    salary_min: 40000, salary_max: 60000 }));
  const fetchImpl = async url => {
    const u = String(url);
    const json = obj => ({ ok: true, status: 200,
      text: async () => JSON.stringify(obj), json: async () => obj });
    if (u.includes('remoteok')) return json([{ legal: 1 }, ...jobs]);
    if (u.includes('remotive')) return json({ jobs: [] });
    if (u.includes('arbeitnow')) return json({ data: [] });
    if (u.includes('jobicy')) return json({ jobs: [] });
    if (u.includes('hn.algolia')) return json({ hits: [] });
    if (u.includes('jobberman'))
      return { ok: true, status: 200,
        text: async () => '<html><a href="/listings/accountant-x-abc123">Accountant</a></html>' };
    throw new Error(u);
  };
  const ctx = { from: '1@s.whatsapp.net', isOwner: false,
    peace: { db: {}, fetch: fetchImpl } };
  const r = await embeddedJobForge(ctx, '.jobs search accountant',
    'wa-test', { fetchImpl });
  assert.match(r.text, /showing 1–5 of \d+ postings for "accountant"/);
  assert.match(r.text, /\n1\. \[\d+\] \*Accountant/);
  assert.match(r.text, /\n2\. \[\d+\]/);
  assert.match(r.text, /\$40,000–\$60,000\/yr/);
  for (const line of r.text.split('\n'))
    assert.ok(!/ {2}/.test(line), 'double space: ' + line);
  assert.ok(!/embedded|rung|JOBFORGE_URL|wa-test/.test(r.text), r.text);
  const doors = r.buttons.filter(b => /^\.jobs show \d+$/.test(b.id));
  assert.equal(doors.length, 5);
  assert.match(doors[0].label, /1\. Accountant 1 @ Co0/);
  assert.match(doors[1].label, /2\. /);
  assert.equal(r.exactButtons, true);
  const list = await embeddedJobForge(ctx, '.jobs list', 'wa-test',
    { fetchImpl });
  assert.match(list.text, /showing 1–\d+ of \d+ postings \(page 1 of \d+\)/);
  assert.ok(list.buttons.filter(b => /show/.test(b.id)).length >= 5);
  const help = await embeddedJobForge(ctx, '.jobs help', 'wa-test',
    { fetchImpl });
  assert.ok(!/embedded|external host/i.test(help.text), help.text);
  const src = await embeddedJobForge(ctx, '.jobs sources', 'wa-test',
    { fetchImpl });
  assert.ok(!/rung|JOBFORGE_URL/.test(src.text), src.text);
});

test('nativeform step1 no duplicate overview, cancel every step', () => {
  const spec = FORM_TEMPLATES.feedback;
  const first = formFallbackText(spec);
  assert.match(first, /Step 1\/3: Rate Peace-xmd/);
  assert.ok(!first.includes('What should improve'),
    'overview duplicated: ' + first);
  assert.match(first, /Type cancel to stop/);
  const step2 = fillReply('feedback', ['Great']);
  assert.match(step2.text, /Type cancel to stop/);
  assert.ok(step2.buttons.some(b => b.id === '.nativeform cancel'));
  const step3 = fillReply('feedback', ['Great', 'Speed']);
  assert.match(step3.text, /Type cancel to stop/);
  const s = new TextFormSessions();
  s.arm('c', 'u', spec, 'feedback', []);
  const bad = takeTextFormAnswer('c', 'u', 'banana', s);
  assert.match(bad.text, /Type cancel to stop/);
  assert.ok(bad.buttons.some(b => b.id === '.nativeform cancel'));
});

test('desk: 24h label, GBP row, Portfolio button label', async () => {
  const prices = { bitcoin: { usd: 100000, ngn: 150000000,
      usd_24h_change: 2 }, ethereum: { usd: 3000, ngn: 4500000,
      usd_24h_change: -1 }, solana: { usd: 200, ngn: 300000,
      usd_24h_change: 5 }, binancecoin: { usd: 600, ngn: 900000,
      usd_24h_change: 0 }, ripple: { usd: 2, ngn: 3000,
      usd_24h_change: 1 } };
  const fetchMock = async url => new Response(JSON.stringify(
    String(url).includes('coingecko') ? prices
    : String(url).includes('gold-api') ? { price: 3600 }
    : { rates: { NGN: 1500, EUR: 0.9, GBP: 0.8 } }),
    { status: 200, headers: { 'content-type': 'application/json' } });
  const desk = ALL_COMMANDS.find(c => c.name === 'desk');
  const r = await desk.run({ args: [], arg: '', u: {},
    from: '1@s.whatsapp.net', peace: { fetch: fetchMock, db: {} } });
  assert.match(r.text, /\(% = 24h\)/);
  assert.match(r.text, /£1 = \*₦1,875\*/);
  assert.match(r.text, /Portfolio empty/);
  assert.ok(r.buttons.some(b => b.label === '💼 Portfolio' &&
    b.id === '.portfolio'), JSON.stringify(r.buttons));
  for (const line of r.text.split('\n'))
    assert.ok(line.length <= 44, `row wraps: ${line}`);
});
