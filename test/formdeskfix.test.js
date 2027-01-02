import test from 'node:test'; import assert from 'node:assert';
import { ALL_COMMANDS } from '../src/registry.js';
import { TextFormSessions, FORM_TEMPLATES, takeTextFormAnswer,
  fillReply } from '../src/nativeform.js';
import { SelfCommandGuard, admitSelfMessage } from '../src/selfchat.js';
import { callJobForge, jobforgeReply } from '../src/jobforge.js';
const cmd = n => ALL_COMMANDS.find(c => c.name === n);
const prices = { bitcoin:{usd:100000,ngn:150000000,usd_24h_change:2},
  ethereum:{usd:3000,ngn:4500000,usd_24h_change:-1}, solana:{usd:200,ngn:300000,usd_24h_change:5},
  binancecoin:{usd:600,ngn:900000,usd_24h_change:0}, ripple:{usd:2,ngn:3000,usd_24h_change:1} };
const fetchMock = async url => { const body =
  url.includes('coingecko') ? prices
  : url.includes('gold-api') ? { price: 3600, updatedAtReadable:'now' }
  : { rates:{ NGN:1500, EUR:0.9, GBP:0.8, CNY:7, AED:3.67, ZAR:18 } };
  return new Response(JSON.stringify(body),{status:200,headers:{'content-type':'application/json'}}); };
const dctx = (args=[],u={}) => ({ args, arg:args.join(' '), u, from:'1@s.whatsapp.net',
  peace:{ fetch:fetchMock, db:{users:{},groups:{}} } });

test('self-chat plain form answer admitted only with open form', () => {
  const user = { id:'2348000000001:3@s.whatsapp.net' };
  const key = { fromMe:true, remoteJid:'2348000000001@s.whatsapp.net', id:'m1' };
  const g = new SelfCommandGuard();
  assert.equal(admitSelfMessage({ key, body:'my note', settings:{}, user, guard:g }).ok, false);
  assert.equal(admitSelfMessage({ key:{...key,id:'m2'}, body:'2', settings:{}, user, guard:g, formOpen:true }).ok, true);
  assert.equal(admitSelfMessage({ key:{...key,id:'m3'}, body:'free text note', settings:{}, user, guard:g, formOpen:true }).ok, true);
  // bot echo still guarded even mid-form
  g.noteSentText('📋 step 3 type your answer');
  assert.equal(admitSelfMessage({ key:{...key,id:'m4'}, body:'📋 step 3 type your answer', settings:{}, user, guard:g, formOpen:true }).ok, false);
});

test('typed number + free text advance form to completion', () => {
  const s = new TextFormSessions();
  s.arm('self','owner', FORM_TEMPLATES.feedback, 'feedback', []);
  assert.match(takeTextFormAnswer('self','owner','1',s).text, /step 2\/3/);
  assert.match(takeTextFormAnswer('self','owner','3',s).text, /step 3\/3/);
  const done = takeTextFormAnswer('self','owner','love it',s);
  assert.match(done.text, /received/); assert.match(done.text, /love it/);
});

test('optional free-text step has Skip note button that completes', () => {
  const r = fillReply('feedback', ['Great','Speed']);
  const skip = r.buttons.find(b => /skip/i.test(b.text || b.label || ''));
  assert.ok(skip, JSON.stringify(r.buttons));
  assert.match(skip.id, /\|—$/);
});

test('desk rows short, no long box rules, exact buttons', async () => {
  for (const n of ['desk','portfolio','forex','goldprice']) {
    const u = n === 'portfolio' ? { folio:{ bitcoin:{qty:0.01,avg:90000} } } : {};
    const r = await cmd(n).run(dctx(n==='goldprice'?['10']:[], u));
    assert.ok(!/─{10,}/.test(r.text), n + ' long rule: ' + r.text);
    for (const line of r.text.split('\n'))
      assert.ok(line.length <= 44, `${n} row wraps (${line.length}): ${line}`);
    assert.equal(r.exactButtons, true, n);
    assert.ok(r.buttons.length <= 3, n);
  }
});

test('jobforge non-owner error hides internals; owner keeps diagnostics', async () => {
  const down = async () => { const e = new Error('connect ECONNREFUSED');
    e.cause = { code:'ECONNREFUSED' }; throw e; };
  const stranger = await callJobForge({ from:'9@s.whatsapp.net', isOwner:false },
    '.jobs list', { fetchImpl: down, env:{ JOBFORGE_EMBED:'off' } });
  assert.ok(!/127\.0\.0\.1|8765|JOBFORGE_|python -m|ECONNREFUSED/.test(stranger.text), stranger.text);
  assert.match(stranger.text, /not running|unavailable/i);
  const owner = await callJobForge({ from:'1@s.whatsapp.net', isOwner:true },
    '.jobs list', { fetchImpl: down, env:{ JOBFORGE_EMBED:'off' } });
  assert.match(owner.text, /python -m jobforge\.jobsearch serve/);
});

test('.jobs help / .jobforge help shows local help, no bridge call', async () => {
  let called = false;
  const r = await jobforgeReply({ from:'9@s.whatsapp.net', isOwner:false,
    peace:{ fetch: async () => { called = true; throw new Error('down'); } } }, 'help');
  assert.equal(called, false);
  assert.match(r.text, /JOBFORGE/); assert.match(r.text, /\.jobforge search/);
  assert.ok(r.buttons.length);
});
