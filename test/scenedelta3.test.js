// Scenedelta3: battle report is a scene, not an arsenal dump —
// top-3 contributors, scale headline, loot math closed in one
// line (gross -> every cut -> kept), doors that commit.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { arsenalLine, battleReport } from '../src/battlereport.js';

const OWNER = 'owner@s.whatsapp.net';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
const seq = vals => { let i = 0; return () => vals[Math.min(i++, vals.length - 1)]; };
const make = rng => new Peace({ owner: OWNER, rng,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada',
  chat: '', text, isGroup: false, isAdmin: true, botAdmin: true,
  mentions: [B], ...extra });
const money = s => Number(String(s).replace(/[^0-9]/g, ''));

function arm(p) {
  const a = p.user(A, 'Ada'), b = p.user(B, 'Bola');
  a.created = Date.now() - 72 * 3600e3; b.created = Date.now() - 72 * 3600e3;
  a.units = { bodyguard: 10, militant: 10, pmc: 5, safecracker: 2 };
  b.units = { bodyguard: 20, militant: 10, pmc: 5 };
  a.items = { pistol: 2, rifle: 1, vest: 1 };
  b.items = { pistol: 1, vest: 2 };
  a.wallet = 1000000; b.wallet = 2000000; b.bank = 10000000;
  return { a, b };
}

test('scenedelta3: arsenal names top-3 contributors, not a 30-item dump', () => {
  const items = {
    weak: { name: 'Weakling', atk: 1, def: 1 },
    mid: { name: 'Midblade', atk: 10, def: 2 },
    strong: { name: 'Strongarm', atk: 50, def: 5 },
    wall: { name: 'Wallplate', atk: 0, def: 80 },
    pebble: { name: 'Pebble', atk: 1, def: 0 },
    twig: { name: 'Twig', atk: 2, def: 0 },
  };
  const find = id => items[id] || null;
  const user = { items: { weak: 9, mid: 3, strong: 2, wall: 1, pebble: 5, twig: 4 } };
  const atk = arsenalLine([user], find, 'atk');
  // Contribution order: strong 100, mid 30, weak 9 (twig 8, pebble 5, wall 0).
  assert.match(atk, /Strongarm x2.*Midblade x3.*Weakling x9/s);
  assert.doesNotMatch(atk, /Pebble|Twig|Wallplate/);
  assert.match(atk, /\+3 more kinds/);
  assert.match(atk, /24 pieces/);
  const def = arsenalLine([user], find, 'def');
  assert.match(def, /Wallplate x1/);
  assert.ok(def.indexOf('Wallplate') < def.indexOf('Weakling'),
    'defender arsenal ranks by defence contribution');
});

test('scenedelta3: scene headline names scale, loot line closes gross to kept', () => {
  const fmt = n => '₦' + Math.round(n).toLocaleString('en-NG');
  const text = battleReport({
    title: '⚔️ *CLASH — VICTORY!* ⚔️', attackerName: 'Ada', defenderName: 'Bola',
    atk: { atk: 900, gearAtk: 300, weapons: 3, vests: 1 },
    def: { def: 400, gearDef: 100, weapons: 1, vests: 2 },
    rollA: 1000, rollD: 400,
    arsenalA: 'Strongarm x2', arsenalD: 'Wallplate x1',
    loot: { label: 'Loot', gross: 100000, net: 12000,
      block: { blockPct: 25, cutPct: 5, netPct: 20 },
      legs: [
        { label: 'bodyguards blocked', amount: 20000 },
        { label: 'insurance absorbed', amount: 64000 },
        { label: 'forces seized', amount: 4000 },
      ], kept: 11400, tithe: 600 },
    lossesA: [], lossesD: [['militant', 2]], UNITS: {}, fmt });
  // Scene: who broke whom, by how much — not just a label.
  assert.match(text, /Ada.*1000|Ada.*1,000/);
  assert.match(text, /Bola.*400/);
  assert.match(text, /2\.5×|overmatch|broke|crushed/i);
  // Closed chain on the loot line: every cut exact, ends at kept.
  const line = text.split('\n').find(l => l.includes('Loot:'));
  assert.ok(line, 'loot line present');
  assert.match(line, /gross ₦100,000/);
  assert.match(line, /bodyguards blocked -₦20,000/);
  assert.match(line, /insurance absorbed -₦64,000/);
  assert.match(line, /forces seized -₦4,000/);
  assert.match(line, /taken ₦12,000/);
  assert.match(line, /tithe -₦600/);
  assert.match(line, /kept ₦11,400/);
  assert.equal(100000 - 20000 - 64000 - 4000, 12000);
  assert.equal(12000 - 600, 11400);
});

test('scenedelta3: clash victory insured — closed math, revenge/shield/hire doors', async () => {
  const p = make(seq([0.95, 0.05, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]));
  const { a, b } = arm(p);
  b.insured = true;
  const bw = b.wallet, aw = a.wallet;
  const r = await say(p, '.clash @Bola');
  assert.match(r.text, /CLASH — VICTORY/);
  const line = r.text.split('\n').find(l => l.includes('Loot:'));
  assert.ok(line, 'loot line present');
  const gross = money(line.match(/gross (₦[\d,]+)/)[1]);
  const net = money(line.match(/Loot:\* \*\+(₦[\d,]+)\*/)[1]);
  const kept = money(line.match(/kept (₦[\d,]+)/)[1]);
  const cuts = [...line.matchAll(/-₦([\d,]+)/g)]
    .reduce((s, m) => s + money(m[1]), 0);
  assert.equal(gross - cuts, kept,
    `loot chain closes: gross ${gross} - cuts ${cuts} = kept ${kept}`);
  assert.equal(bw - b.wallet, net, 'defender loses exactly the taken net');
  assert.equal(a.wallet - aw, kept, 'attacker banks exactly the kept amount');
  assert.match(line, /insurance absorbed -₦[\d,]+/);
  const ids = (r.buttons || []).map(x => x.id);
  assert.ok(ids.includes('.clash Ada'), `revenge door names attacker: ${ids}`);
  assert.ok(ids.includes('.buy insurance'), `shield door: ${ids}`);
  assert.ok(ids.some(id => id === '.hire all' || id === '.armoury upgrade'),
    `rebuild door: ${ids}`);
  assert.ok(!ids.includes('.hq') && !ids.includes('.galaxy'),
    `no generic navigate doors: ${ids}`);
});

test('scenedelta3: clash defeat — held scene, rematch/hire/armoury doors', async () => {
  const p = make(seq([0.01, 0.99, 0.5, 0.5, 0.5, 0.5]));
  const { a, b } = arm(p);
  a.units = { bodyguard: 2 }; a.items = { pistol: 1 };
  const r = await say(p, '.clash @Bola');
  assert.match(r.text, /CLASH — DEFEAT/);
  assert.match(r.text, /Bola held|held the line|repelled/i);
  const ids = (r.buttons || []).map(x => x.id);
  assert.ok(ids.includes('.clash Bola'), `rematch door: ${ids}`);
  assert.ok(ids.includes('.hire all'), `hire door: ${ids}`);
  assert.ok(ids.includes('.armoury upgrade'), `armoury door: ${ids}`);
});
