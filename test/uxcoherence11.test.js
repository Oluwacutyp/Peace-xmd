import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true });
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' }); return p; };

test('display/no-arg doors name extra arg, execute nothing', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.dice banana', '.coinflip banana', '.truth banana', '.dare banana',
    '.wyr banana', '.joke banana', '.fact banana', '.quote banana', '.advice banana',
    '.pickup banana', '.uuid banana', '.time banana', '.runtime banana', '.owner banana',
    '.repo banana', '.notes banana', '.channel banana', '.stats banana',
    '.grouplink banana', '.groupinfo banana', '.admins banana'])
    assert.match((await say(p, t)).text, /Extra|takes no argument/i, t);
  assert.match((await say(p, '.dice')).text, /rolled/);
  assert.match((await say(p, '.repo')).text, /github/);
});

test('side-effect no-arg doors: restart/stop/start/register refuse extra', async () => {
  const p = mk(); await say(p, '.wallet');
  const r = await say(p, '.restart banana');
  assert.match(r.text, /Extra|takes no argument/i); assert.ok(!r.action);
  assert.match((await say(p, '.stop banana')).text, /Extra|takes no argument/i);
  assert.ok(!p.db.stopped);
  assert.match((await say(p, '.start banana')).text, /Extra|takes no argument/i);
  assert.match((await say(p, '.register banana')).text, /Extra|takes no argument/i);
  assert.match((await say(p, '.ping banana')).text, /Extra|takes no argument/i);
  assert.match((await say(p, '.wallet banana')).text, /Extra|takes no argument/i);
  assert.match((await say(p, '.ping')).text, /alive/);
});

test('trailing token after complete display arg executes nothing', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.house 1 banana')).text, /Extra|takes no argument/i);
  assert.match((await say(p, '.password 16 banana')).text, /Extra|nothing generated/i);
  assert.match((await say(p, '.house 1')).text, /HOUSE/i);
  assert.match((await say(p, '.password 16')).text, /🔐/);
});
