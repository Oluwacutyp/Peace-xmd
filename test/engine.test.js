import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Peace } from '../src/engine.js';

const seq = vals => { let i = 0; return () => vals[i++ % vals.length]; };
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, ...extra });

test('starter, wallet, deposit/withdraw, give', () => {
  const p = new Peace({ rng: seq([0.5]) });
  assert.match(say(p, '.wallet').text, /₦100,000/);
  assert.match(say(p, '.deposit 50000').text, /Bank: ₦50,000/);
  assert.match(say(p, '.withdraw all').text, /Wallet: ₦100,000/);
  // servercap29: give reads an existing operative only — b plays first.
  say(p, '.wallet', { from: 'b@s.whatsapp.net', name: 'Bee' });
  const r = say(p, '.give @b 50000', { mentions: ['b@s.whatsapp.net'] });
  assert.match(r.text, /₦50,000/);
  assert.equal(p.db.users['b@s.whatsapp.net'].wallet, 150000);
});

test('daily/work cooldowns and amounts', () => {
  const p = new Peace({ rng: seq([0]) });
  assert.match(say(p, '.daily').text, /Daily ₦110,000/);
  assert.match(say(p, '.daily').text, /⏳/);
  assert.match(say(p, '.work').text, /earned/);
  assert.match(say(p, '.work').text, /⏳/);
});

test('shop categories, buy qty, cap-fill, land rent with tax', async () => {
  const p = new Peace({ rng: seq([0.5]) });
  assert.match(say(p, '.shop').text, /weapons/);
  assert.match(say(p, '.shop weapons').text, /sarmat/);
  say(p, '.daily'); p.db.users['a@s.whatsapp.net'].wallet = 10000000;
  assert.match(say(p, '.buy vest 3').text, /3× Kevlar Vest/);
  assert.match(say(p, '.buy yaba 2').text, /2× Yaba Plot/);
  { // rent = 2 plots × ₦9,000 × economic-season rent, 10% tax to city
    const { econSeasonOf } = await import('../src/groupfocus.js');
    const gross = Math.round(18000 * econSeasonOf(p.db).rent);
    const tax = Math.round(gross * 0.1);
    const rentText = say(p, '.rent').text;
    assert.ok(rentText.includes(`Rent ₦${gross.toLocaleString()} − tax ₦${tax.toLocaleString()}`), rentText);
    assert.ok(rentText.includes(`= ₦${(gross - tax).toLocaleString()}`), rentText);
  }
  p.db.users['a@s.whatsapp.net'].wallet = 100151001599;
  assert.match(say(p, '.buy tsar 5').text, /1× Tsar/); // cap fills honestly
  assert.match(say(p, '.buy tsar 1').text, /at cap/);
});

test('hire all, trainall, hq power, clash, rob', () => {
  const p = new Peace({ rng: seq([0.99]) });
  p.db.users['a@s.whatsapp.net'] = undefined; say(p, '.wallet');
  p.db.users['a@s.whatsapp.net'].wallet = 5000000;
  assert.match(say(p, '.hire bodyguard all').text, /50\/50/);
  assert.match(say(p, '.hq').text, /ATK/);
  say(p, '.wallet', {}); p.user('b@s.whatsapp.net', 'Bola').wallet = 1000000;
  assert.match(say(p, '.clash @b', { mentions: ['b@s.whatsapp.net'] }).text, /VICTORY|DEFEAT/);
  assert.match(say(p, '.rob @b', { mentions: ['b@s.whatsapp.net'] }).text, /regrouping|calm window/); // shared regroup state: clash->rob cannot bypass
});

test('slots, math first-correct pays once, heist, tools', () => {
  const p = new Peace({ rng: seq([0, 0, 0]) });
  assert.match(say(p, '.slots 1000').text, /🎰/);
  const q = say(p, '.math').text;
  const m = q.match(/(\d+) ([+×-]) (\d+)/);
  const ans = m[2] === '+' ? +m[1] + +m[3] : m[2] === '-' ? m[1] - m[3] : m[1] * m[3];
  assert.match(say(p, `.ans ${ans}`).text, /wins ₦25,000/);
  assert.match(say(p, `.ans ${ans}`).text, /No live/);
  assert.match(say(p, '.mine').text, /need a Pickaxe/);
  say(p, '.buy pickaxe'); assert.match(say(p, '.mine').text, /Mined/);
  assert.match(say(p, '.heist').text, /Heist/);
});

test('leaderboard, profile, owner stop sticky, persistence', () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'peace-')), 'db.json');
  const p = new Peace({ file, owner: 'owner@s.whatsapp.net', rng: seq([0.5]) });
  say(p, '.daily');
  assert.match(say(p, '.leaderboard').text, /Ada/);
  assert.match(say(p, '.profile').text, /Level/);
  p.handle({ from: 'owner@s.whatsapp.net', text: '.stop' });
  assert.equal(say(p, '.daily'), null);
  p.handle({ from: 'owner@s.whatsapp.net', text: '.start' }); p.saveNow();
  const p2 = new Peace({ file });
  assert.ok(p2.db.users['a@s.whatsapp.net'].wallet > 100000);
});

test('non-commands ignored, unknown command ignored', () => {
  const p = new Peace({});
  assert.equal(say(p, 'hello there'), null);
  assert.match(say(p, '.nope')?.text || '', /did you mean|Unknown/);
});
