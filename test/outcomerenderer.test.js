import { test } from 'node:test';
import assert from 'node:assert/strict';
import { outcomeText } from '../src/worldcontract.js';
import { enrichReply } from '../src/replyquality.js';

// Anu auditcounter3 adopted outcomeText for buycar/sellcar/rent.
// Remainder: structured before/after changes (audit Outcome shape),
// failure why + recovery, render modes, thin-success riding it.
test('structured changes render before -> after with delta, junk dropped', () => {
  const t = outcomeText({ title: 'Delivery completed',
    changes: [{ label: 'Wallet', before: 1000, after: 13000 },
      { label: 'Bad', before: 'x', after: Infinity }, null],
    costs: [{ resource: 'energy', amount: 5 }, { resource: 'x', amount: NaN }],
    consequences: [{ system: 'market', description: 'evening stall reopened' }],
    next: ['.wallet', '.wallet'] });
  assert.match(t, /Wallet 1,000 → 13,000 \(\+12,000\)/);
  assert.match(t, /Cost: energy 5/);
  assert.match(t, /evening stall/);
  assert.doesNotMatch(t, /NaN|Infinity|undefined|Bad/);
  assert.equal((t.match(/\.wallet/g) || []).length, 1);
});

test('failure outcome explains why + recovery door; modes share facts', () => {
  const o = { ok: false, title: 'Rob failed', why: 'Target shielded for 2h',
    changes: [{ label: 'Wallet', before: 5000, after: 5000 }], next: ['.shield'] };
  for (const mode of ['compact', 'full', 'technical']) {
    const t = outcomeText({ ...o, mode });
    assert.match(t, /shielded for 2h/, mode);
    assert.match(t, /\.shield/, mode);
  }
  assert.match(outcomeText({ ...o, mode: 'technical' }), /Wallet: 5000 -> 5000/);
});

test('string changes (auditcounter3 shape) still render unchanged', () => {
  const t = outcomeText({ title: '🚗 Camry is yours', changes: ['Clout +5 (total 5)'],
    costs: ['₦1,000'], consequences: ['upkeep due'], next: ['.garage'] });
  assert.match(t, /• Clout \+5/); assert.match(t, /• Cost: ₦1,000/);
  assert.match(t, /Next: \.garage/);
});

test('thin success rides outcomeText, facts unchanged', () => {
  const r = enrichReply({ text: 'Daily claimed +₦5,000' },
    { cmd: 'daily', meta: { category: 'economy', desc: 'daily' },
      state: { wallet: 100000, bank: 0, level: 3 } });
  assert.match(r.text, /Daily claimed/); assert.match(r.text, /Wallet ₦100,000/);
  assert.match(r.text, /Next:/);
});
