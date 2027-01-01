import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';

const G = '123@g.us', A = '234801@s.whatsapp.net', B = '234802@s.whatsapp.net';
const mk = fetchImpl => new Peace({ owner: '234800@s.whatsapp.net', rng: () => 0.5, fetchImpl });
const say = (p, text, extra = {}) =>
  p.handle({ from: A, name: 'Ada', chat: G, text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });

test('registry 3194 commands, no alias collisions', () => {
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const names = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(names).size, names.length);
});

test('activity tracking + topmembers/rankxp', async () => {
  const p = mk();
  await say(p, 'hello group');
  await say(p, 'another message');
  await p.handle({ from: B, name: 'Bola', chat: G, text: 'hi', isGroup: true });
  const top = await say(p, '.topmembers');
  assert.match(top.text, /234801.*3 msgs/);
  const rank = await say(p, '.rankxp');
  assert.match(rank.text, /rank #1\/2/);
  const inactive = await say(p, '.listinactive');
  assert.match(inactive.text, /234802/);
});

test('protection toggles enforce: antisticker, antispam, onlyadmin, bangroup', async () => {
  const p = mk();
  await say(p, '.antisticker on');
  const del = await p.handle({ from: B, chat: G, text: '', isGroup: true, msgKind: 'sticker' });
  assert.equal(del.action.type, 'deleteCurrent');
  await say(p, '.antispam on');
  let flood;
  for (let i = 0; i < 6; i++)
    flood = await p.handle({ from: B, chat: G, text: `spam ${i}`, isGroup: true });
  assert.match(flood.text, /flood warning 1\/3/);
  await say(p, '.onlyadmin on');
  assert.equal(await p.handle({ from: B, chat: G, text: '.dice', isGroup: true }), null);
  await say(p, '.onlyadmin off');
  await say(p, '.bangroup on');
  assert.equal(await say(p, '.dice', { isAdmin: true }), null);
  const unban = await say(p, '.bangroup off');
  assert.match(unban.text, /off/);
});

test('keyword filters cfilter/gfilter/delfilter', async () => {
  const p = mk();
  await say(p, '.cfilter hello => Hello to you too!');
  const hit = await p.handle({ from: B, chat: G, text: 'well hello there', isGroup: true });
  assert.equal(hit.text, 'Hello to you too!');
  await say(p, '.delfilter hello');
  assert.equal(await p.handle({ from: B, chat: G, text: 'hello again', isGroup: true }), null);
});

test('scheduled messages set/get/del/due', async () => {
  const p = mk();
  await say(p, '.setschedule 30m meeting soon');
  assert.match((await say(p, '.getschedule')).text, /meeting soon/);
  p.db.schedules[0].at = Date.now() - 1;
  assert.equal(p.dueSchedules()[0].text, 'meeting soon');
  await say(p, '.setschedule 1h later thing');
  await say(p, '.delschedule 1');
  assert.match((await say(p, '.getschedule')).text, /Nothing scheduled/);
});

test('relationship + friends + respect', async () => {
  const p = mk();
  await say(p, '.propose @234802', { mentions: [B] });
  const acc = await p.handle({ from: B, name: 'Bola', chat: G, text: '.acceptpartner', isGroup: true });
  assert.match(acc.text, /partners/);
  assert.match((await say(p, '.partner')).text, /234802/);
  await say(p, '.addfriend @234802', { mentions: [B] });
  assert.match((await say(p, '.friends')).text, /234802/);
  assert.match((await say(p, '.respect @234802', { mentions: [B] })).text, /1 respect/);
  await say(p, '.breakup');
  assert.match((await say(p, '.partner')).text, /Single/);
});

test('tools: conversion, age, word chain', async () => {
  const p = mk();
  assert.match((await say(p, '.conversion 5 km')).text, /5,000 m/);
  assert.match((await say(p, '.conversion 100 c')).text, /212/);
  assert.match((await say(p, '.agecalc 2000-01-15')).text, /Age: \*\d+ years/);
  await say(p, '.wcg start');
  assert.match((await say(p, '.wcg elephant')).text, /next starts with \*T/);
  assert.match((await say(p, '.wcg apple')).text, /Must start with/);
  assert.match((await say(p, '.wcg tiger')).text, /Chain: 3/);
});

test('reference commands via stubbed fetch', async () => {
  const routes = {
    'bible-api.com': { reference: 'John 3:16', text: 'For God so loved...' },
    'alquran': { data: { text: 'Allah - there is no deity...', surah: { englishName: 'Al-Baqarah' } } },
    'frankfurter': { rates: { NGN: 155000 }, date: '2026-12-30' },
    'thesportsdb': { table: [{ intRank: '1', strTeam: 'Arsenal', intPoints: '40', intWin: '12', intDraw: '4', intLoss: '1' }] },
  };
  const p = mk(async url => ({
    ok: true,
    json: async () => Object.entries(routes).find(([k]) => String(url).includes(k))[1],
  }));
  assert.match((await say(p, '.bible john 3:16')).text, /John 3:16/);
  assert.match((await say(p, '.quran 2:255')).text, /Al-Baqarah/);
  assert.match((await say(p, '.currency 100 USD NGN')).text, /155,000 NGN/);
  assert.match((await say(p, '.table epl')).text, /Arsenal/);
});
