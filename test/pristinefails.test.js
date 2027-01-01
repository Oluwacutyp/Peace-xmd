import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { AHMED_COMMANDS } from '../src/ahmedgaps.js';

const say = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true });

test('pristine: careers live in group realm, not Arena', async () => {
  const p = new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5 });
  await say(p, '.apply okada');
  const scoped = p.withChatScope('g@g.us', true, () => p.db.users['a@s.whatsapp.net']);
  assert.ok(scoped?.career, 'career in group scope');
  assert.equal(p.db.users['a@s.whatsapp.net'], undefined, 'Arena untouched');
});

test('pristine: supply without input refuses honestly, mints nothing', async () => {
  const p = new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5 });
  p.db.realmLinks['g@g.us'] = 'arena';
  const u = p.user('a@s.whatsapp.net'); const j = ensureJ(u);
  j.profession = 'healer'; j.energy = 100; j.mats.herbs = 0;
  const w = u.wallet;
  const r = await say(p, '.supply');
  assert.match(r.text, /Supply needs .* input \(hold 0\)/);
  assert.match(r.text, /does not mint/);
  assert.equal(u.wallet, w, 'no pay minted');
});

test('pristine: offline network reply graceful, no raw status leak', async () => {
  const byName = Object.fromEntries(AHMED_COMMANDS.map(c => [c.name, c]));
  const ctx = { arg: 'test', args: ['test'], chat: '123@g.us',
    from: '2348000000000@s.whatsapp.net', mentions: [], meta: { participants: [] },
    peace: { db: { users: {}, groups: {}, settings: {} },
      fetch: async () => ({ ok: false, status: 503, json: async () => ({}), text: async () => '' }) } };
  const r = await byName.ayat.run(ctx);
  assert.match(r.text, /refused|try again/i);
  assert.doesNotMatch(r.text, /503|fetch failed/i);
});
