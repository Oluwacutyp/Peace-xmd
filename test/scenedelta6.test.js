// Scene-delta-door galaxy hub: a hub a database could print fails.
// Scene first, gate distance, negatives as invitation/vulnerability,
// state-aware committing door + quick-menu, zero-token prewritten.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, qiNeed } from '../src/jianghu.js';

const G = '123@g.us', A = '234801@s.whatsapp.net';
const mk = () => { const p = new Peace({ owner: '234800@s.whatsapp.net', rng: () => 0.5 }); p.db.realmLinks[G] = 'arena'; return p; };
const say = (p, text) =>
  p.handle({ from: A, name: 'Ada', chat: G, text, isGroup: true, isAdmin: true, botAdmin: true });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);

test('scenedelta6: galaxy lone start narrates place, gate distance, invitation', async () => {
  const p = mk(); const j = ensureJ(p.user(A));
  j.qi = Math.max(0, qiNeed(j) - 25); j.sect = null; j.weapon = null; j.energy = 100;
  const r = await say(p, '.galaxy');
  assert.match(r.text, /GALAXY/);
  assert.doesNotMatch(r.text, /Jianghu|JIANGHU/);
  assert.match(r.text, /Qinghe/);                 // where you stand
  assert.match(r.text, /25 qi/);                  // exact gate distance
  assert.match(r.text, /wanderer|no sect|backed by nobody/i); // negative = invitation
  assert.doesNotMatch(r.text, /Sect: none/);     // not a field dump
  assert.ok(ids(r).includes('.cultivate'), 'state door below full qi');
  assert.ok(ids(r).includes('.sect'), 'sect invitation door');
  assert.ok(rows(r).includes('.contracts') && rows(r).includes('.story'),
    'quick-menu beyond shop: contracts/story selectable');
});

test('scenedelta6: galaxy full qi leads with bottleneck + breakthrough door', async () => {
  const p = mk(); const j = ensureJ(p.user(A));
  j.qi = qiNeed(j); j.stage = 1; j.sect = 'azure'; j.energy = 100;
  const r = await say(p, '.galaxy');
  assert.match(r.text, /bottleneck|breakthrough/i);
  assert.match(r.text, /full|ready/i);
  assert.equal(ids(r)[0], '.breakthrough', 'committing door first at full qi');
  assert.ok(rows(r).includes('.breakthrough'), 'quick-menu breakthrough row');
  assert.match(r.text, /Azure Sword/);            // banner named, not a field
});

test('scenedelta6: galaxy bounty is a risk scene with exact price + safer door', async () => {
  const p = mk(); const j = ensureJ(p.user(A));
  j.bounty = 150000; j.region = 'ghost'; j.qi = 0; j.energy = 100;
  const r = await say(p, '.galaxy');
  assert.match(r.text, /150,000/);                // exact price on your head
  assert.match(r.text, /hunt|bounty hunter|wanted|price on/i); // other side pushing
  assert.match(r.text, /Ghost Market/);
  assert.match(r.text, /danger|💀/i);             // region risk named
  assert.ok(ids(r).includes('.travel qinghe'), 'safer-ground commit door');
  assert.ok(rows(r).length >= 3, 'quick-menu rows');
});

test('scenedelta6: galaxy low energy names the wait + a door that still works', async () => {
  const p = mk(); const j = ensureJ(p.user(A));
  j.energy = 3; j.qi = 0; j.sect = 'lotus';
  const r = await say(p, '.galaxy');
  assert.match(r.text, /energy/i);
  assert.match(r.text, /7 (more )?energy|need 10|regen/i); // distance to cultivate
  assert.ok(!ids(r).includes('.cultivate'), 'no dead cultivate door at 3 energy');
  assert.ok(ids(r).includes('.story') || ids(r).includes('.contracts'),
    'a door that still works while energy returns');
  assert.ok(rows(r).length >= 3, 'quick-menu rows');
});
