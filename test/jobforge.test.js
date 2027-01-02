import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_COMMANDS } from '../src/registry.js';
import { callJobForge, isJobForgeIntent, jobforgeProfile,
  jobforgeUrl } from '../src/jobforge.js';

const ctx = (over = {}) => ({ from: '2348000000000@s.whatsapp.net',
  isOwner: false, arg: '', args: [], ...over });
const okFetch = payload => async (url, opts) => {
  okFetch.url = url; okFetch.opts = opts;
  return { ok: true, status: 200, json: async () => payload };
};

test('jobforge registered once, census 3699/10130, no collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  assert.equal(names.filter(n => n === 'jobforge').length, 1);
  assert.equal(ALL_COMMANDS.length, 3699);
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(all.length, 10130);
  assert.equal(new Set(all).size, all.length);
  const jf = ALL_COMMANDS.find(c => c.name === 'jobforge');
  assert.deepEqual(jf.aliases, ['jobsearch', 'findjobs']);
});

test('bridge intents delegate, cultivation stations do not', () => {
  for (const a of ['search accountant', 'list', 'draft 3', 'onboard',
    'answer Ada', 'skip', 'digest', 'help'])
    assert.equal(isJobForgeIntent(a), true, a);
  for (const a of ['', 'miner', 'smith', 'accept 1'])
    assert.equal(isJobForgeIntent(a), false, a);
});

test('profile: owner, mapped partner, hashed stranger', () => {
  assert.equal(jobforgeProfile(ctx({ isOwner: true }), {}), 'owner');
  assert.equal(jobforgeProfile(ctx(),
    { JOBFORGE_PROFILE_MAP: '2348000000000:partner' }), 'partner');
  const p = jobforgeProfile(ctx(), {});
  assert.match(p, /^wa-[0-9a-f]{10}$/);
  assert.ok(!p.includes('2348'));
  assert.equal(jobforgeUrl({}), ''); // unset = embedded rung, no localhost wall
  assert.equal(jobforgeUrl({ JOBFORGE_URL: 'http://x:9/' }), 'http://x:9');
});

test('bridge reply renders meaning labels, payload ids', async () => {
  const fetchImpl = okFetch({ text: '[94] Accountant @ Bakery',
    buttons: [{ label: 'Draft application', payload: '.jobs draft 3' },
      { label: 'Save it', payload: '.jobs save 3' },
      { label: '.jobs draft 3', payload: 'rm -rf' }],
    profile: 'owner', intent: 'list' });
  const r = await callJobForge(ctx({ isOwner: true }),
    '.jobs search accountant',
    { fetchImpl, env: { JOBFORGE_URL: 'http://127.0.0.1:8765' } });
  assert.match(r.text, /Accountant/);
  assert.deepEqual(r.buttons, [
    { label: 'Draft application', id: '.jobs draft 3' },
    { label: 'Save it', id: '.jobs save 3' }]);
  assert.equal(okFetch.url, 'http://127.0.0.1:8765/bridge');
  assert.deepEqual(JSON.parse(okFetch.opts.body),
    { text: '.jobs search accountant', profile: 'owner',
      platform: 'whatsapp' });
});

test('host down + embed off = honest unavailable, never fake jobs', async () => {
  const fetchImpl = async () => {
    const e = new Error('connect ECONNREFUSED');
    e.cause = { code: 'ECONNREFUSED' }; throw e;
  };
  const r = await callJobForge(ctx({ isOwner: true }), '.jobs list',
    { fetchImpl, env: { JOBFORGE_URL: 'http://127.0.0.1:8765', JOBFORGE_EMBED: 'off' } });
  assert.match(r.text, /host not running/);
  assert.match(r.text, /nothing was faked/);
  assert.match(r.text, /python -m jobforge\.jobsearch serve/);
  assert.ok(r.buttons.every(b => b.label && !b.label.startsWith('.jobs')));
  assert.ok(r.buttons.some(b => b.id === '.jobs'));
});

test('401 names the token wall', async () => {
  const fetchImpl = async () => ({ ok: false, status: 401,
    json: async () => ({ error: 'unauthorized' }) });
  const r = await callJobForge(ctx({ isOwner: true }), '.jobs list',
    { fetchImpl, env: { JOBFORGE_URL: 'http://x:9', JOBFORGE_EMBED: 'off' } });
  assert.match(r.text, /JOBFORGE_API_TOKEN/);
});
