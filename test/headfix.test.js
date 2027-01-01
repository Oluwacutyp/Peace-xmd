import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { aiComplete } from '../src/aiintent.js';
import { scrubEnvLeak } from '../src/replyquality.js';
import { netWorthOf } from '../src/connections.js';
import { snapshotText } from '../src/coherence.js';
import { ranksCardSvg } from '../src/momentcard.js';
import { ALL_COMMANDS } from '../src/registry.js';

const json = body => Promise.resolve({ ok: true, status: 200, json: async () => body });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const LEAK = /GROQ_API_KEY|GEMINI_API_KEY|OPENROUTER_API_KEY|PEACE_OWNER|gsk_SECRETVALUE123/;
const LEAKY = 'Set GROQ_API_KEY=gsk_SECRETVALUE123 plus GEMINI_API_KEY, ' +
  'OPENROUTER_API_KEY and PEACE_OWNER in your env';

test('ai env leak: scrub unit — names, values, tokens gone; code constants survive', () => {
  const env = { GROQ_API_KEY: 'gsk_SECRETVALUE123', PEACE_OWNER: '2348000000000' };
  const out = scrubEnvLeak(LEAKY + ' const MAX_RETRIES = 3;', env);
  assert.doesNotMatch(out, LEAK);
  assert.doesNotMatch(out, /2348000000000/);
  assert.match(out, /MAX_RETRIES = 3/);
  assert.doesNotMatch(scrubEnvLeak('key sk-abcdefgh12345678 here', {}), /sk-abcdefgh/);
});

