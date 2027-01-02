// Rob-vault / clash battle reports at Septorch density: power incl.
// weapons/vest bonus, rolls, both arsenals, loot math with block %,
// unit losses both sides actually deducted.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const OWNER = 'owner@s.whatsapp.net';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
// rng sequence: attacker roll high, defender roll low, loot roll mid.
const seq = vals => { let i = 0; return () => vals[Math.min(i++, vals.length - 1)]; };
const make = rng => new Peace({ owner: OWNER, rng,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada',
  chat: '', text, isGroup: false, isAdmin: true, botAdmin: true,
  mentions: [B], ...extra });

function arm(p) {
  const a = p.user(A, 'Ada'), b = p.user(B, 'Bola');
  a.created = Date.now() - 72 * 3600e3; b.created = Date.now() - 72 * 3600e3;
  a.units = { bodyguard: 10, militant: 10, pmc: 5, safecracker: 2 };
  b.units = { bodyguard: 20, militant: 10, pmc: 5 };
  a.items = { pistol: 2, rifle: 1, vest: 1 };
  b.items = { pistol: 1, vest: 2 };
  a.armouryLv = 1; b.sfLv = 1;
  a.wallet = 1000000; b.wallet = 2000000; b.bank = 10000000;
  return { a, b };
}

test('rob vault: full battle report, block math, losses deducted', async () => {
  const p = make(seq([0.95, 0.05, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]));
  const { a, b } = arm(p);
  const aUnitsBefore = { ...a.units }, bUnitsBefore = { ...b.units };
  const bankBefore = b.bank, walletBefore = a.wallet;
  const r = await say(p, '.rob @Bola vault');
  assert.match(r.text, /VAULT RAID — VICTORY/);
  assert.match(r.text, /Attacker:.*Ada.*ATK Power: \*[\d,]+\*.*incl\. \+[\d,]+ from \d+W\/\d+V.*Roll: \*[\d,]+\*/s);
  assert.match(r.text, /Defender:.*Bola.*DEF Power: \*[\d,]+\*.*incl\. \+[\d,]+ from \d+W\/\d+V.*Roll: \*[\d,]+\*/s);
  assert.match(r.text, /Attacker Arsenal:.*Rifle x1.*Pistol x2/); // top-3 contributor order (scenedelta3)
  assert.match(r.text, /Defender Arsenal:.*Kevlar Vest x2.*Pistol x1/); // defence-contributor order
  // Loot math shown: gross, bodyguard block %, safecracker cut, net.
  assert.match(r.text, /Vault Breached:\* \*\+₦[\d,]+\*/);
  assert.match(r.text, /gross ₦[\d,]+/i);
  assert.match(r.text, /Bodyguards \d+% blocked/);
  assert.match(r.text, /Safe Crackers? -\d+%/);
  assert.match(r.text, /→ \d+% blocked/);
  assert.match(r.text, /Attacker Losses:/);
  assert.match(r.text, /Defender Losses:/);
  // Losses actually deducted, defender loses at least one unit type.
  const lost = (before, after) => Object.entries(before)
    .reduce((s, [k, v]) => s + (v - (after[k] || 0)), 0);
  assert.ok(lost(bUnitsBefore, b.units) > 0, 'defender units deducted');
  assert.ok(lost(aUnitsBefore, a.units) >= 0);
  // Net loot in text = bank deducted = wallet gained.
  const net = Number(r.text.match(/Vault Breached:\* \*\+₦([\d,]+)\*/)[1].replace(/,/g, ''));
  assert.equal(bankBefore - b.bank, net);
  assert.equal(a.wallet - walletBefore, net);
  assert.ok((r.mentions || []).includes(B), 'defender mentioned');
});

test('rob vault defeat: report + forces + losses, no loot', async () => {
  const p = make(seq([0.01, 0.99, 0.5, 0.5, 0.5, 0.5]));
  const { a, b } = arm(p);
  a.units = { bodyguard: 2 }; a.items = { pistol: 1 };
  const bankBefore = b.bank;
  const r = await say(p, '.rob @Bola vault');
  assert.match(r.text, /VAULT RAID — REPELLED/);
  assert.match(r.text, /Attacker Losses:/);
  assert.match(r.text, /FBI|Police|EFCC|forces|heat/);
  assert.equal(b.bank, bankBefore);
});

test('clash: battle report win and loss, loot math, losses deducted', async () => {
  const p = make(seq([0.95, 0.05, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]));
  const { a, b } = arm(p);
  const bBefore = { ...b.units }, bw = b.wallet, aw = a.wallet;
  const r = await say(p, '.clash @Bola');
  assert.match(r.text, /CLASH — VICTORY/);
  assert.match(r.text, /ATK Power: \*[\d,]+\*.*Roll: \*[\d,]+\*/s);
  assert.match(r.text, /DEF Power: \*[\d,]+\*.*Roll: \*[\d,]+\*/s);
  assert.match(r.text, /Attacker Arsenal:/);
  assert.match(r.text, /Defender Arsenal:/);
  assert.match(r.text, /Loot:\* \*\+₦[\d,]+\*.*blocked/s);
  assert.match(r.text, /Attacker Losses:.*Defender Losses:/s);
  const lostB = Object.entries(bBefore).reduce((s, [k, v]) => s + (v - (b.units[k] || 0)), 0);
  assert.ok(lostB > 0);
  const net = Number(r.text.match(/Loot:\* \*\+₦([\d,]+)\*/)[1].replace(/,/g, ''));
  assert.equal(bw - b.wallet, net);
  assert.equal(a.wallet - aw, net);
  assert.match(r.text, /Record .*W\/.*L|Looted/);
});

test('joint clash: report names ally, split shown', async () => {
  const p = make(seq([0.95, 0.05, 0.5, 0.5, 0.5, 0.5]));
  const { a, b } = arm(p);
  const c = p.user('c@s.whatsapp.net', 'Chidi');
  c.created = Date.now() - 72 * 3600e3; c.units = { militant: 5 }; c.items = { pistol: 1 };
  const inv = await p.handle({ from: A, name: 'Ada', chat: '',
    text: '.joint @Chidi @Bola', isGroup: false, mentions: ['c@s.whatsapp.net', B] });
  assert.match(inv.text, /accept/i);
  const r = await p.handle({ from: 'c@s.whatsapp.net', name: 'Chidi', chat: '',
    text: '.joint accept', isGroup: false, mentions: [] });
  assert.match(r.text, /JOINT CLASH — VICTORY/);
  assert.match(r.text, /Ada \+ Chidi/);
  assert.match(r.text, /split/i);
  assert.match(r.text, /Defender Losses:/);
});
