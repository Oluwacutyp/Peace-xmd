import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing/i;

test('realm/importpolicy: garbage never links a fake realm or sets a substituted policy', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.realm info banana', '.realm link banana', '.realm link arena banana', '.realm unlink banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.deepEqual(p.db.realmLinks, {}, t);
  }
  assert.match((await say(p, '.realm link arena')).text, /linked to \*arena\*/);
  assert.equal(p.db.realmLinks['g@g.us'], 'arena');
  assert.match((await say(p, '.realm unlink')).text, /Unlinked/);
  assert.deepEqual(p.db.realmLinks, {});
  for (const t of ['.importpolicy cap banana', '.importpolicy cap 100abc', '.importpolicy cap -5',
    '.importpolicy fresh banana', '.importpolicy approval move banana',
    '.importpolicy cap 500 move banana', '.importpolicy allowed copy extra']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(p.db.importPolicy?.['g@g.us'], undefined, t);
  }
  assert.match((await say(p, '.importpolicy cap 500 move')).text, /cap ₦500/);
  assert.deepEqual(p.db.importPolicy['g@g.us'], { mode: 'cap', transfer: 'move', cap: 500, cooldownDays: 30 });
});

test('importaccount/gcsettings: trailing token never lists, reverts or writes a setting', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.importaccount list banana', '.importaccount revert banana',
    '.importaccount from 1 banana', '.importaccount from 1 confirm banana']) {
    assert.match((await say(p, t)).text, badRe, t);
  }
  assert.match((await say(p, '.importaccount list')).text, /Import an account/);
  const before = p.db.groups['g@g.us']?.antilink;
  assert.match((await say(p, '.gcsettings antilink warn banana')).text, badRe);
  assert.equal(p.db.groups['g@g.us']?.antilink, before, 'trailing gcsettings wrote');
  assert.match((await say(p, '.gcsettings antilink warn')).text, /Anti-link \(antilink\) → \*warn\*/);
  assert.match((await say(p, '.settings antilink off banana')).text, badRe);
});
