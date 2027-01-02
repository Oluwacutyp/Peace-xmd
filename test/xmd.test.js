import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS, CATEGORIES, menu } from '../src/registry.js';
import { COMMANDS } from '../src/commands.js';
import { ytdlpArgs, parseYtdlp } from '../src/download.js';
import { makerArgs } from '../src/maker.js';

const OWNER = 'owner@s.whatsapp.net';
function fakeFetch(url) {
  const u = String(url);
  const json = body => Promise.resolve({ ok: true, status: 200, json: async () => body });
  if (u.includes('waifu.pics')) return json({ url: 'https://img.example/x.jpg' });
  if (u.includes('jikan')) return json({ data: [{ title: 'Naruto', name: 'Naruto Uzumaki',
    year: 2002, score: 8.4, episodes: 220, chapters: 700, status: 'Finished',
    synopsis: 'Ninja story', about: 'Hokage', images: { jpg: { image_url: 'https://img.example/n.jpg' } } }] });
  if (u.includes('jokeapi')) return json({ setup: 'Why?', delivery: 'Because.' });
  if (u.includes('quotable')) return json({ content: 'Stay hungry', author: 'Jobs' });
  if (u.includes('adviceslip')) return json({ slip: { advice: 'Be kind' } });
  if (u.includes('wttr')) return json({ current_condition: [{ temp_C: '30', humidity: '70',
    windspeedKmph: '12', weatherDesc: [{ value: 'Sunny' }] }] });
  if (u.includes('wikipedia')) return json({ title: 'Lagos', extract: 'Big city' });
  if (u.includes('dictionaryapi')) return json([{ word: 'peace', meanings: [{ partOfSpeech: 'noun',
    definitions: [{ definition: 'freedom from disturbance' }] }] }]);
  if (u.includes('mymemory')) return json({ responseData: { translatedText: 'Bawo' } });
  if (u.includes('lrclib')) return json([{ trackName: 'Song', artistName: 'Artist', plainLyrics: 'la la' }]);
  if (u.includes('coingecko')) return json({ bitcoin: { usd: 100000, ngn: 150000000, usd_24h_change: 2.5 } });
  if (u.includes('algolia')) return json({ hits: [{ title: 'Big news' }] });
  if (u.includes('groq')) return json({ choices: [{ message: { content: 'AI answer' } }] });
  return Promise.resolve({ ok: false, status: 404, json: async () => ({}) });
}
function makePeace() {
  let i = 0; const seq = [0.1, 0.5, 0.9, 0.3, 0.7];
  return new Peace({ owner: OWNER, rng: () => seq[i++ % seq.length], fetchImpl: fakeFetch,
    downloader: async (target, kind) => ({ title: `DL ${kind}`, url: 'https://cdn.example/media.mp4', duration: '3:00' }),
    maker: async () => Buffer.from('PNGDATA') });
}
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const ownerSay = (p, text, extra = {}) => say(p, text, { from: OWNER, ...extra });

test('registry: menu derived, every category present, count real', async () => {
  assert.ok(ALL_COMMANDS.length >= 140, `only ${ALL_COMMANDS.length}`);
  for (const c of ['economy','games','fun','anime','reactions','downloaders','makers','search','tools','group','owner'])
    assert.ok(CATEGORIES.includes(c), c);
  const p = makePeace();
  const m = await say(p, '.menu all'); // galaxy caption menu is doors; all = full registry
  for (const c of ALL_COMMANDS) assert.ok(m.text.includes(`.${c.name}`), `menu missing ${c.name}`);
  assert.match((await say(p, '.menu games')).text, /ttt/);
  assert.equal(menu('nope').text.includes('PEACE-XMD'), true);
  // no duplicate names/aliases
  const seen = new Set();
  for (const c of COMMANDS) for (const n of [c.name, ...c.aliases]) {
    assert.ok(!seen.has(n), `duplicate ${n}`); seen.add(n);
  }
});

test('games all functional', async () => {
  const p = makePeace();
  for (const t of ['.dice', '.coinflip', '.rps rock', '.truth', '.dare', '.wyr',
    '.8ball will I win?', '.ship Ada Bola', '.rate pizza', '.iq'])
    assert.ok((await say(p, t)).text.length > 2, t);
  assert.match((await say(p, '.guess')).text, /1–100/);
  assert.match((await say(p, '.guess 50')).text, /Higher|Lower|Correct/);
  assert.match((await say(p, '.ttt')).text, /Your move/);
  assert.match((await say(p, '.ttt 5')).text, /move|win|Draw/);
  assert.match((await say(p, '.hangman')).text, /Hangman/);
  assert.match((await say(p, '.hangman e')).text, /wrong|win/);
  assert.match((await say(p, '.trivia')).text, /[Aa]nswer/);
  assert.match((await say(p, '.trivia b')).text, /Correct|Wrong/);
  assert.match((await say(p, '.scramble')).text, /Unscramble/);
  assert.match((await say(p, '.scramble zzzzz')).text, /Not it|Correct/);
});

