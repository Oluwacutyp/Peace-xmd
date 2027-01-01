// UX coherence on real renders: unknown help/buy/shop targets are
// named as what they are (never silently swapped for another
// surface), invalid slots bet never plays, and core renders pass
// the coherence lint.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { checkOutputCoherence } from '../src/coherence.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true });
const walletOf = p => p.db.scopes['group:g@g.us'].users['a@s.whatsapp.net'].wallet;

test('unknown targets named honestly, not swapped surfaces', async () => {
  const p = make();
  const h = await say(p, '.help nosuchcmdxyz');
  assert.match(h.text, /No command “nosuchcmdxyz”/);
  assert.doesNotMatch(h.text, /No category/);
  const b = await say(p, '.buy nosuchitem');
  assert.match(b.text, /No item “nosuchitem”/);
  const s = await say(p, '.shop nosuchcat');
  assert.match(s.text, /No shop category “nosuchcat”/);
  // Known doors unchanged.
  assert.match((await say(p, '.help wallet')).text, /\*\.wallet\*/);
  assert.match((await say(p, '.shop weapons')).text, /SHOP · WEAPONS/);
});

test('invalid slots bet never plays or moves wallet', async () => {
  const p = make(); await say(p, '.wallet');
  const before = walletOf(p);
  for (const c of ['.slots abc', '.slots -5', '.slots 0']) {
    const r = await say(p, c);
    assert.match(r.text, /Usage: \.slots <bet>/, c);
    assert.equal(walletOf(p), before, c);
  }
});

test('core renders pass coherence lint', async () => {
  const p = make();
  const kinds = { '.wallet': 'wallet', '.shop weapons': 'shop',
    '.menu all': 'menu_all', '.help': 'generic', '.leaderboard': 'generic' };
  for (const [c, kind] of Object.entries(kinds)) {
    const r = await say(p, c);
    assert.deepEqual(checkOutputCoherence(r.text, { kind, maxLen: 100000 }), [], c);
  }
});
