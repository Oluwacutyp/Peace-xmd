// FEE-XMD gap lane tests — protection, automation, presence/privacy, AI,
// media/search, owner/coding. No bug/spam commands.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { COMMANDS } from '../src/commands.js';
import { FEE_COMMANDS } from '../src/feegaps.js';

const OWNER = 'owner@s.whatsapp.net';
function fakeFetch(url) {
  const u = String(url);
  const json = body => Promise.resolve({ ok: true, status: 200,
    json: async () => body, text: async () => JSON.stringify(body) });
  if (u.includes('duckduckgo')) return json({ Heading: 'Lagos', AbstractText: 'Big city',
    RelatedTopics: [{ Text: 'Lagos is in Nigeria' }] });
  if (u.includes('api.github.com/search')) return json({ items: [
    { full_name: 'a/b', stargazers_count: 9, description: 'cool', html_url: 'https://github.com/a/b' }] });
  if (u.includes('api.github.com/repos')) return json({ full_name: 'a/b', stargazers_count: 9,
    forks_count: 2, description: 'cool', clone_url: 'https://github.com/a/b.git', default_branch: 'main' });
  if (u.includes('registry.npmjs')) return json({ objects: [
    { package: { name: 'left-pad', version: '1.3.0', description: 'pad' } }] });
  if (u.includes('tvmaze')) return json([{ show: { name: 'Dark', premiered: '2017-12-01',
    rating: { average: 8.7 }, genres: ['Drama'], summary: '<p>Time travel.</p>',
    image: { medium: 'https://img.example/d.jpg' } } }]);
  if (u.includes('wallhaven')) return json({ data: [{ path: 'https://img.example/w.jpg', resolution: '1920x1080' }] });
  if (u.includes('openverse')) return json({ results: [{ url: 'https://img.example/i.jpg', title: 'Cat' }] });
  if (u.includes('itunes')) return json({ results: [
    { trackName: 'Song', artistName: 'Artist', collectionName: 'Album' }] });
  if (u.includes('is.gd')) return Promise.resolve({ ok: true, status: 200,
    text: async () => 'https://is.gd/abc', json: async () => ({}) });
  if (u.includes('pollinations')) { const jpg = Buffer.concat([Buffer.from([0xff,0xd8,0xff]), Buffer.alloc(6000)]);
    return Promise.resolve({ ok: true, status: 200, arrayBuffer: async () => jpg }); }
  if (u.includes('groq')) return json({ choices: [{ message: { content: 'AI answer' } }] });
  if (u.includes('example.com')) return Promise.resolve({ ok: true, status: 200,
    text: async () => '<html><body><h1>Hello</h1><script>x()</script></body></html>',
    json: async () => ({}) });
  return Promise.resolve({ ok: false, status: 404, json: async () => ({}), text: async () => '' });
}
function makePeace() {
  return new Peace({ owner: OWNER, rng: () => 0.5, fetchImpl: fakeFetch,
    downloader: async (target, kind) => ({ title: `DL ${kind}`, url: 'https://cdn.example/m.mp4' }),
    maker: async () => Buffer.from('PNGDATA') });
}
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const ownerSay = (p, text, extra = {}) => say(p, text, { from: OWNER, ...extra });

test('fee gaps: count, no duplicates, no bug/spam commands', () => {
  assert.ok(FEE_COMMANDS.length >= 60, `only ${FEE_COMMANDS.length}`);
  const names = COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(names).size, names.length, 'duplicate name/alias');
  for (const bad of ['bug', 'crash', 'spam', 'xkill', 'killgc'])
    assert.ok(!names.includes(bad), bad);
});

test('group protection toggles + settings board', async () => {
  const p = makePeace();
  for (const n of ['antitag', 'antistatusmention', 'antidelete', 'antiedit',
    'antipromote', 'antidemote', 'antiviewonce'])
    assert.match((await say(p, `.${n} on`)).text, /on/);
  assert.match((await say(p, '.antiforeign 234')).text, /\+234/);
  assert.match((await say(p, '.setwarncount 5')).text, /5/);
  assert.match((await say(p, '.gcsettings')).text, /antitag/);
  assert.equal((await say(p, '.tagadmins hi')).action.type, 'tagadmins');
  assert.equal((await say(p, '.requests')).action.type, 'groupRequests');
  assert.equal((await say(p, '.approveall')).action.type, 'groupRequestsApprove');
  assert.equal((await say(p, '.rejectall')).action.type, 'groupRequestsReject');
  assert.equal((await say(p, '.pin')).action.type, 'pin');
  assert.equal((await say(p, '.listonline')).action.type, 'listOnline');
  assert.equal((await say(p, '.foreigners')).action.type, 'foreigners');
  assert.match((await say(p, '.setwelcome Welcome @user!')).text, /set/);
  // non-admin cannot toggle
  assert.match((await say(p, '.antitag off', { isAdmin: false })).text, /Admins only/);
});

