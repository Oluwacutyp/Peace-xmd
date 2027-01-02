import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const mk = () => new Peace({ rng: () => 0.99, owner: OWNER });
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: 'g@g.us', text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });
const as = (p, jid, text, extra = {}) => say(p, text, { from: jid, name: 'X', ...extra });
const gang = (p, id) => Object.values(p.db.gangs).find(g => g.id === id);
const botRec = p => Object.values(p.db.scopes || {}).map(s => s.users?.[BOT]).find(Boolean);

test('clan invite/promote @bot: Peace never recruited or ranked', async () => {
  const p = mk(); await say(p, '.gang create Hawks');
  const inv = await say(p, '.clan invite @b', { mentions: [BOT] });
  assert.match(inv.text, /Peace/i); assert.match(inv.text, /nothing|never|not/i);
  assert.ok(!gang(p, 'hawks').members.includes(BOT), 'bot not on roster');
  const pro = await say(p, '.clan promote @b', { mentions: [BOT] });
  assert.match(pro.text, /Peace|nothing/i);
  assert.ok(!gang(p, 'hawks').members.includes(BOT));
  // Door kept: a person still joins and promotes.
  assert.match((await say(p, '.clan invite @o', { mentions: [OTHER] })).text, /recruited/i);
  assert.match((await say(p, '.clan promote @o', { mentions: [OTHER] })).text, /promoted/i);
});

test('clan share/withdraw never pay Peace, even a legacy bot member', async () => {
  const p = mk(); await say(p, '.gang create Hawks');
  await say(p, '.clan invite @o', { mentions: [OTHER] });
  // Legacy row: bot already on roster from before the refusal.
  gang(p, 'hawks').members.push(BOT); gang(p, 'hawks').ranks[BOT] = 'operative';
  await say(p, '.clan deposit 60000');
  const share = await say(p, '.clan share 30000');
  assert.match(share.text, /split/i);
  assert.equal(botRec(p), undefined, 'no seeded bot wallet paid');
  assert.equal(gang(p, 'hawks').treasury, 30000, 'split across people only');
  const wd = await say(p, '.clan withdraw 10000 @b', { mentions: [BOT] });
  assert.match(wd.text, /Peace|nothing/i);
  assert.equal(gang(p, 'hawks').treasury, 30000, 'nothing withdrawn to bot');
  assert.equal(botRec(p), undefined);
});

test('clan raid/bunker @bot: no rival found through Peace, no guest slot burned', async () => {
  const p = mk();
  await as(p, OTHER, '.gang create Owls');
  gang(p, 'owls').members.push(BOT); gang(p, 'owls').ranks[BOT] = 'operative';
  await as(p, OTHER, '.clan deposit 90000');
  await say(p, '.gang create Hawks');
  const raid = await say(p, '.clan raid @b', { mentions: [BOT] });
  assert.match(raid.text, /Peace/i); assert.match(raid.text, /nothing/i);
  assert.equal(gang(p, 'owls').treasury, 90000, 'rival treasury untouched');
  assert.equal(gang(p, 'hawks').losses || 0, 0, 'no raid recorded');
  const bunk = await say(p, '.bunker @b', { mentions: [BOT] });
  assert.match(bunk.text, /Peace/i); assert.match(bunk.text, /nothing|never|not/i);
  assert.equal(gang(p, 'hawks').bunker.guests.length, 0, 'guest slot free');
  // Doors kept: raid by clan name and bunker a person still work.
  assert.match((await say(p, '.bunker @o', { mentions: [OTHER] })).text, /BUNKER|inside/i);
});
