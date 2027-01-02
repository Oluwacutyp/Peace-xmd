// Next40 census: all 3,694 primaries bare in DM (owner, offline
// fetch) — 161 usage replies, tapping their Try buttons looped back
// to the same usage 12 times: bare ⚠️-retry buttons (.wyrvote,
// .unb64, .addmoney, .takemoney), ".agecalculator 2000-01-01 (or
// DD/MM/YYYY)", DM .groupstatus samples needing a group JID,
// .withdraw all/20000 against a ₦0 bank, .delschedule 2 with none
// scheduled. A Try button must move, never loop.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text, extra = {}) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text, ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);

test('tryloop: no bare retry button, samples actually run', async () => {
  for (const c of ['.wyrvote', '.unb64', '.addmoney', '.takemoney']) {
    const r = await H(mk(), c);
    assert.ok(!ids(r).includes(c), `${c} bare loop button: ${ids(r)}`);
    assert.ok(!new RegExp(`Try: ${c.replace('.', '\\.')}  ·`).test(r.text), r.text);
  }
  assert.match((await H(mk(), '.wyrvote a')).text, /Vote counted/);
  assert.equal((await H(mk(), '.unb64 UGVhY2U=')).text.trim(), 'Peace');
  const age = await H(mk(), '.agecalculator');
  assert.ok(ids(age).includes('.agecalculator 2000-01-01'), ids(age));
  assert.match((await H(mk(), '.agecalculator 2000-01-01')).text, /Age calculator/);
});

test('tryloop: groupstatus DM text-only, in-group tappable purple', async () => {
  const dm = await H(mk(), '.groupstatus');
  assert.match(dm.text, /Try: \.groupstatus <groupJid> Galaxy rising purple/);
  assert.ok(!ids(dm).some(id => id.startsWith('.groupstatus')), ids(dm));
  const g = { chat: '1234567890@g.us', isGroup: true };
  const grp = await H(mk(), '.groupstatus', g);
  assert.ok(ids(grp).includes('.groupstatus Galaxy rising purple'), ids(grp));
  assert.ok(ids(grp).includes('.groupstatus Peace purple'), ids(grp));
  const posted = await H(mk(), '.groupstatus Peace purple', g);
  assert.equal(posted.action?.type, 'groupStatus');
  assert.equal(posted.action?.text, 'Peace');
});

test('tryloop: empty bank/schedule named with working doors', async () => {
  const w = await H(mk(), '.withdraw');
  assert.ok(!ids(w).some(id => id.startsWith('.withdraw')), ids(w));
  assert.ok(ids(w).some(id => id.startsWith('.deposit')), ids(w));
  const wa = await H(mk(), '.withdraw all');
  assert.match(wa.text, /Bank empty — nothing to withdraw/);
  assert.ok(!/Usage:/.test(wa.text), wa.text);
  const wo = await H(mk(), '.withdraw 20000');
  assert.match(wo.text, /bank is empty, deposit first/);
  assert.ok(!/try \.withdraw all/.test(wo.text), wo.text);
  const d0 = await H(mk(), '.delschedule');
  assert.match(d0.text, /Nothing scheduled here/);
  assert.ok(ids(d0).includes('.setschedule 30m hello'), ids(d0));
  const p = mk(); await H(p, '.setschedule 30m hello');
  assert.match((await H(p, '.delschedule 2')).text, /No schedule #2 here — you have 1/);
  assert.match((await H(p, '.delschedule 1')).text, /Schedule deleted/);
});