test('antitag interceptor warns then kicks at limit', async () => {
  const p = makePeace();
  await say(p, '.antitag on'); await say(p, '.setwarncount 2');
  const mentions = Array.from({ length: 6 }, (_, i) => `u${i}@s.whatsapp.net`);
  const first = await say(p, 'hello all', { isAdmin: false, mentions });
  assert.match(first.text, /Warning 1\/2/);
  assert.equal(first.action.type, 'deleteCurrent');
  const second = await say(p, 'hello again', { isAdmin: false, mentions });
  assert.match(second.text, /kicked/);
  assert.equal(second.actions[1].op, 'remove');
  // admins exempt
  assert.equal(await say(p, 'admin tag', { isAdmin: true, mentions }), null);
});

test('antistatusmention + antiviewonce interceptors', async () => {
  const p = makePeace();
  await say(p, '.antistatusmention on'); await say(p, '.antiviewonce on');
  const a = await say(p, '', { isAdmin: false, statusMention: true });
  assert.match(a.text, /status mentions/);
  const b = await say(p, '', { isAdmin: false, msgKind: 'viewonce' });
  assert.match(b.text, /view-once/);
});

test('warn respects setwarncount', async () => {
  const p = makePeace();
  await say(p, '.setwarncount 2');
  const t = ['t@s.whatsapp.net'];
  assert.match((await say(p, '.warn @t', { mentions: t })).text, /1\/2/);
  assert.match((await say(p, '.warn @t', { mentions: t })).text, /kicked/);
  assert.match((await say(p, '.warncount @t', { mentions: t })).text, /0\/2/);
});

test('automation + presence/privacy owner toggles', async () => {
  const p = makePeace();
  for (const n of ['autoread', 'autoview', 'autolike', 'chatbotpm', 'autoai',
    'stealth', 'startmessage', 'gcevents', 'multiprefix'])
    assert.match((await ownerSay(p, `.${n} on`)).text, /on/);
  assert.match((await ownerSay(p, '.autobio Peace lives')).text, /Auto-bio/);
  assert.match((await ownerSay(p, '.autoreact 🔥')).text, /Auto-react/);
  assert.match((await ownerSay(p, '.gcpresence typing')).text, /typing/);
  assert.match((await ownerSay(p, '.settings')).text, /autoread/);
  for (const n of ['lastseen', 'online', 'mypp', 'mystatus', 'callprivacy', 'groupadd']) {
    const r = await ownerSay(p, `.${n} contacts`);
    assert.equal(r.action.type, 'privacy', n);
  }
  assert.equal((await ownerSay(p, '.privacy')).action.type, 'privacyShow');
  // non-owner blocked
  assert.match((await say(p, '.autoread off')).text, /Owner only/);
});

test('chatbotpm + autoai reply via AI brain, silent without key', async () => {
  const p = makePeace();
  await ownerSay(p, '.chatbotpm on');
  delete process.env.GROQ_API_KEY;
  assert.equal(await p.handle({ from: 'a@s.whatsapp.net', chat: 'a@s.whatsapp.net',
    text: 'hello bot', isGroup: false }), null);
  process.env.GROQ_API_KEY = 'test-key';
  try {
    const dm = await p.handle({ from: 'a@s.whatsapp.net', chat: 'a@s.whatsapp.net',
      text: 'hello bot', isGroup: false });
    assert.match(dm.text, /AI answer/);
    await ownerSay(p, '.autoai on');
    const grp = await say(p, '@123 what is up', { isAdmin: false,
      mentions: ['123@s.whatsapp.net'], botJid: '123@s.whatsapp.net' });
    assert.match(grp.text, /AI answer/);
  } finally { delete process.env.GROQ_API_KEY; }
});