test('fun/anime/reactions/search via fetch', async () => {
  const p = makePeace();
  assert.match((await say(p, '.joke')).text, /Because/);
  assert.ok((await say(p, '.fact')).text);
  assert.match((await say(p, '.quote')).text, /Stay hungry/);
  assert.match((await say(p, '.advice')).text, /Be kind/);
  assert.ok((await say(p, '.pickup')).text);
  assert.ok((await say(p, '.roast @b', { mentions: ['b@s.whatsapp.net'] })).text);
  assert.ok((await say(p, '.compliment @b', { mentions: ['b@s.whatsapp.net'] })).text);
  for (const t of ['.waifu', '.neko', '.husbando', '.hug @b', '.kiss @b', '.slap @b', '.dance']) {
    const r = await say(p, t, { mentions: ['b@s.whatsapp.net'] });
    assert.equal(r.media.type, 'image', t);
  }
  assert.match((await say(p, '.anime naruto')).media.caption, /Naruto/);
  assert.match((await say(p, '.manga naruto')).media.caption, /Naruto/);
  assert.match((await say(p, '.character naruto')).media.caption, /Naruto/);
  assert.match((await say(p, '.weather Lagos')).text, /30°C/);
  assert.match((await say(p, '.wiki Lagos')).text, /Big city/);
  assert.match((await say(p, '.define peace')).text, /freedom/);
  assert.match((await say(p, '.translate yo hello')).text, /Bawo/);
  assert.match((await say(p, '.lyrics artist song')).text, /la la/);
  assert.match((await say(p, '.crypto bitcoin')).text, /\$100,000/);
  assert.match((await say(p, '.news')).text, /Big news/);
  process.env.GROQ_API_KEY = 'test';
  assert.match((await say(p, '.ai hello')).text, /AI answer/);
  delete process.env.GROQ_API_KEY;
  assert.match((await say(p, '.ai hello')).text, /AI is resting/);
});

test('downloaders + makers', async () => {
  const p = makePeace();
  assert.equal((await say(p, '.play lofi beats')).media.type, 'audio');
  assert.equal((await say(p, '.video https://youtu.be/x')).media.type, 'video');
  for (const t of ['.tiktok https://tiktok.com/x', '.instagram https://instagram.com/x',
    '.facebook https://facebook.com/x', '.twitter https://x.com/x', '.download https://example.com/v'])
    assert.equal((await say(p, t)).media.type, 'video', t);
  assert.match((await say(p, '.tiktok notaurl')).text, /Usage/);
  assert.equal((await say(p, '.sticker')).action.type, 'sticker');
  assert.equal((await say(p, '.toimg')).action.type, 'toimg');
  assert.equal((await say(p, '.viewonce')).action.type, 'viewonce');
  for (const t of ['.logo Peace', '.quotemaker hi', '.meme lol', '.attp hello'])
    assert.equal((await say(p, t)).media.buffer.toString(), 'PNGDATA', t);
  assert.match((await say(p, '.qr https://example.com')).media.url, /qrserver/);
  assert.ok((await say(p, '.fancy peace')).text.length > 5);
  assert.equal((await say(p, '.tts hello')).media.ptt, true);
  // yt-dlp arg/parse shapes
  assert.ok(ytdlpArgs('ytsearch1:x', 'audio').includes('bestaudio[ext=m4a]/bestaudio/best'));
  assert.equal(parseYtdlp('Title\thttps://cdn/x.mp4\t3:00').title, 'Title');
  assert.throws(() => parseYtdlp('nope'));
  assert.ok(makerArgs('hi', 'logo').join(' ').includes('drawtext'));
});

test('tools, notes, reminders, afk', async () => {
  const p = makePeace();
  assert.match((await say(p, '.calc 2+3*4')).text, /14/);
  assert.equal((await say(p, '.b64 hi')).text, 'aGk=');
  assert.equal((await say(p, '.unb64 aGk=')).text, 'hi');
  assert.equal((await say(p, '.hash hi')).text.length, 64);
  assert.match((await say(p, '.uuid')).text, /-/);
  assert.match((await say(p, '.password 20')).text, /🔐/);
  assert.match((await say(p, '.time')).text, /WAT/);
  assert.match((await say(p, '.runtime')).text, /Uptime/);
  assert.match((await say(p, '.owner')).text, /peacethefirst/);
  assert.match((await say(p, '.repo')).text, /Peace-xmd/);
  assert.match((await say(p, '.setnote rules Be kind')).text, /saved/);
  assert.match((await say(p, '.getnote rules')).text, /Be kind/);
  assert.match((await say(p, '.notes')).text, /rules/);
  assert.match((await say(p, '.delnote rules')).text, /deleted/);
  assert.match((await say(p, '.remind 1s stretch')).text, /Reminder/);
  p.db.reminders[0].at = Date.now() - 1;
  assert.equal(p.dueReminders().length, 1);
  assert.match((await say(p, '.afk sleeping')).text, /AFK/);
  const hit = await say(p, 'hello @a', { from: 'b@s.whatsapp.net', mentions: ['a@s.whatsapp.net'] });
  assert.match(hit.text, /AFK/);
});

