import test from 'node:test'; import assert from 'node:assert/strict';
import { NATIVEFORM_COMMANDS, fillReply, formFallbackText,
  parseFormSpec, takeTextFormAnswer, textFormSessions,
  sendNativeForm } from '../src/nativeform.js';
import { fmtUsd, fmtQty, exampleQty } from '../src/tradingdesk.js';
import { decorateReply, normalizeBox } from '../src/nextactions.js';
import { assetLayersText, assetDoors } from '../src/auditrest.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { Peace } from '../src/engine.js';
const cmd = n => ALL_COMMANDS.find(c => c.name === n);
const run = (arg, chat = '1@g.us', from = '2@s.whatsapp.net') =>
  NATIVEFORM_COMMANDS[0].run({ arg, chat, from });

test('step2 option buttons survive decorator, no nav trio', () => {
  const step2 = run('fill feedback|Great');
  const d = decorateReply({ ...step2 },
    { cmd: 'nativeform', category: 'makers' });
  assert.deepEqual(d.buttons.map(b => b.label),
    ['Speed', 'Games', 'Music', 'Cards', '✖️ Cancel form']);
  assert.ok(d.buttons.every(b =>
    b.id.startsWith('.nativeform fill feedback|Great|') ||
    b.id === '.nativeform cancel'));
  assert.ok(!d.buttons.some(b => /Makers|House|Menu/.test(b.label)));
});

test('text-first: no card claim, no duplicate title, card opt-in', () => {
  const r = run('feedback');
  assert.equal(r.action, undefined);
  assert.ok(!/Open form/.test(r.text), r.text);
  assert.equal(r.text.match(/Galaxy feedback/g).length, 1);
  const card = run('card feedback');
  assert.equal(card.action?.type, 'nativeForm');
  assert.ok(!/Open form/.test(card.text));
});

test('card header does not repeat the form title', async () => {
  let gen;
  await sendNativeForm({ chat: '1@g.us',
    spec: parseFormSpec('feedback'), creator: 'x',
    generate: (chat, content) => { gen = content;
      return { message: {}, key: { id: 'm1' } }; },
    relay: async () => {}, userJid: 'b@s.whatsapp.net',
    sessions: { add() {} } });
  const im = gen.interactiveMessage;
  assert.ok(!JSON.stringify(im.header).includes('Galaxy feedback'));
  assert.ok(!im.body.text.includes('Galaxy feedback'));
  assert.ok(!/tap Open form/i.test(im.body.text));
});

test('plain typed answers walk the form to receipt', () => {
  run('feedback', '9@g.us', '3@s.whatsapp.net');
  let r = takeTextFormAnswer('9@g.us', '3@s.whatsapp.net', 'great');
  assert.match(r.text, /step 2\/3/);
  r = takeTextFormAnswer('9@g.us', '3@s.whatsapp.net', '2');
  assert.match(r.text, /step 3\/3/);
  r = takeTextFormAnswer('9@g.us', '3@s.whatsapp.net', 'faster cards');
  assert.match(r.text, /received ✅[\s\S]*Great[\s\S]*Games[\s\S]*faster cards/);
  assert.equal(textFormSessions.get('9@g.us', '3@s.whatsapp.net'), null);
  // No open form: plain chat stays plain.
  assert.equal(takeTextFormAnswer('9@g.us', '3@s.whatsapp.net', 'hello'), null);
});

test('invalid option re-prompts, cancel stops, custom typed chain', () => {
  run('feedback', '8@g.us', '4@s.whatsapp.net');
  const bad = takeTextFormAnswer('8@g.us', '4@s.whatsapp.net', 'purple');
  assert.match(bad.text, /not one of/);
  assert.deepEqual(bad.buttons.map(b => b.text),
    ['Great', 'Okay', 'Bad', '✖️ Cancel form']);
  assert.match(takeTextFormAnswer('8@g.us', '4@s.whatsapp.net',
    'cancel').text, /cancelled/);
  run('custom Tryout | Role:Striker/Healer | Your name',
    '8@g.us', '4@s.whatsapp.net');
  assert.match(takeTextFormAnswer('8@g.us', '4@s.whatsapp.net',
    'Healer').text, /step 2\/2/);
  assert.match(takeTextFormAnswer('8@g.us', '4@s.whatsapp.net',
    'Peace').text, /Tryout\* received[\s\S]*Healer[\s\S]*Peace/);
});

