import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { breakthroughCardSvg, ranksCardSvg, momentCardSvg, SECT_ROBES, SECT_HUE, breakthroughArt, tierOf, titleOf, FORBES_THRESHOLD, SOVEREIGN_WORTH } from '../src/momentcard.js';

const seq = vals => { let i = 0; return () => vals[i++ % vals.length]; };
const say = (p, text, extra = {}) =>
  p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', isGroup: true, text, ...extra });
const mk = rng => { const p = new Peace({ rng }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const isSvgCard = r => r?.media?.mimetype === 'image/svg+xml' &&
  r.media.buffer.toString().startsWith('<svg') && r.media.caption === r.text;

test('breakthrough card: hooded lotus figure, robe by sect, old->new realm', () => {
  const svg = breakthroughCardSvg({ name: 'Ada', sect: 'wanderer', from: 'Body Tempering · Stage 9',
    to: 'Qi Condensation · Stage 1', qi: 220, stones: 25, level: 10, major: true });
  assert.match(svg, /BREAKTHROUGH/);
  assert.match(svg, /Body Tempering/); assert.match(svg, /Qi Condensation/);
  assert.ok(breakthroughArt().length > 100000, 'real lotus art asset embedded');
  assert.ok(svg.includes('data:image/jpeg;base64,'), 'art composited, not drawn blob');
  assert.ok(svg.includes(`hueRotate" values="${SECT_HUE.wanderer}"`));
  const blood = breakthroughCardSvg({ name: 'Ada', sect: 'blood', from: 'A', to: 'B', qi: 1, stones: 1, level: 1 });
  assert.ok(blood.includes(`hueRotate" values="${SECT_HUE.blood}"`), 'sect robe hue variant');
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(svg), 'no colour-emoji glyphs (librsvg mangles)');
});

test('ranks card: rows rendered, requester highlighted', () => {
  const svg = ranksCardSvg({ title: 'FORBES', rows: [
    { name: 'Bola', worth: 9000000, level: 12 }, { name: 'Ada', worth: 500000, level: 3, me: true }] });
  assert.match(svg, /FORBES/); assert.match(svg, /Bola/); assert.match(svg, /Ada/);
  assert.match(svg, /₦9,000,000/);
  assert.ok(svg.includes('data-me="1"'), 'requester row marked/highlighted');
});

test('moment card generic (boss/sect/clash) renders galaxy trophy', () => {
  const svg = momentCardSvg({ kicker: 'BOSS SLAIN', title: 'Ironhide Boar King', name: 'Ada',
    lines: ['Final blow · +₦500,000'], sect: 'shadow' });
  assert.match(svg, /BOSS SLAIN/); assert.match(svg, /Ironhide/);
  assert.ok(svg.includes('data:image/jpeg;base64,'), 'moment card uses real art');
});

test('.breakthrough success replies with card media + rich caption + buttons', async () => {
  const p = mk(seq([0])); // rng 0 < chance: success
  await say(p, '.galaxy');
  const u = p.user('a@s.whatsapp.net');
  u.jianghu.qi = 100159; u.jianghu.sect = 'wanderer';
  u.jianghu.promotion = { gate: 'realm', realm: 0, stage: 1 };
  const r = await say(p, '.breakthrough');
  assert.match(r.text, /BREAKTHROUGH/);
  assert.ok(isSvgCard(r), 'card media with caption fallback');
  assert.match(r.media.buffer.toString(), /Stage 2/);
  assert.ok(r.buttons.length >= 2);
});

test('.leaderboard and .forbes reply with ranks card, requester in rows', () => {
  const p = new Peace({ rng: seq([0.5]) });
  say(p, '.wallet');
  p.handle({ from: 'b@s.whatsapp.net', name: 'Bola', chat: 'g@g.us', isGroup: true, text: '.wallet' });
  p.db.users['b@s.whatsapp.net'].wallet = 900000000; p.db.users['a@s.whatsapp.net'].wallet = 600000000;
  for (const cmd of ['.leaderboard', '.forbes']) {
    const r = say(p, cmd);
    assert.match(r.text, /Bola/); assert.match(r.text, /Ada/);
    assert.ok(isSvgCard(r), cmd + ' card');
    assert.ok(r.media.buffer.toString().includes('data-me="1"'), cmd + ' highlights requester');
  }
});

test('sect join and clash victory are card moments', async () => {
  const p = mk(seq([0.99, 0]));
  const r = await say(p, '.sect join wanderer');
  assert.match(r.text, /Free Wanderer/);
  assert.ok(isSvgCard(r), 'sect join card');
  p.handle({ from: 'b@s.whatsapp.net', name: 'Bola', chat: 'g@g.us', isGroup: true, text: '.wallet' });
  p.user('b@s.whatsapp.net').createdAt = Date.now() - 72 * 3600e3;
  const c = say(p, '.clash @b', { mentions: ['b@s.whatsapp.net'] });
  if (/Victory/.test(c.text)) assert.ok(isSvgCard(c), 'clash victory card');
});

test('level milestone 10 crossed via gain flags a card moment', () => {
  const p = new Peace({ rng: seq([0.5]) });
  say(p, '.wallet');
  const u = p.db.users['a@s.whatsapp.net'];
  u.level = 9; u.xp = 8999;
  p.gain(u, 2000);
  assert.equal(u.level, 10);
  assert.equal(u._milestone, 10);
});

test('leaderboard open, Forbes $300k gate, Sovereign $1M, titles', () => {
  const p = new Peace({ rng: seq([0.5]), owner: 'a@s.whatsapp.net' });
  say(p, '.wallet');
  assert.match(say(p, '.leaderboard').text, /Ada/); // no threshold
  const f = say(p, '.forbes');
  assert.match(f.text, /No one has entered Forbes yet/);
  assert.match(f.text, /more to enter Forbes/);
  assert.equal(FORBES_THRESHOLD, 465_000_000);
  assert.match(titleOf(SOVEREIGN_WORTH), /Galaxy Sovereign/);
  assert.equal(tierOf(120_000_000), 'Lekki Big Shot');
  p.handle({ from: 'b@s.whatsapp.net', name: 'Bola', chat: 'g@g.us', isGroup: true, text: '.wallet' });
  assert.match(say(p, '.title @b The Architect', { mentions: ['b@s.whatsapp.net'] }).text, /The Architect/);
  p.db.users['b@s.whatsapp.net'].wallet = 600_000_000;
  assert.match(say(p, '.forbes').text, /The Architect/);
  assert.match(say(p, '.title @b clear', { mentions: ['b@s.whatsapp.net'] }).text, /cleared/);
});