test('group admin actions + gates + antilink enforcement', async () => {
  const p = makePeace();
  assert.equal((await say(p, '.tagall hi')).action.type, 'tagall');
  assert.equal((await say(p, '.hidetag hi')).action.type, 'hidetag');
  for (const [t, op] of [['.kick @b','remove'],['.add 2348000000000','add'],
    ['.promote @b','promote'],['.demote @b','demote']]) {
    const r = await say(p, t, { mentions: ['b@s.whatsapp.net'] });
    assert.equal(r.action.op, op, t);
  }
  assert.equal((await say(p, '.mute')).action.setting, 'announcement');
  assert.equal((await say(p, '.unmute')).action.setting, 'not_announcement');
  assert.equal((await say(p, '.lock')).action.setting, 'locked');
  assert.equal((await say(p, '.unlock')).action.setting, 'unlocked');
  assert.equal((await say(p, '.setname New Name')).action.value, 'New Name');
  assert.equal((await say(p, '.setdesc hello')).action.type, 'groupDescription');
  assert.equal((await say(p, '.grouplink')).action.type, 'groupLink');
  assert.equal((await say(p, '.revoke')).action.type, 'groupRevoke');
  assert.equal((await say(p, '.delete')).action.type, 'deleteQuoted');
  assert.match((await say(p, '.warn @b', { mentions: ['b@s.whatsapp.net'] })).text, /1\/3/);
  assert.match((await say(p, '.warnings @b', { mentions: ['b@s.whatsapp.net'] })).text, /1\/3/);
  await say(p, '.warn @b', { mentions: ['b@s.whatsapp.net'] });
  const third = await say(p, '.warn @b', { mentions: ['b@s.whatsapp.net'] });
  assert.equal(third.action.op, 'remove');
  assert.match((await say(p, '.resetwarn @b', { mentions: ['b@s.whatsapp.net'] })).text, /cleared/);
  for (const t of ['antilink', 'antibadword', 'welcome', 'goodbye'])
    assert.match((await say(p, `.${t} on`)).text, /on/);
  const linkHit = await say(p, 'join https://chat.whatsapp.com/abc',
    { from: 'c@s.whatsapp.net', isAdmin: false });
  assert.equal(linkHit.action.type, 'deleteCurrent');
  assert.equal((await say(p, '.poll Best? | A | B')).action.type, 'poll');
  assert.equal((await say(p, '.groupinfo')).action.type, 'groupInfo');
  assert.equal((await say(p, '.admins')).action.type, 'groupAdmins');
  // gates
  assert.match((await say(p, '.kick @b', { isAdmin: false, mentions: ['b@s.whatsapp.net'] })).text, /Admins only/);
  assert.match((await say(p, '.kick @b', { botAdmin: false, mentions: ['b@s.whatsapp.net'] })).text, /admin first/);
  assert.match((await say(p, '.tagall', { isGroup: false, chat: 'a@s.whatsapp.net' })).text, /Group only/);
});

test('owner tools, mode, ban, prefix', async () => {
  const p = makePeace();
  assert.match((await say(p, '.mode self')).text, /Owner only/);
  await say(p, '.wallet', { from: 'b@s.whatsapp.net', name: 'Bee' }); // servercap31: owner money doors need an existing player
  assert.match((await ownerSay(p, '.addmoney @b 5000', { mentions: ['b@s.whatsapp.net'] })).text, /5,000/);
  assert.match((await ownerSay(p, '.takemoney @b 1000', { mentions: ['b@s.whatsapp.net'] })).text, /1,000/);
  assert.match((await ownerSay(p, '.ban @b', { mentions: ['b@s.whatsapp.net'] })).text, /banned from this group/);
  assert.match((await say(p, '.ping', { from: 'b@s.whatsapp.net', isAdmin: false })).text, /banned from this group/);
  assert.match((await ownerSay(p, '.unban @b', { mentions: ['b@s.whatsapp.net'] })).text, /unbanned/);
  assert.match((await ownerSay(p, '.anticall on')).text, /on/);
  assert.equal((await ownerSay(p, '.broadcast hello all')).action.type, 'broadcast');
  assert.equal((await ownerSay(p, '.block @b', { mentions: ['b@s.whatsapp.net'] })).action.op, 'block');
  assert.equal((await ownerSay(p, '.unblock @b', { mentions: ['b@s.whatsapp.net'] })).action.op, 'unblock');
  assert.equal((await ownerSay(p, '.poststatus hello')).action.type, 'status');
  assert.equal((await ownerSay(p, '.presence typing')).action.value, 'typing');
  assert.match((await ownerSay(p, '.stats')).text, /Users/);
  assert.equal((await ownerSay(p, '.restart')).action.type, 'restart');
  assert.match((await ownerSay(p, '.mode self')).text, /self/);
  assert.equal(await say(p, '.ping'), null); // self mode: non-owner ignored
  assert.match((await ownerSay(p, '.mode public')).text, /public/);
  assert.match((await ownerSay(p, '.setprefix !')).text, /!/);
  assert.ok((await say(p, '!ping')).text);
});
