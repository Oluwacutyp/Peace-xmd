import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { CAREERS, TIERS, careerPassLive } from '../src/careers.js';

const mk = (rng = () => 0.5) => new Peace({ owner: 'owner@s.whatsapp.net', rng });
const say = (p, text, extra = {}) =>
  p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, isGroup: true, ...extra });
// Group chat = its own realm scope; db.users outside scope reads Arena.
const me = p => p.withChatScope('g@g.us', true, () => p.db.users['a@s.whatsapp.net']);

test('ladder: 6 tiers, 48 careers, Nigerian+global, pay/license rise', () => {
  assert.equal(TIERS.length, 6);
  assert.equal(CAREERS.length, 48);
  for (let t = 1; t <= 6; t++) assert.equal(CAREERS.filter(c => c.tier === t).length, 8, `tier ${t}`);
  for (let t = 2; t <= 6; t++) {
    assert.ok(TIERS[t - 1].pay[0] > TIERS[t - 2].pay[1], 'pay bands ascend, no overlap');
    assert.ok(TIERS[t - 1].license > TIERS[t - 2].license, 'license sink ascends');
  }
  assert.equal(TIERS[0].license, 0);
  // scaled to Peace economy (starter 500k, daily 110k), not toy numbers
  assert.ok(TIERS[0].pay[0] >= 10000 && TIERS[5].pay[1] >= 2000000);
});

test('apply free tier, clockin shift accrues paycheck, payslip collects', async () => {
  const p = mk();
  let r = await say(p, '.careers');
  assert.match(r.text, /Tier 1/); assert.ok(r.buttons.length >= 3);
  r = await say(p, '.apply okada');
  assert.match(r.text, /HIRED|Okada/i);
  const before = me(p).wallet;
  r = await say(p, '.clockin');
  assert.match(r.text, /PAYCHECK|shift/i);
  assert.ok(me(p).career.pendingPay > 0, 'pay accrues, not instant wallet');
  assert.equal(me(p).wallet, before, 'wallet untouched until paycheck');
  r = await say(p, '.clockin');
  assert.match(r.text, /⏳|rest|again/i, 'shift cooldown');
  r = await say(p, '.paycheck');
  assert.match(r.text, /PAYSLIP|gross/i);
  assert.ok(me(p).wallet > before, 'net pay lands');
  assert.equal(me(p).career.pendingPay, 0);
});

test('license is a real sink; refusal always offers free path', async () => {
  const p = mk();
  me(p); await say(p, '.wallet');
  me(p).wallet = 1000; me(p).level = 20;
  const r = await say(p, '.apply mechanic');
  assert.match(r.text, /license/i);
  assert.match(r.text, /\.careers 1|free/i, 'free path offered');
  assert.ok(r.buttons.some(b => /careers 1|apply/.test(b.id || b)));
  me(p).wallet = 500000;
  const r2 = await say(p, '.apply mechanic');
  assert.match(r2.text, /HIRED|Mechanic/i);
  assert.ok(me(p).wallet < 500000, 'license paid from wallet');
  assert.ok(me(p).career.licenses.mechanic, 'license owned, re-apply free');
  await say(p, '.apply okada');
  const w = me(p).wallet;
  await say(p, '.apply mechanic');
  assert.equal(me(p).wallet, w, 'owned license never re-charged');
});

test('tier5/6 pass dormant: merit path, never paywall dead-end', async () => {
  const p = mk();
  assert.equal(careerPassLive(p), false, 'VIP/pass dormant by default');
  await say(p, '.wallet');
  me(p).wallet = 50000000; me(p).level = 30;
  const r = await say(p, '.apply conglomerate');
  assert.match(r.text, /dormant|merit/i);
  assert.match(r.text, /exam|shifts/i, 'free merit route named');
  assert.ok(r.buttons.length >= 2);
  // merit: shifts + exam unlocks without any pass purchase
  me(p).career ??= {};
  Object.assign(me(p).career, { merit: 999, examPassed: { 5: true } });
  const r2 = await say(p, '.apply conglomerate');
  assert.match(r2.text, /HIRED|Conglomerate/i);
});

test('career level cap 10 free, promotion exam breaks cap free', async () => {
  const p = mk(() => 0.99);
  await say(p, '.apply okada');
  const c = me(p).career;
  c.level = 10; c.xp = 1001599;
  let r = await say(p, '.clockin');
  assert.match(r.text, /cap|exam/i, 'cap named with free unlock');
  assert.equal(me(p).career.level, 10, 'xp banked, not lost, level held');
  r = await say(p, '.careerexam');
  assert.match(r.text, /EXAM|promot/i);
  assert.ok(me(p).career.level > 10 || me(p).career.capUnlocked, 'exam breaks cap');
});

test('streaks, performance variance, spend sinks connected', async () => {
  const p = mk(() => 0.99);
  await say(p, '.apply okada');
  await say(p, '.clockin');
  const c = me(p).career;
  assert.ok(c.streak >= 1 && c.shifts === 1);
  assert.ok(c.lastGrade, 'performance grade recorded');
  const r = await say(p, '.career');
  assert.match(r.text, /streak/i);
  assert.ok(r.buttons.some(b => /deposit|shop|slots|club/.test(b.id || b)), 'spend/deposit next actions');
  const club = await say(p, '.club');
  assert.match(club.text, /club|bottle/i);
});

test('realm-scoped: career in one group does not leak to another', async () => {
  const p = mk();
  await say(p, '.apply okada');
  const r = await p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'other@g.us', text: '.career', isGroup: true });
  assert.match(r.text, /no career|apply/i);
});

test('registry: career commands present, no collisions', () => {
  const names = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(names).size, names.length, 'no alias collisions');
  for (const n of ['careers', 'apply', 'clockin', 'paycheck', 'career', 'careerexam', 'resign', 'club'])
    assert.ok(names.includes(n), n);
});

test('native buttons: interactive proto shape + tap parsing', async () => {
  const { interactiveContent, buttonTapId, normButtons } = await import('../src/buttons.js');
  const content = interactiveContent('hi', [{ label: '▶ Clock in', id: '.clockin' }, '.paycheck']);
  const btns = content.interactiveMessage.nativeFlowMessage.buttons;
  assert.equal(btns.length, 2);
  assert.equal(JSON.parse(btns[0].buttonParamsJson).id, '.clockin');
  assert.equal(buttonTapId({ interactiveResponseMessage: { nativeFlowResponseMessage:
    { paramsJson: JSON.stringify({ id: '.clockin' }) } } }), '.clockin');
  assert.equal(buttonTapId({ buttonsResponseMessage: { selectedButtonId: '.paycheck' } }), '.paycheck');
  assert.equal(normButtons(Array.from({length:12},(_,i)=>'.c'+i)).length, 10, 'Baileys 7.3.1 quick-reply cap 10');
});