test('ai env leak: ladder, direct .ai/.aiask/.aichat and error path never expose env', async () => {
  const out = await aiComplete('configure?', {
    env: { GROQ_API_KEY: 'gsk_SECRETVALUE123' },
    fetchImpl: async () => ({ ok: true, json: async () =>
      ({ choices: [{ message: { content: LEAKY } }] }) }) });
  assert.doesNotMatch(out.text, LEAK);

  const prev = process.env.GROQ_API_KEY;
  process.env.GROQ_API_KEY = 'gsk_SECRETVALUE123';
  try {
    const p = new Peace({ owner: 'o@s.whatsapp.net', fetchImpl: async url =>
      String(url).includes('groq')
        ? json({ choices: [{ message: { content: LEAKY } }] }) : json({}) });
    for (const cmd of ['.ai configure?', '.aiask configure?', '.aichat configure?'])
      assert.doesNotMatch((await say(p, cmd)).text, LEAK, cmd);
    const bad = new Peace({ owner: 'o@s.whatsapp.net',
      fetchImpl: async () => { throw new Error('GROQ_API_KEY=gsk_SECRETVALUE123 invalid'); } });
    assert.doesNotMatch((await say(bad, '.ai hi')).text, LEAK);
  } finally {
    if (prev === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = prev;
  }
});

test('leaderboard: legacy/partial/null users render finite, never undefined/NaN', async () => {
  const p = new Peace({ owner: 'o@s.whatsapp.net', fetchImpl: async () => json({}) });
  await say(p, '.wallet');
  const users = Object.values(p.db.scopes)
    .find(s => s.users && Object.keys(s.users).length).users;
  users['legacy@s.whatsapp.net'] = { wallet: 500000 }; // no name/level/bank/bags
  users['nan@s.whatsapp.net'] = { name: 'Nan', level: undefined, wallet: 'oops',
    bank: NaN, items: { pistol: undefined }, cars: { camry: 'x' },
    jianghu: { stones: 'lots' } };
  users['null@s.whatsapp.net'] = null;
  for (const cmd of ['.leaderboard', '.forbes', '.leaderboard snapshot', '.topgames']) {
    const r = await say(p, cmd);
    assert.doesNotMatch(JSON.stringify(r), /undefined|NaN|Infinity/, cmd);
  }
  const lb = await say(p, '.leaderboard');
  assert.match(lb.text, /Player — ₦500,000/);
  assert.match(lb.text, /\(Lv 1\)/);
  assert.equal(netWorthOf(p.db, 'x', null).total, 0);
  assert.equal(netWorthOf(p.db, 'x', { wallet: 'oops', bank: Infinity }).total, 0);
  const snap = snapshotText({ rankSeasons: { '2027-01': { rows:
    [{ rank: undefined, name: undefined, worth: NaN }] } } },
    '2027-01', n => '₦' + n);
  assert.doesNotMatch(snap, /undefined|NaN/);
  assert.doesNotMatch(ranksCardSvg({ title: 'LB', rows:
    [{ name: undefined, worth: NaN, level: undefined }, null] }),
    /undefined|NaN|Infinity/);
});

test('weather: bare usage is rich with working doors, errors are friendly', async () => {
  const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
  const bare = await say(new Peace({ owner: 'o@s.whatsapp.net',
    fetchImpl: async () => json({}) }), '.weather');
  assert.match(bare.text, /Usage: \.weather <city>/);
  assert.match(bare.text, /temperature, sky, humidity and wind/);
  assert.ok(ids(bare).includes('.weather Lagos'));
  assert.ok(!ids(bare).includes('.weather'), 'bare retry door');

  const cases = [
    ['unknown', async () => json({ current_condition: [] })],
    ['errshape', async () => json({ error: [{ msg: 'Unable to find' }] })],
    ['http', async () => ({ ok: false, status: 404, json: async () => ({}) })],
    ['throws', async () => { throw new Error('fetch failed'); }],
  ];
  for (const [label, fetchImpl] of cases) {
    const r = await say(new Peace({ owner: 'o@s.whatsapp.net', fetchImpl }),
      `.weather Nowhere${label}`);
    assert.match(r.text, /Could not get weather/, label);
    assert.doesNotMatch(r.text, /Cannot read|source returned|fetch failed|undefined/, label);
    assert.ok(ids(r).includes('.weather Lagos'), label);
    assert.ok(!ids(r).includes('.weather'), label);
  }
  // Partial payload: present fields shown, missing ones omitted.
  const partial = await say(new Peace({ owner: 'o@s.whatsapp.net',
    fetchImpl: async () => json({ current_condition: [{ temp_C: '30' }] }) }),
    '.weather Partialville');
  assert.match(partial.text, /30°C/);
  assert.doesNotMatch(partial.text, /undefined/);
  // Full payload keeps the classic line.
  const full = await say(new Peace({ owner: 'o@s.whatsapp.net',
    fetchImpl: async () => json({ current_condition: [{ temp_C: '30',
      humidity: '70', windspeedKmph: '12', weatherDesc: [{ value: 'Sunny' }] }] }) }),
    '.weather Fullville');
  assert.match(full.text, /30°C, Sunny, humidity 70%, wind 12 km\/h/);
});

test('proverb alias resolves, quote falls back to bank when API down', async () => {
  const quote = ALL_COMMANDS.find(c => c.name === 'quote');
  assert.ok(quote.aliases.includes('proverb'));
  assert.ok(quote.aliases.includes('proverbs'));
  const p = new Peace({ owner: 'o@s.whatsapp.net',
    fetchImpl: async () => { throw new Error('quotable down'); } });
  const prov = await say(p, '.proverb');
  assert.match(prov.text, /📜/);
  assert.doesNotMatch(prov.text, /Unknown command/);
  const q = await say(p, '.quote'); // API down: bank, not a raw error
  assert.match(q.text, /📜|💬/);
  assert.doesNotMatch(q.text, /quotable down|Cannot read/);
  const ok = new Peace({ owner: 'o@s.whatsapp.net',
    fetchImpl: async () => json({ content: 'Stay hungry', author: 'Jobs' }) });
  assert.match((await say(ok, '.quote')).text, /Stay hungry/);
});
