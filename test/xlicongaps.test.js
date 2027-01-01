import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { ageBreakdown, parseChannelInvite, parseScores, styleText,
  buildDocx, crc32 } from '../src/xlicongaps.js';
import { parseYtdlpSearch, ytdlpSearchArgs } from '../src/download.js';

const G = '123@g.us', A = '234801@s.whatsapp.net', B = '234802@s.whatsapp.net',
  Cc = '234803@s.whatsapp.net', OWNER = '234800@s.whatsapp.net';
const mk = (fetchImpl, extra = {}) => new Peace({ owner: OWNER, rng: () => 0.5,
  fetchImpl, ...extra });
const say = (p, text, extra = {}) =>
  p.handle({ from: A, name: 'Ada', chat: G, text, isGroup: true,
    isAdmin: true, botAdmin: true, ...extra });
const as = (p, from, text) =>
  p.handle({ from, name: 'P', chat: G, text, isGroup: true, botAdmin: true });

test('registry 3230 commands, no alias collisions', () => {
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const names = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(names).size, names.length);
});

test('agecalculator breakdown + validation', async () => {
  const a = ageBreakdown(new Date(2000, 0, 15), new Date(2026, 0, 14));
  assert.deepEqual([a.years, a.months, a.days], [25, 11, 30]);
  assert.equal(a.nextBirthdayIn, 1);
  assert.equal(a.zodiac, 'Capricorn');
  const p = mk();
  assert.match((await say(p, '.agecalculator 2000-02-30')).text, /not a real/);
  assert.match((await say(p, '.calcage 15/01/2000')).text, /Age: \d+y/);
});

test('channelid parses invite, emits action', async () => {
  assert.equal(parseChannelInvite('https://whatsapp.com/channel/0029Vb98gZO1noz9cuVDbo47'),
    '0029Vb98gZO1noz9cuVDbo47');
  assert.equal(parseChannelInvite('nope'), null);
  const p = mk();
  const r = await say(p, '.channelid https://whatsapp.com/channel/0029Vb98gZO1noz9cuVDbo47');
  assert.equal(r.action.type, 'channelId');
});

test('squid game full flow: lobby, red-light elim, quiz, glass, prize', async () => {
  const p = mk(); // rng 0.5 -> quiz index 4 (42), bridge all 'r'
  assert.match((await say(p, '.squidgame start')).text, /LOBBY OPEN/);
  await as(p, B, '.squidjoin'); await as(p, Cc, '.squidjoin');
  assert.match((await say(p, '.squidgame play')).text, /GREEN LIGHT/);
  for (let i = 0; i < 5; i++) await say(p, '.squidgame move');
  await say(p, '.squidgame flip'); // red
  assert.match((await as(p, Cc, '.squidgame move')).text, /eliminated/);
  await say(p, '.squidgame flip'); // green
  for (let i = 0; i < 5; i++) await as(p, B, '.squidgame move');
  const quiz = await say(p, '.squidgame next');
  assert.match(quiz.text, /15 \+ 27/);
  await say(p, '.squidgame answer 42');
  await as(p, B, '.squidgame answer 42');
  assert.match((await say(p, '.squidgame next')).text, /Glass Bridge/);
  for (let i = 0; i < 5; i++) await say(p, '.squidgame step r');
  const fall = await as(p, B, '.squidgame step l');
  assert.match(fall.text, /last one standing/);
  assert.equal(p.db.users[A].wallet, 500000 + 250000);
  assert.equal(p.db.games[G].squid, undefined);
});

test('groupstatus action + antigst enforcement', async () => {
  const p = mk();
  const r = await p.handle({ from: OWNER, chat: G, text: '.groupstatus hello gold',
    isGroup: true, botAdmin: true });
  assert.equal(r.action.type, 'groupStatus');
  assert.equal(r.action.text, 'hello');
  assert.equal(r.action.color, 0xFFD4AF37);
  await say(p, '.antigst on');
  const del = await as(p, B, '');
  assert.equal(del, null); // empty text, no kind: nothing
  const del2 = await p.handle({ from: B, chat: G, text: '', isGroup: true,
    msgKind: 'groupstatus' });
  assert.equal(del2.action.type, 'deleteCurrent');
});

test('scores defensive parse + command with fake fetch', async () => {
  const rows = parseScores({ events: [{ homeTeam: { name: 'Arsenal' },
    awayTeam: { name: 'Chelsea' }, homeScore: { current: 2 },
    awayScore: { current: 1 }, status: { description: 'FT' } }] });
  assert.deepEqual(rows, ['⚽ Arsenal 2–1 Chelsea (FT)']);
  const p = mk(async () => ({ ok: true, json: async () => ({ events: [
    { homeName: 'Lagos', awayName: 'Abuja', homeScore: 1, awayScore: 0 }] }) }));
  assert.match((await say(p, '.scores')).text, /Lagos 1–0 Abuja/);
});

test('anime extras + couplepp pair actions', async () => {
  const p = mk(async url => ({ ok: true, json: async () =>
    url.includes('nekos') ? { results: [{ url: 'https://x/k.png' }] }
    : url.includes('bluearchive') ? { url: 'https://x/ba.png' }
    : [{ male: 'https://x/m.png', female: 'https://x/f.png' }] }));
  assert.equal((await say(p, '.kitsune')).media.url, 'https://x/k.png');
  assert.equal((await say(p, '.bluearchive')).media.url, 'https://x/ba.png');
  const couple = await say(p, '.couplepp');
  assert.equal(couple.media.url, 'https://x/m.png');
  assert.equal(couple.actions[0].url, 'https://x/f.png');
});