test('AI commands: imagine/vision/transcribe/code/gemini honest', async () => {
  const p = makePeace();
  const img = await say(p, '.imagine a gold city');
  assert.equal(img.media.type, 'image');
  assert.ok(Buffer.isBuffer(img.media.buffer) && img.media.buffer.length > 5000, 'real image bytes attached');
  assert.equal((await say(p, '.vision what is this')).action.type, 'vision');
  assert.equal((await say(p, '.transcribe')).action.type, 'transcribe');
  assert.equal((await say(p, '.hdimage')).action.type, 'enhance');
  delete process.env.GROQ_API_KEY; delete process.env.GEMINI_API_KEY;
  assert.match((await say(p, '.aicode sort a list')).text, /AI is resting/);
  assert.match((await say(p, '.gemini hi')).text, /AI is resting/);
  process.env.GROQ_API_KEY = 'test-key';
  try {
    assert.match((await say(p, '.aicode sort a list')).text, /AI answer/);
    assert.match((await say(p, '.codegen todo app')).text, /AI answer/);
  } finally { delete process.env.GROQ_API_KEY; }
});

test('search/media commands via fetch', async () => {
  const p = makePeace();
  assert.match((await say(p, '.google Lagos')).text, /Big city/);
  assert.match((await say(p, '.github peace')).text, /a\/b/);
  assert.match((await say(p, '.npm left-pad')).text, /left-pad/);
  assert.match((await say(p, '.movie Dark')).media.caption, /Dark/);
  assert.equal((await say(p, '.wallpaper ocean')).media.type, 'image');
  assert.equal((await say(p, '.imagesearch cat')).media.type, 'image');
  assert.match((await say(p, '.songsearch hello')).text, /Song/);
  assert.equal((await say(p, '.screenshot https://example.com')).media.type, 'image');
  assert.match((await say(p, '.shorten https://example.com/long')).text, /is\.gd/);
  assert.match((await say(p, '.fetchurl https://example.com')).text, /Hello/);
  assert.match((await say(p, '.fetchurl http://127.0.0.1/admin')).text, /public/);
  assert.match((await say(p, '.gitclone a/b')).text, /git clone/);
  for (const n of ['spotify', 'soundcloud', 'bilibili', 'threadsdl', 'alldl']) {
    const r = await say(p, `.${n} https://example.com/x`);
    assert.ok(r.media, n);
  }
});

test('owner/sudo/coding: sudo power, true-owner gates, runners', async () => {
  const p = makePeace();
  const sudo = 'sudo@s.whatsapp.net';
  assert.match((await ownerSay(p, '.addsudo @s', { mentions: [sudo] })).text, /sudo/);
  assert.match((await say(p, '.autoread on', { from: sudo })).text, /on/);
  assert.match((await say(p, '.eval 1+1', { from: sudo })).text, /True owner only/);
  assert.match((await say(p, '.addsudo @x', { from: sudo, mentions: ['x@s.whatsapp.net'] })).text,
    /True owner only/);
  assert.match((await ownerSay(p, '.sudolist')).text, /sudo/);
  assert.match((await ownerSay(p, '.delsudo @s', { mentions: [sudo] })).text, /removed/);
  assert.match((await ownerSay(p, '.runjs console.log(2+3)')).text, /5/);
  assert.match((await ownerSay(p, '.runpy print(2+3)')).text, /5/);
  assert.match((await ownerSay(p, '.eval Object.keys(db.users).length')).text, /▶️/);
  assert.match((await ownerSay(p, '.shell echo peace')).text, /peace/);
  assert.match((await say(p, '.getcmd antitag')).text, /antitag/);
  assert.ok((await say(p, '.carbon const x=1')).media);
  assert.match((await say(p, '.encrypt alert(1)')).text, /base64/);
  assert.match((await ownerSay(p, '.allvar')).text, /autoread/);
  assert.match((await ownerSay(p, '.setvar autoread false')).text, /false/);
  assert.match((await ownerSay(p, '.getvar autoread')).text, /false/);
  assert.equal((await ownerSay(p, '.leavegc')).action.type, 'leaveGroup');
  assert.equal((await ownerSay(p, '.joingc https://chat.whatsapp.com/ABC123')).action.code, 'ABC123');
  assert.equal((await ownerSay(p, '.blocklist')).action.type, 'blocklist');
  assert.equal((await ownerSay(p, '.fullpp')).action.type, 'fullpp');
  assert.equal((await ownerSay(p, '.save')).action.type, 'saveMedia');
  assert.equal((await ownerSay(p, '.cleartmp')).action.type, 'clearTmp');
  assert.match((await say(p, '.alive')).text, /alive/);
  assert.match((await say(p, '.device')).text, /Node/);
});
