import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { CATEGORIES } from '../src/registry.js';
import { AUTOMATIONS } from '../src/auditnext.js';
import { STICKER_MANIFEST, stickerForEvent } from '../src/stickerpacks.js';
import { outcomeText } from '../src/worldcontract.js';

const mk = () => { const p = new Peace({ rng: () => 0.1,
  owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text, extra = {}) => p.handle({ from: 'u@s.whatsapp.net',
  name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });

test('browse paginates every category, list alone', async () => {
  const p = mk(); const seen = new Set();
  for (const door of ['.menu browse', '.menu browse2', '.menu browse3']) {
    const r = await say(p, door);
    assert.ok(r.list, door);
    assert.equal((r.buttons || []).length, 0); // anti-mix
    assert.ok(r.list.sections[0].rows.length <= 10);
    for (const row of r.list.sections[0].rows)
      if (row.id.startsWith('.menu ') && !row.id.includes('browse'))
        seen.add(row.id.slice(6));
  }
  assert.equal(seen.size, CATEGORIES.length);
});
test('fact query answers locally, bare fact still random', async () => {
  const p = mk();
  assert.match((await say(p, '.fact cultivation')).text, /independent tracks/);
  assert.match((await say(p, '.fact')).text, /💡/);
  assert.match((await say(p, '.aiask what is cultivation')).text,
    /independent tracks/);
});
test('ticket lifecycle moves through state machine, illegal refused', async () => {
  const p = mk();
  p.db.supportQueue = [{ id: 7, from: 'u@s.whatsapp.net', intent: 'support_bug',
    grade: 'P2', text: 'broke', status: 'open', history: [] }];
  const own = { from: 'owner@s.whatsapp.net', isOwner: true };
  assert.match((await say(p, '.ticket move 7 triaged', own)).text, /triaged/);
  assert.match((await say(p, '.ticket move 7 deployed', own)).text,
    /cannot move/);
  assert.equal(p.db.supportQueue[0].status, 'triaged');
});
test('automation registry names every automatic behaviour', () => {
  const ids = AUTOMATIONS.map(a => a.id);
  for (const id of ['autoread','autoreact','autosticker','welcome',
    'goodbye','startmessage','chatbotpm','status-view','world-pulse'])
    assert.ok(ids.includes(id), id);
  assert.ok(AUTOMATIONS.every(a => a.door && a.scope && a.key));
});
test('sticker manifest complete + event opt-in', () => {
  assert.ok(STICKER_MANIFEST.every(s => s.language && s.tone &&
    s.useCases.length && s.rights && s.safeForGroups));
  assert.equal(stickerForEvent({}, 'welcome'), null);
  assert.ok(stickerForEvent({ stickerEvents: { welcome: true } }, 'welcome'));
});
test('outcome golden shapes (snapshot)', () => {
  assert.equal(outcomeText({ title: '✅ Bought Sword', changes: ['Wallet ₦900'],
    next: ['.wallet'] }), '*✅ Bought Sword*\n• Wallet ₦900\nNext: .wallet');
  assert.match(outcomeText({ title: 'Failed', ok: false, why: 'Gate shut',
    next: ['.cultivate'] }), /Gate shut/);
});
