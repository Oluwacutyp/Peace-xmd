// Next75 probe: gangWar/federation/group-record internals
// (next74 residual). Junk prisoners 'banana' NaN-poisoned
// both clan treasuries on ransom, prisoners 1e12 drained
// a real foe treasury, a key-mismatched gangWars record
// was never consumed (repeat-accept farm), heatAt 1e20
// blocked heat decay forever, adminpanel summed warns
// 1e12 and claimed junk rules set, federation info
// counted a linked group the record did not contain.
// Exact generated shapes survive, junk drops/clamps,
// real kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const G = '120363000000000000@g.us';
const boot = extra => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk16-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify({
    scopes: { arena: { users: {
      [OWN]: { name: 'Peace', wallet: 5000000, bank: 0 },
      [B]: { name: 'Bola', wallet: 5000 } } } },
    ...extra }));
  return new Peace({ file, owner: '2348065574087', rng: () => 0.5,
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text, chat = OWN) => p.handle({ from: OWN, name: 'Peace',
  chat, text, mentions: [], isGroup: chat.endsWith('@g.us'),
  isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)|1000000000000|1,000,000,000,000/);
const gang = (id, leader, extra = {}) => ({ id, name: id, leader,
  members: [leader], treasury: 0, wins: 0, losses: 0, rep: 0,
  territoryPts: 0, created: Date.now(), ...extra });

test('doorjunk16: junk prisoners never poison or drain treasuries', async () => {
  // String prisoners: ransom must not NaN-poison either treasury.
  let p = boot({ gangs: {
    alpha: gang('alpha', OWN, { prisoners: 'banana', prisonersFrom: 'beta' }),
    beta: gang('beta', B, { treasury: 80000000 }) } });
  clean(await H(p, '.gangwar prisoners'));
  clean(await H(p, '.gangwar ransom'));
  assert.equal(p.db.gangs.beta.treasury, 80000000);
  assert.equal(p.db.gangs.alpha.treasury, 0);
  assert.equal(p.db.gangs.alpha.prisoners, 0);
  // Absurd prisoners: captured is at most 3 per ambush; the
  // stored count clamps to its generated envelope, so junk
  // cannot drain a real foe treasury whole.
  p = boot({ gangs: {
    alpha: gang('alpha', OWN, { prisoners: 1e12, prisonersFrom: 'beta' }),
    beta: gang('beta', B, { treasury: 80000000 }) } });
  clean(await H(p, '.gangwar prisoners'));
  assert.ok(p.db.gangs.alpha.prisoners <= 1000,
    `prisoners ${p.db.gangs.alpha.prisoners}`);
  clean(await H(p, '.gangwar ransom'));
  assert.ok(p.db.gangs.beta.treasury >= 30000000,
    `beta treasury ${p.db.gangs.beta.treasury}`);
  assert.ok(Number.isFinite(p.db.gangs.alpha.treasury));
  // Real prisoners ransom at face value.
  p = boot({ gangs: {
    alpha: gang('alpha', OWN, { prisoners: 2, prisonersFrom: 'beta' }),
    beta: gang('beta', B, { treasury: 80000000 }) } });
  const r = await H(p, '.gangwar ransom');
  assert.match(r.text, /100,000/);
  assert.equal(p.db.gangs.beta.treasury, 79900000);
  assert.equal(p.db.gangs.alpha.treasury, 100000);
  assert.equal(p.db.gangs.alpha.prisoners, 0);
});

test('doorjunk16: junk war record consumed once, heat decays', async () => {
  // Key-mismatched war record: generated records key by the
  // challenger (wars[from]); junk under another key must
  // never fight, let alone farm repeat accepts.
  let p = boot({ gangs: {
      alpha: gang('alpha', OWN, { treasury: 1000000 }),
      beta: gang('beta', B, { treasury: 1000000 }) },
    gangWars: { banana: { from: 'beta', to: 'alpha', at: Date.now() },
      beta: { from: 'beta', to: 'alpha', at: 'banana' },
      ghost: { from: 'ghost', to: 'alpha', at: Date.now() } } });
  clean(await H(p, '.gangwar accept'));
  assert.deepEqual(Object.keys(p.db.gangWars), []);
  const again = await H(p, '.gangwar accept');
  assert.match(again.text, /No war challenge waiting/);
  // Real declared challenge still fights exactly once.
  p = boot({ gangs: {
      alpha: gang('alpha', OWN, { treasury: 1000000 }),
      beta: gang('beta', B, { treasury: 1000000 }) },
    gangWars: { beta: { from: 'beta', to: 'alpha', at: Date.now() } } });
  clean(await H(p, '.gangwar accept'));
  assert.deepEqual(Object.keys(p.db.gangWars), []);
  // heatAt absurd-future: decay stamp resets inside the
  // live-tail envelope instead of blocking decay forever.
  p = boot({ gangs: { alpha: gang('alpha', OWN,
    { heat: 90, heatAt: 1e20, calmStreak: 'banana',
      warFoe: { evil: 1 }, prisonersFrom: 42 }) } });
  clean(await H(p, '.clan heat'));
  const g = p.db.gangs.alpha;
  assert.ok(g.heatAt <= Date.now() + 31 * 864e5, `heatAt ${g.heatAt}`);
  assert.ok(Number.isInteger(g.calmStreak) && g.calmStreak >= 0);
  assert.ok(g.warFoe === null || typeof g.warFoe === 'string');
  assert.ok(g.prisonersFrom === null ||
    typeof g.prisonersFrom === 'string');
});

test('doorjunk16: junk group record and fed membership coherent', async () => {
  const p = boot({
    groups: { [G]: { warns: { [B]: 1e12, banana: 'x' },
      welcome: { evil: 1 }, welcomeText: { evil: 1 },
      rules: [1, 2], fedId: 'shield-abc' } },
    federations: { 'shield-abc': { id: 'shield-abc', name: 'Shield',
      code: 'ABCD1234', owner: OWN, admins: [OWN],
      groups: ['999@g.us'], bans: {}, log: [], created: 'banana' } } });
  const panel = await H(p, '.adminpanel', G);
  clean(panel);
  assert.doesNotMatch(panel.text, /rules set/);
  assert.doesNotMatch(panel.text, /Welcome ON/);
  const info = await H(p, '.federation info', G);
  clean(info);
  // This group is linked by fedId, so the federation record
  // must contain it — info counts what enforcement sees.
  assert.ok(p.db.federations['shield-abc'].groups.includes(G),
    JSON.stringify(p.db.federations['shield-abc'].groups));
  assert.match(info.text, /2 linked group/);
  // Real group record kept: rules/welcome/warns render true.
  const q = boot({ groups: { [G]: { warns: { [B]: 2 },
    welcome: true, welcomeText: 'Hi @user', rules: 'Be kind' } } });
  const real = await H(q, '.adminpanel', G);
  assert.match(real.text, /Welcome ON · rules set/);
  assert.match(real.text, /active warnings 2/);
});
