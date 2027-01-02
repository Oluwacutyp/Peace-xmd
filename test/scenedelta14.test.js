// Scene-delta-door flat-energy tail + engine readyClock: every
// "Need N energy (have X)." wall outside jianghu (novelsystems,
// novelgaps, novelgaps2, constitution, workloops) rides the shared
// energyGate — exact ETA counting the tick remainder, missing count,
// priced recovery doors + quick-menu — and engine daily/weekly/work/
// rent/labour name the exact ready second, never "Ready ~HH:MM".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A = 'a@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3, M = 60000;
const gate = (r, eta, want) => {
  assert.match(r.text, eta);
  assert.match(r.text, want);
  assert.doesNotMatch(r.text, /Need \d+ energy \(have|needs \d+ energy \(have/);
  assert.ok(ids(r).includes('.rest'), 'rest door commits');
  assert.ok(rows(r).includes('.rest'), 'quick-menu rest row');
};

test('scenedelta14: flat energy tail rides the gate, exact ETA', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  a.wallet = 1000000;
  const j = ensureJ(a);
  // 7 energy, tick 90s in: missing N lands in N*2m - 90s exactly.
  const set = () => { j.energy = 7; j.energyAt = Date.now() - 90000; };
  set(); gate(await dm(p, '.enlighten'), /24m (29|30)s/, /wants 20|13 more energy/);
  set(); gate(await dm(p, '.secttourney fight'), /4m (29|30)s/, /wants 10|3 more energy/);
  set(); gate(await dm(p, '.doppelganger fight'), /14m (29|30)s/, /wants 15|8 more energy/);
  set(); gate(await dm(p, '.bodytrain'), /8m (29|30)s/, /wants 12|5 more energy/);
  set(); gate(await dm(p, '.learn blacksmith'), /4m (29|30)s/, /wants 10|3 more energy/);
});

test('scenedelta14: no flat energy wall or "~" ready clock remains', () => {
  for (const f of ['novelsystems', 'novelgaps', 'novelgaps2',
    'constitution', 'workloops']) {
    const src = readFileSync(new URL(`../src/${f}.js`, import.meta.url), 'utf8');
    assert.doesNotMatch(src, /Need \d+ energy[^`]*\(have|needs [^`]*energy \(have/,
      `${f} flat energy wall`);
  }
  const engine = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf8');
  assert.doesNotMatch(engine, /Ready ~/);
});

test('scenedelta14: engine readyClock names the exact ready second', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  a.last.daily = Date.now() - 20 * H + 5 * H + 30 * M + 30000;
  const r = await dm(p, '.daily');
  assert.match(r.text, /Daily in 5h 30m (29|30)s/);
  assert.match(r.text, /Ready \d{1,2}:\d{2}:\d{2} (AM|PM) WAT\./);
  assert.doesNotMatch(r.text, /Ready ~/);
  assert.match(r.text, /counted and waiting/);
  assert.ok(!ids(r).includes('.daily'), 'never the cooling door');
  assert.ok(ids(r).length >= 1, 'meanwhile door commits');
});