test('desk decimals sensible: SOL cents, XRP 4dp max, qty clean', () => {
  assert.equal(fmtUsd(87.1234), '$87.12');
  assert.equal(fmtUsd(200), '$200.00');
  assert.equal(fmtUsd(0.523456), '$0.5235');
  assert.equal(fmtUsd(2.5), '$2.50');
  assert.equal(fmtQty(0.30000000000000004), '0.3');
});

test('box rows close right, footer matches width', () => {
  const box = normalizeBox(['╭─ 📈 *TRADING DESK* · live',
    '│ 🪙 *BTC* $100,000.00 · ₦150,000,000 🟢 +2.00% 24h',
    '│ 💼 Portfolio empty', '╰──────────────────╯'].join('\n'));
  const lines = box.split('\n');
  assert.ok(lines[1].endsWith('│') && lines[2].endsWith('│'), box);
  assert.ok(lines[0].endsWith('╮') && lines[3].endsWith('╯'));
  assert.equal(lines[3].length, Math.min(48, lines[1].length));
});

test('crypto example amount scales with price', async () => {
  assert.equal(exampleQty(100000), '0.001');
  assert.equal(exampleQty(2), '50');
  assert.equal(exampleQty(200), '0.5');
  const fetchMock = async () => new Response(JSON.stringify(
    { ripple: { usd: 2, ngn: 3000, usd_24h_change: 1 } }),
    { status: 200, headers: { 'content-type': 'application/json' } });
  const r = await cmd('crypto').run({ args: ['xrp'], arg: 'xrp',
    u: {}, peace: { fetch: fetchMock, db: {} } });
  assert.match(r.text, /\.portfolio add xrp 50 \(≈\$100\)/);
});

test('realm assets header matches body, doors match gaps', () => {
  const t = assetLayersText({ name: 'Peace' }, '123@g.us');
  assert.match(t, /base → asset → equipment → title → patron → realm/);
  for (const l of ['Base:', 'Asset:', 'Equipment:', 'Title:',
    'Patron:', 'Realm: this group realm'])
    assert.ok(t.includes(l), l + ' in ' + t);
  assert.ok(!t.includes('123@g.us'));
  assert.deepEqual(assetDoors({ name: 'Peace' }).map(b => b.id),
    ['.cars', '.land', '.armoury', '.titles']);
  const full = assetDoors({ name: 'P', title: 'King', patron: 'Shango',
    weapon: 'Blade',
    carInstances: [{ catalogId: 'car1', condition: 90 }] });
  assert.deepEqual(full.map(b => b.id), ['.menu']);
});

test('antispam flood never deletes the command bubble', async () => {
  const p = new Peace({ owner: '2348000000000@s.whatsapp.net' });
  const G = '121@g.us', U = '2348111111111@s.whatsapp.net';
  p.db.groups[G] = { antispam: true, warnLimit: 2 };
  const outs = [];
  for (let i = 0; i < 12; i++)
    outs.push(await p.handle({ from: U, name: 'Ada', chat: G,
      text: '.ping', isGroup: true }));
  const flood = outs.filter(o => o && /flood|removed/.test(o.text));
  assert.ok(flood.length >= 1);
  assert.ok(!JSON.stringify(outs).includes('deleteCurrent'),
    'command bubble must survive antispam');
});

test('engine routes typed form answers end to end', async () => {
  const p = new Peace({ owner: '2348000000000@s.whatsapp.net' });
  const G = '122@g.us', U = '2348333333333@s.whatsapp.net';
  const h = text => p.handle({ from: U, name: 'Ada', chat: G,
    text, isGroup: true });
  assert.match((await h('.nativeform feedback')).text, /Step 1\/3/);
  const step2 = await h('Great');
  assert.match(step2.text, /step 2\/3/);
  assert.deepEqual(step2.buttons.map(b => b.label || b.text),
    ['Speed', 'Games', 'Music', 'Cards', '✖️ Cancel form']);
  assert.match((await h('music')).text, /step 3\/3/);
  assert.match((await h('more songs')).text,
    /received ✅[\s\S]*Music[\s\S]*more songs/);
});

// retap regression suite (live retap defects 2027-01-02)
