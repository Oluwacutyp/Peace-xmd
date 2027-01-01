import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { applyEmphasis } from '../src/groupfocus.js';
const ids = r => (r.buttons || []).map(b => b.id ?? b);

test('exactButtons replies keep exactly their doors (land card)', async () => {
  const p = new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
    fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const r = await say('.land');
  assert.deepEqual(ids(r), ['.buy yaba', '.rent', '.wallet']);
});

test('exactButtons state doors gain no profile filler; quiet slices to 2 (batch2 quiet-2 law)', async () => {
  const p = new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5 });
  const say = t => p.handle({ from: 'owner@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text: t, isGroup: true });
  await say('.worldpulse on');
  let r = await say('.worldpulse bogus');
  assert.ok(ids(r).every(id => id.startsWith('.worldpulse')), ids(r).join());
  const exact = { text: 'x', exactButtons: true,
    buttons: [{ label: 'A', id: '.a' }, { label: 'B', id: '.b' }, { label: 'C', id: '.c' }] };
  assert.deepEqual(ids(applyEmphasis(structuredClone(exact), 'galaxy')), ['.a', '.b', '.c']);
  assert.deepEqual(ids(applyEmphasis(structuredClone(exact), 'quiet')), ['.a', '.b']);
});

test('non-exact replies still surface profile doors', async () => {
  const r = applyEmphasis({ text: 'hi', buttons: [{ label: 'Menu', id: '.menu' }] }, 'galaxy');
  assert.ok(ids(r).includes('.galaxy'), ids(r).join());
  const q = applyEmphasis({ text: 'hi', buttons: [{ label: 'A', id: '.a' },
    { label: 'B', id: '.b' }, { label: 'C', id: '.c' }] }, 'quiet');
  assert.ok(ids(q).length <= 2);
});
