import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { buildBodyContext, parseToolRequest, SAFE_TOOLS } from '../src/embodied.js';
import { ALL_COMMANDS } from '../src/registry.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: GROUP, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });

test('body context: live census/categories/state, bounded, no dump', async () => {
  const p = new Peace({ owner: OWNER, rng: () => 0.5 });
  await say(p, A, '.register');
  const ctx = { peace: p, from: A, chat: GROUP, isGroup: true,
    isAdmin: false, isOwner: false, name: 'Tester' };
  const body = buildBodyContext(ctx, 'show my money wallet');
  assert.match(body, new RegExp(String(ALL_COMMANDS.length)));
  assert.match(body, /economy \(\d+\)/);
  assert.match(body, /\.wallet/);
  assert.match(body, /Galaxy|Orisha|military/i);
  assert.ok(body.length < 3500, `bounded context, got ${body.length}`);
  assert.doesNotMatch(body, /GROQ_API_KEY|@s\.whatsapp\.net/);
});

test('assistant hello: greeting, never finder cfilter hijack', async () => {
  const p = new Peace({ owner: OWNER, rng: () => 0.5 });
  const r = await say(p, A, '.assistant hello');
  assert.match(r.text, /Peace|hello|hey/i);
  assert.doesNotMatch(r.text, /cfilter|Finder-first/);
});

test('tool protocol: only safe tools parse', () => {
  assert.equal(parseToolRequest('[[tool:.wallet]]'), '.wallet');
  assert.equal(parseToolRequest('[[tool:.kick]]'), null);
  assert.equal(parseToolRequest('[[tool:.give 999]]'), null);
  assert.ok(SAFE_TOOLS.includes('wallet'));
});

test('ai: embodied system prompt reaches provider, tool runs safe command', async () => {
  process.env.GROQ_API_KEY = 'test-key';
  const p = new Peace({ owner: OWNER, rng: () => 0.5 });
  const systems = [];
  let calls = 0;
  p.fetch = async (url, opts) => {
    calls++;
    const body = JSON.parse(opts.body);
    systems.push(body.messages[0].content);
    const content = calls === 1 ? '[[tool:.wallet]]'
      : 'Your wallet is shown above — that is your live Peace balance.';
    return new Response(JSON.stringify(
      { choices: [{ message: { content } }] }),
      { status: 200, headers: { 'content-type': 'application/json' } });
  };
  await say(p, A, '.register');
  const r = await say(p, A, '.ai show my money and explain it');
  assert.match(systems[0], /Peace-xmd/);
  assert.match(systems[0], new RegExp(String(ALL_COMMANDS.length)));
  assert.match(r.text, /wallet|₦/i);
  delete process.env.GROQ_API_KEY;
});

test('support bug: ticket context + patch draft, owner gate, never executes', async () => {
  process.env.GROQ_API_KEY = 'test-key';
  const p = new Peace({ owner: OWNER, rng: () => 0.5 });
  p.fetch = async () => new Response(JSON.stringify({ choices: [{ message:
    { content: 'DIAGNOSIS: wallet card render path. FILE: src/economy.js walletCard. PATCH: guard undefined balance. TEST: node --test test/walletcard2.test.js' } }] }),
    { status: 200, headers: { 'content-type': 'application/json' } });
  await say(p, A, '.wallet');
  const r = await say(p, A, '.support wallet card is broken and shows undefined');
  assert.match(r.text, /Ticket #\d+/);
  assert.match(r.text, /patch draft|diagnosis/i);
  const t = p.db.supportQueue.at(-1);
  assert.ok(t.context?.lastCmd !== undefined || t.lastCmd !== undefined);
  assert.match(t.patchDraft || '', /DIAGNOSIS|PATCH/);
  assert.equal(t.patchStatus, 'awaiting-owner');
  const view = await say(p, OWNER, `.ticket patch ${t.id}`);
  assert.match(view.text, /PATCH|walletCard/);
  const memberApprove = await say(p, A, `.ticket approve ${t.id}`);
  assert.match(memberApprove.text, /owner/i);
  assert.equal(t.patchStatus, 'awaiting-owner');
  const approve = await say(p, OWNER, `.ticket approve ${t.id}`);
  assert.match(approve.text, /approved.*manual|manual.*apply/i);
  assert.equal(t.patchStatus, 'approved-manual');
  delete process.env.GROQ_API_KEY;
});

test('assistant why/how: embodied brain explains mechanics, never finder-executes', async () => {
  process.env.GROQ_API_KEY = 'test-key';
  const p = new Peace({ owner: OWNER, rng: () => 0.5 });
  const systems = [];
  p.fetch = async (url, opts) => {
    systems.push(JSON.parse(opts.body).messages[0].content);
    return new Response(JSON.stringify({ choices: [{ message:
      { content: 'Your qi is Stage 1 while body is Stage 3 because dual feeds both but breakthroughs are separate; minor stages need no quest, only major realms do.' } }] }),
      { status: 200, headers: { 'content-type': 'application/json' } });
  };
  await say(p, A, '.register');
  const u = Object.values(p.db.scopes).flatMap(sc => Object.values(sc.users || {}))[0];
  u.jianghu = { ...(u.jianghu || {}), realm: 0, stage: 1, qi: 10,
    constitution: { ...(u.jianghu?.constitution || {}),
      cultType: 'dual', bodyRealm: 0, bodyStage: 3, bodyExp: 5 } };
  const r = await say(p, A,
    '.assistant why is my qi cultivation still level 1 when my body tempering is stage 3 and how does dual cultivation advance?', { isAdmin: true });
  assert.equal(systems.length, 1, 'brain called exactly once');
  assert.match(systems[0], /dual/i);
  assert.match(systems[0], /body.*stage 3|stage 3.*body/i);
  assert.match(systems[0], /qi.*stage 1|stage 1.*qi/i);
  assert.match(r.text, /minor stages need no quest/i);
  assert.doesNotMatch(r.text, /Ran \.|Finder-first/);
  delete process.env.GROQ_API_KEY;
});
