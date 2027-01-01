import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseAdminBadge, readAdminBadge, recordAdminBadge } from '../src/adminbadge.js';
import { Peace } from '../src/engine.js';

const ids = r => (r.buttons || []).map(b => b.id);
const mk = () => {
  const p = new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5 });
  const say = (text, chat = 'g@g.us') => p.handle({
    from: 'owner@s.whatsapp.net', name: 'Ada', chat, text, isGroup: true });
  return { p, say };
};

test('parse: explicit off wins over preset; status/clear are doors, not labels', () => {
  assert.deepEqual(parseAdminBadge('off gold'), { on: false, label: '👑 𝔓𝔈𝔄ℭ𝔈 ✨' });
  assert.equal(parseAdminBadge('off crown BOSS').on, false);
  assert.deepEqual(parseAdminBadge('status'), { status: true });
  assert.deepEqual(parseAdminBadge('clear'), { clear: true, on: false, label: '' });
  // Literal labels stay reachable explicitly.
  assert.deepEqual(parseAdminBadge('on status'), { on: true, label: 'status' });
  assert.deepEqual(parseAdminBadge(''), { on: true, label: undefined });
});

test('buttons state-aware: ON reply never offers Badge on, OFF never Badge off', async () => {
  const { say } = mk();
  for (const t of ['.adminbadge', '.adminbadge on', '.adminbadge gold DEVON']) {
    const r = await say(t);
    assert.ok(ids(r).includes('.adminbadge off'), t + ' ' + ids(r));
    assert.ok(!ids(r).includes('.adminbadge on'), t + ' both toggles: ' + ids(r));
  }
  const off = await say('.adminbadge off');
  assert.ok(ids(off).includes('.adminbadge on'));
  assert.ok(!ids(off).includes('.adminbadge off'), ids(off).join());
  const st = await say('.adminbadge status');
  assert.ok(!ids(st).includes('.adminbadge status'), 'status reply re-offers status');
});

test('state persists per group: off -> on restores label, status reads, clear removes', async () => {
  const { p, say } = mk();
  const fresh = await say('.adminbadge status');
  assert.ok(!fresh.action, 'status must not apply anything');
  assert.match(fresh.text, /nothing set/);
  await say('.adminbadge gold DEVON');
  const off = await say('.adminbadge off');
  assert.equal(off.action.label, '👑 𝔇𝔈𝔙𝔒𝔑 ✨', 'off keeps the worn label');
  const st = await say('.adminbadge status');
  assert.ok(!st.action); assert.match(st.text, /OFF/); assert.match(st.text, /DEVON|𝔇𝔈𝔙𝔒𝔑/);
  const on = await say('.adminbadge on');
  assert.equal(on.action.label, '👑 𝔇𝔈𝔙𝔒𝔑 ✨', 'on restores gold label, not default PEACE');
  const other = await say('.adminbadge status', 'other@g.us');
  assert.match(other.text, /nothing set/, 'state is per group');
  const cleared = await say('.adminbadge clear');
  assert.deepEqual(cleared.action, { type: 'adminbadge', on: false, label: '' });
  assert.match((await say('.adminbadge status')).text, /nothing set/);
  assert.equal(readAdminBadge(p.db, 'g@g.us'), null);
});

test('buygold self-apply records badge state for status/off/on', async () => {
  const { p, say } = mk();
  p.withChatScope('g@g.us', true, () => {
    p.user('owner@s.whatsapp.net').wallet = 6000000;
  });
  const r = await say('.buygold');
  assert.equal(r.action?.type, 'adminbadge');
  const st = await say('.adminbadge status');
  assert.match(st.text, /ON/);
  assert.ok(st.text.includes(r.action.label), st.text);
  const off = await say('.adminbadge off');
  assert.equal(off.action.label, r.action.label);
});

test('state store bounded + junk-safe; adapter respects empty label', () => {
  const db = { settings: {} };
  for (let i = 0; i < 600; i++) recordAdminBadge(db, `g${i}@g.us`, { on: true, label: 'X' });
  assert.equal(Object.keys(db.settings.adminBadges).length, 500);
  assert.equal(readAdminBadge({ settings: { adminBadges: 'junk' } }, 'g@g.us'), null);
  assert.equal(readAdminBadge(null, 'g@g.us'), null);
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /label: action\.label \?\? process\.env\.PEACE_ADMIN_LABEL \?\? 'PEACE'/);
  const na = fs.readFileSync(new URL('../src/nextactions.js', import.meta.url), 'utf8');
  assert.ok(!na.includes("adminbadge:['.adminbadge off'"), 'static both-toggle filler gone');
});
