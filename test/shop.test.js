// Shop/HQ discoverability: quick trade, hire all, train all, market event
// honesty, armoury/sf ladders, joint clash, rob vault, copyable commands.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace, marketEvent, priceOf, findItem } from '../src/engine.js';

const OWNER = 'owner@s.whatsapp.net';
const findUser = p => { const walk = o => { if (!o || typeof o !== 'object') return null;
  if (o['a@s.whatsapp.net']?.wallet !== undefined) return o['a@s.whatsapp.net'];
  for (const v of Object.values(o)) { const r = walk(v); if (r) return r; } return null; };
  return walk(p.db); };
const make = () => new Peace({ owner: OWNER, rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });

test('shop: wallet + market event line, purpose/owned/affordable, copyable buy', async () => {
  const p = make();
  const r = await say(p, '.shop weapons');
  assert.match(r.text, /Wallet ₦100,000/);
  const ev = marketEvent();
  if (ev) assert.match(r.text, new RegExp(ev.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(r.text, /```\.buy pistol```/);
  assert.match(r.text, /owned 0/i);
  assert.match(r.text, /✅|❌/); // affordable marking
  // Event shown = price applied, charged in the group realm
  // (realm law: p.user() outside handle is the Arena record).
  const before = findUser(p).wallet;
  await say(p, '.buy pistol');
  assert.equal(before - findUser(p).wallet, priceOf(findItem('pistol')));
});

test('quick trade + buy all/max + sellall', async () => {
  const p = make();
  const q = await say(p, '.quicktrade');
  assert.match(q.text, /Quick Trade/i);
  assert.ok((q.choices || []).length >= 3 || (q.buttons || []).length >= 3);
  await say(p, '.register'); const u = findUser(p); u.wallet = 100000;
  const b = await say(p, '.buy pistol max');
  assert.match(b.text, /2×|2x/);
  const s = await say(p, '.sellall');
  assert.match(s.text, /Sold/i);
  assert.equal(findUser(p).items.pistol || 0, 0);
});

test('hire bare card, .hire all cap-fills, trainall surfaces', async () => {
  const p = make();
  const card = await say(p, '.hire');
  assert.match(card.text, /Bodyguard/);
  assert.match(card.text, /```\.hire all```/);
  assert.ok((card.buttons || []).some(b => JSON.stringify(b).includes('hire all') ||
    JSON.stringify(b).includes('trainall')));
  const r = await say(p, '.hire all');
  assert.match(r.text, /Hired|Trained/i);
  const hq = await say(p, '.hq');
  assert.match(hq.text, /```\.trainall```/);
  assert.match(hq.text, /```\.hire all```/);
});

test('hq density: cash, forces caps, armoury/sf multipliers, record', async () => {
  const p = make();
  await say(p, '.hire bodyguard 2');
  const hq = await say(p, '.hq');
  assert.match(hq.text, /Wallet ₦/);
  assert.match(hq.text, /Bank ₦/);
  assert.match(hq.text, /Bodyguard.*2\/50/);
  assert.match(hq.text, /Armoury Lv \d+.*×/i);
  assert.match(hq.text, /Special Force Lv \d+.*×/i);
  assert.match(hq.text, /ATK \d+ · DEF \d+ · Total \d+/);
  assert.match(hq.text, /Record \d+W\/\d+L/);
});

test('armoury + sf upgrade ladders raise power multiplier', async () => {
  const p = make();
  await say(p, '.daily');
  const u = findUser(p); u.wallet = 5000000;
  await say(p, '.buy pistol');
  const before = p.power(u).total;
  assert.match((await say(p, '.armoury')).text, /Armoury/i);
  assert.match((await say(p, '.armoury upgrade')).text, /Lv 1|level 1/i);
  assert.ok(p.power(u).total > before, 'armoury multiplier must raise power');
  assert.match((await say(p, '.sf')).text, /Special Force/i);
  assert.match((await say(p, '.sf upgrade')).text, /Lv 1|level 1/i);
});

test('joint clash with ally, rob vault mode', async () => {
  const p = make();
  await say(p, '.ping', { from: 'ally@s.whatsapp.net', name: 'Ally' });
  await say(p, '.ping', { from: 'foe@s.whatsapp.net', name: 'Foe' });
  const j = await say(p, '.joint @ally @foe',
    { mentions: ['ally@s.whatsapp.net', 'foe@s.whatsapp.net'] });
  assert.match(j.text, /Joint|ally/i);
  const foe = (() => { const walk=o=>{ if(!o||typeof o!=='object')return null; if(o['foe@s.whatsapp.net']?.wallet!==undefined)return o['foe@s.whatsapp.net']; for(const v of Object.values(o)){const r=walk(v);if(r)return r;} return null;}; return walk(p.db); })(); foe.bank = 1000000; foe.wallet = 0;
  foe.created = Date.now() - 7 * 864e5; foe.attackedFirst = true;
  const u = findUser(p); u.last.rob = 0;
  const r = await say(p, '.rob @foe vault', { mentions: ['foe@s.whatsapp.net'] });
  assert.match(r.text, /vault|bank|REPELLED/i);
});