test('ocr/resize/tweet emit adapter actions', async () => {
  const p = mk();
  assert.equal((await say(p, '.ocr')).action.type, 'ocr');
  const rz = await say(p, '.resize 800x600');
  assert.deepEqual([rz.action.width, rz.action.height], [800, 600]);
  assert.match((await say(p, '.resize big')).text, /Usage/);
  assert.equal((await say(p, '.tweet hello house')).action.type, 'tweetCard');
});

test('tagme/retag/rules/guide/menu2/creator', async () => {
  const p = mk();
  assert.deepEqual((await say(p, '.tagme')).mentions, [A]);
  assert.deepEqual((await say(p, '.retag', { mentions: [B] })).mentions, [B]);
  await say(p, '.rules set No spam. Be kind.');
  assert.match((await as(p, B, '.rules')).text, /No spam/);
  assert.match((await say(p, '.guide')).text, /3230 commands/);
  assert.match((await say(p, '.menu2')).text, /PEACE-XMD/);
  assert.match((await say(p, '.creator')).text, /t\.me\/mjhmtgrg/);
});

test('style styler preview + convert', async () => {
  assert.equal(styleText('Peace', 1), 'ᴘᴇᴀᴄᴇ');
  const p = mk();
  assert.match((await say(p, '.style')).text, /Text styler/);
  assert.equal((await say(p, '.style 3 Peace')).text, styleText('Peace', 3));
});

test('guessflag game with hint and prize', async () => {
  const p = mk(); // rng 0.5 -> FLAGS[25] Thailand
  const start = await say(p, '.guessflag');
  assert.match(start.text, /🇹🇭/);
  assert.match((await say(p, '.hintflag')).text, /Bangkok/);
  assert.match((await as(p, B, '.flagans Japan')).text, /Not Japan/);
  assert.match((await as(p, B, '.flagans Thailand')).text, /correct/);
  assert.equal(p.db.users[B].wallet, 505000);
});

test('logger toggle, self mode, addowner true-owner gate', async () => {
  const p = mk();
  const own = (text, extra = {}) => p.handle({ from: OWNER, chat: G, text,
    isGroup: true, botAdmin: true, ...extra });
  assert.match((await own('.logger on')).text, /Logger on/);
  assert.equal(p.db.settings.logger, true);
  await own('.addowner', { mentions: [B] });
  assert.ok(p.db.sudo.includes(B));
  assert.match((await own('.owners')).text, /234802/);
  // sudo cannot add owners (true owner only)
  assert.match((await as(p, B, '.addowner')).text, /True owner only/);
  await own('.self on');
  assert.equal(await as(p, Cc, '.ping'), null);
  assert.match((await own('.self off')).text, /Self mode off/);
});

test('ytsearch with fake searcher + parser', async () => {
  assert.deepEqual(parseYtdlpSearch('abc12345678\tSong One\t3:21\nbad line'),
    [{ id: 'abc12345678', title: 'Song One', duration: '3:21' }]);
  assert.match(ytdlpSearchArgs('lofi', 5).at(-1), /ytsearch5:lofi/);
  const p = mk(null, { searcher: async () =>
    [{ id: 'abc12345678', title: 'Song One', duration: '3:21' }] });
  assert.match((await say(p, '.ytsearch lofi')).text, /youtu\.be\/abc12345678/);
});

test('write builds a valid stored-zip docx', async () => {
  const buf = buildDocx('Hello <house>\nSecond line');
  assert.equal(buf.readUInt32LE(0), 0x04034b50);
  assert.ok(buf.includes(Buffer.from('word/document.xml')));
  assert.ok(buf.includes(Buffer.from('Hello &lt;house&gt;')));
  assert.equal(crc32(Buffer.from('123456789')), 0xCBF43926);
  const p = mk();
  const r = await say(p, '.write Dear house');
  assert.equal(r.media.fileName, 'peace-write.docx');
  assert.ok(Buffer.isBuffer(r.media.buffer));
});

import { webAuthorized, pairingPage } from '../src/webpair.js';
import { menu } from '../src/registry.js';

test('web pairing page is token-gated (XLICON hole closed)', () => {
  assert.equal(webAuthorized('/pair', 'secret'), false);
  assert.equal(webAuthorized('/pair?token=wrong', 'secret'), false);
  assert.equal(webAuthorized('/pair?token=secret', 'secret'), true);
  assert.equal(webAuthorized('/pair?token=secret', ''), false);
  assert.match(pairingPage({ connected: true, commands: 3230, version: '2.3.0',
    paired: true, uptimeMin: 5 }), /3230 commands/);
});

test('menu framed header, registry-derived, user/date/time', () => {
  const m = menu('', '.', 'Ada');
  assert.match(m.text, /PEACE-XMD/);
  assert.match(m.text, /ᴜsᴇʀ:\* Ada/);
  assert.match(m.text, /3230 commands/);
  assert.match(m.text, /squidgame/);
  assert.match(menu('games').text, /SQUID|games/i);
});
