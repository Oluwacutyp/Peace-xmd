// Scene-delta-door remaining ceil clocks: forces bust, stipend/regent,
// getschedule and energy ETA name the exact remaining second, why,
// what waits, and a working door — never a ceil/round/~ clock.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { bustText } from '../src/forces.js';
import * as energyMod from '../src/energy.js';
const { energyGate } = energyMod;
const etaMs = energyMod.etaMs;
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
const A = 'a@s.whatsapp.net', G = 'g@g.us';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [], ...extra });
const grp = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: G,
  text, isGroup: true, isAdmin: true, botAdmin: true, mentions: [], ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3, D = 864e5, M = 60000;
const fmt = n => '₦' + Math.round(n).toLocaleString('en-NG');

test('scenedelta12: bust scene exact total remaining, pocket/bail priced', () => {
  const now = Date.now();
  const u = { wallet: 400000, bank: 900000, jailBail: 250000,
    depositSanctionUntil: now + 5 * H + 30 * M + 30000,
    jailUntil: now + 7 * M + 30000, icuUntil: now + 4 * M + 15000 };
  // sanctionMs/jailMs are only the added slice; a prior state extends
  // the total — the scene must name the total the player lives under.
  const bust = { tier: 'fbi', strikes: 2, sanctionMs: 24 * H, jailMs: 30 * M,
    icuMs: 20 * M, watchlist: { until: now + 2 * D + 4 * H + 30 * M } };
  const t = bustText(u, bust, fmt, now);
  assert.match(t, /2d 4h 30m/);                 // tail, not ceil "3d"
  assert.match(t, /5h 30m 30s/);                // sanction total, not "24h"/ceil "6h"
  assert.match(t, /7m 30s/);                    // jail total, not "30m"/ceil "8m"
  assert.match(t, /4m 15s/);                    // ICU total, not "20m"/ceil "5m"
  assert.match(t, /₦400,000/);                  // pocket exposed named
  assert.match(t, /₦250,000/);                  // bail priced
  assert.doesNotMatch(t, /SURVEILLANCE 3d|SANCTION 24h|JAIL 30m|ICU 20m/);
});

test('scenedelta12: stipend + regent term exact, amount waiting, doors', async () => {
  const p = make(); p.db.realmLinks[G] = 'arena';
  const a = p.user(A, 'Ada'); a.wallet = 1000000; a.created = Date.now() - 72 * H;
  const j = ensureJ(a); j.energy = 500;
  const n = ensureNovel(a);
  n.discipleRank = 'Inner Disciple';
  // 30d window, 12d3h30m left — ceil-day said "13d", no amount, no door.
  n.stipendAt = Date.now() - (30 * D - (12 * D + 3 * H + 30 * M));
  const s = await grp(p, '.disciple stipend');
  assert.match(s.text, /already drawn/i);
  assert.match(s.text, /12d 3h (29|30)m/);
  assert.doesNotMatch(s.text, /Next in 13d/);
  assert.match(s.text, /80 spirit stones/);     // Inner: 20+2*30 waiting
  assert.match(s.text, /₦200,000/);             // Inner: 50000+2*75000 waiting
  assert.ok(ids(s).includes('.missionhall'), 'working door, not dead stipend');
  assert.ok(rows(s).includes('.missionhall'), 'quick-menu row');
  assert.ok(!ids(s).includes('.disciple stipend'), 'no dead cooling door');
  // Regent term: 7d term, 2d4h30m left — ceil-day said "3 days left".
  const b = p.user('b@s.whatsapp.net', 'Bola'); b.wallet = 5000000;
  for (const u of [a, b]) { const un = ensureNovel(u);
    un.citizen.pts = 100; un.citizen.lifetime = 100; }
  await grp(p, '.mayor run');
  await p.handle({ from: 'b@s.whatsapp.net', name: 'Bola', chat: G,
    text: '.mayor vote @a', isGroup: true, mentions: [A] });
  await grp(p, '.mayor close');
  const town = p.db.novelWorld.mayors.qinghe;
  town.regent = 'b@s.whatsapp.net'; town.regentName = 'Bola';
  town.regentTerms = 1; town.lastRegent = 'b@s.whatsapp.net';
  town.regentSince = Date.now() - (7 * D - (2 * D + 4 * H + 30 * M));
  const r = await grp(p, '.regentaudit term');
  assert.match(r.text, /2d 4h (29|30)m/);
  assert.doesNotMatch(r.text, /3 days left/);
  assert.ok(ids(r).includes('.regentaudit audit'), 'audit door commits');
  assert.ok(rows(r).includes('.regentaudit audit'), 'quick-menu audit row');
});

test('scenedelta12: getschedule exact remaining + delete door commits', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  await grp(p, '.setschedule 30m meeting soon');
  p.db.schedules[0].at = Date.now() + 23 * M + 30000; // round said "24m"
  const g = await grp(p, '.getschedule');
  assert.match(g.text, /23m (29|30)s/);
  assert.doesNotMatch(g.text, /in 24m/);
  assert.match(g.text, /meeting soon/);
  assert.ok(ids(g).includes('.delschedule 1'), 'delete commit door');
  assert.ok(rows(g).includes('.delschedule 1'), 'quick-menu delete row');
  const empty = await dm(p, '.getschedule');
  assert.match(empty.text, /Nothing scheduled/);
  assert.ok(ids(empty).includes('.setschedule 30m hello'), 'schedule door');
  assert.ok(rows(empty).includes('.setschedule 30m hello'), 'quick-menu row');
});

test('scenedelta12: energy ETA exact tick remainder, no ~min', () => {
  const now = Date.now();
  // 7 energy, want 10: 3 ticks, but the current tick is 90s in, so
  // the true wait is 30s + 2*2m = 4m30s — etaMinutes said "~6 min".
  const j = { energy: 7, energyAt: now - 90000, realm: 0, stage: 1,
    stats: { vit: 5 }, mats: {}, cores: 0, qi: 0, stones: 0, pills: 0 };
  assert.equal(typeof etaMs, 'function', 'etaMs exact clock exists');
  assert.equal(etaMs(j, 10, now), 4 * M + 30000);
  const g = energyGate({ wallet: 0 }, j, 10, 'Cultivate', now);
  assert.match(g.text, /4m 30s/);
  assert.doesNotMatch(g.text, /~6 min|~4 min/);
  assert.match(g.text, /3 more energy|wants 10/);
  assert.ok(g.buttons.some(b => b.id === '.rest'), 'rest door commits');
  assert.ok((g.list?.sections || []).flatMap(s => s.rows || [])
    .some(x => x.id === '.rest'), 'quick-menu rest row');
  // Fresh tick: full 3 ticks exactly, still no tilde.
  const j2 = { ...j, energyAt: now };
  assert.equal(etaMs(j2, 10, now), 6 * M);
  assert.match(energyGate({ wallet: 0 }, j2, 10, 'Cultivate', now).text, /6m/);
});
