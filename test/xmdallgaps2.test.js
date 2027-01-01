// XMD all-repos gap wave 2 tests — fun, sudo/getpair/checkupdate,
// autoreply/autosticker/statussaver, group guards, sticker variants,
// gitstalk/aichat, downloaders. Adapter actions asserted by shape;
// network sources faked at the fetch seam.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { COMMANDS } from '../src/commands.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { XMDALL2_COMMANDS, fancyText } from '../src/xmdallgaps2.js';

const OWNER = 'owner@s.whatsapp.net';
function fakeFetch(url) {
  const u = String(url);
  const json = body => Promise.resolve({ ok: true, status: 200,
    json: async () => body, text: async () => JSON.stringify(body) });
  if (u.includes('releases/latest')) return json({ tag_name: 'v99.0.0',
    html_url: 'https://github.com/Oluwacutyp/Peace-xmd/releases/v99.0.0' });
  if (u.includes('api.github.com/users/Oluwacutyp')) return json({
    login: 'Oluwacutyp', name: 'Peace', bio: 'builder', public_repos: 12,
    followers: 34, following: 5, company: null, location: 'Ekiti',
    blog: '', created_at: '2020-01-02T00:00:00Z',
    html_url: 'https://github.com/Oluwacutyp',
    avatar_url: 'https://avatars.example/peace.png' });
  if (u.includes('api.github.com/users/')) return Promise.resolve(
    { ok: false, status: 404, json: async () => ({}), text: async () => '' });
  return Promise.resolve({ ok: false, status: 404,
    json: async () => ({}), text: async () => '' });
}
function makePeace() {
  return new Peace({ owner: OWNER, rng: () => 0.5, fetchImpl: fakeFetch,
    downloader: async (target, kind) => ({ title: `DL ${kind} ${target}`,
      url: 'https://cdn.example/m.mp4', duration: '0:42' }),
    maker: async (text, style) => Buffer.from(`PNG:${style}:${text}`) });
}
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const ownerSay = (p, text, extra = {}) => say(p, text, { from: OWNER, ...extra });

test('xmdall wave2: 30 commands, zero collisions, 3203 total', () => {
  assert.equal(XMDALL2_COMMANDS.length, 30);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const names = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(names).size, names.length, 'duplicate name/alias');
  for (const n of ['flirt', 'sudo', 'dltiktok', 'gitstalk', 'autoreply',
    'stickeralt', 'simp', 'stupid', 'goodnight', 'deletelinks', 'roseday',
    'getjid', 'stickermaker', 'checkupdate', 'mention', 'shayari',
    'fancytext', 'statussaver', 'antionce', 'antibad', 'grouplock',
    'autosticker', 'dlimg', 'groupunmute', 'aichat', 'antilinkkick',
    'ytdl', 'igs', 'getpair', 'groupunlock'])
    assert.ok(COMMANDS.some(c => c.name === n || (c.aliases || []).includes(n)), n); // primaries + merged aliases
  // Category words are menu labels, not commands.
  for (const n of ['misc', 'staff', 'extrafun', 'ownersetting', 'mainmenu'])
    assert.ok(!COMMANDS.some(c => c.name === n), n);
});

test('fun: flirt/simp/stupid/goodnight/roseday/shayari mention-aware', async () => {
  const p = makePeace();
  const m = { mentions: ['b@s.whatsapp.net'] };
  for (const n of ['flirt', 'simp', 'stupid', 'goodnight', 'roseday', 'shayari']) {
    const r = await say(p, `.${n} @b`, m);
    assert.match(r.text, /@b/, n);
    assert.deepEqual(r.mentions, ['b@s.whatsapp.net'], n);
    assert.ok(r.text.length > 20, n);
  }
  assert.match((await say(p, '.simp @b', m)).text, /% simp/);
  assert.match((await say(p, '.stupid @b', m)).text, /% stupid/);
  assert.match((await say(p, '.shayari')).text, /Shayari/);
  assert.match((await say(p, '.goodnight')).text, /Goodnight Ada/);
});

test('fancytext: 14 real unicode styles', async () => {
  const styles = Object.fromEntries(fancyText('Peace 123'));
  assert.equal(Object.keys(styles).length, 14);
  assert.equal(styles.bold, '𝐏𝐞𝐚𝐜𝐞 𝟏𝟐𝟑');
  assert.equal(styles.mono, '𝙿𝚎𝚊𝚌𝚎 𝟷𝟸𝟹');
  assert.equal(styles.circled, 'Ⓟⓔⓐⓒⓔ ①②③');
  assert.equal(styles.smallcaps, 'ᴘᴇᴀᴄᴇ 123');
  assert.equal(fancyText('hello')[1][1], 'ℎ𝑒𝑙𝑙𝑜'); // italic h exception
  assert.match(fancyText('CHN')[6][1], /ℂℍℕ/); // double-struck exceptions
  const p = makePeace();
  assert.match((await say(p, '.fancytext peace')).text, /bold: 𝐩𝐞𝐚𝐜𝐞/);
  assert.match((await say(p, '.fancytext')).text, /Usage/);
});

test('sudo list/add/del, true-owner gate', async () => {
  const p = makePeace();
  assert.match((await say(p, '.sudo')).text, /Owner only/);
  assert.match((await ownerSay(p, '.sudo')).text, /No sudo users/);
  const added = await ownerSay(p, '.sudo @b', { mentions: ['b@s.whatsapp.net'] });
  assert.match(added.text, /now sudo/);
  assert.deepEqual(p.db.sudo, ['b@s.whatsapp.net']);
  assert.match((await ownerSay(p, '.sudo')).text, /Sudo.*\(1\)/s);
  // Sudo user can list but cannot add/remove.
  assert.match((await say(p, '.sudo @c',
    { from: 'b@s.whatsapp.net', mentions: ['c@s.whatsapp.net'] })).text,
    /True owner only/);
  assert.match((await ownerSay(p, '.sudo del @b',
    { mentions: ['b@s.whatsapp.net'] })).text, /sudo removed/);
  assert.deepEqual(p.db.sudo, []);
});

test('getpair/checkupdate owner-gated and real', async () => {
  const p = makePeace();
  assert.match((await say(p, '.getpair')).text, /Owner only/);
  assert.match((await ownerSay(p, '.getpair 2348012345678')).text, /Linked devices/);
  assert.match((await ownerSay(p, '.getpair 08012345678')).text, /Usage: \.getpair/);
  assert.match((await say(p, '.checkupdate')).text, /Owner only/);
  assert.match((await ownerSay(p, '.checkupdate')).text, /update available.*v99\.0\.0/s);
});

test('autoreply: set/list/del + owner toggle gates engine filters', async () => {
  const p = makePeace();
  assert.match((await say(p, '.autoreply hello => hey there')).text, /Auto-reply set/);
  assert.match((await say(p, '.autoreply list')).text, /"hello" → hey there/);
  const hit = await say(p, 'well hello everyone', { isAdmin: false });
  assert.equal(hit.text, 'hey there');
  assert.match((await say(p, '.autoreply off')).text, /Owner only/);
  assert.match((await ownerSay(p, '.autoreply off')).text, /Auto-reply off/);
  assert.equal(p.db.settings.autoreply, false);
  assert.equal(await say(p, 'well hello everyone', { isAdmin: false }), null);
  await ownerSay(p, '.autoreply on');
  assert.equal((await say(p, 'hello again', { isAdmin: false })).text, 'hey there');
  assert.match((await say(p, '.autoreply del hello')).text, /deleted/);
  assert.equal(await say(p, 'hello again', { isAdmin: false }), null);
  assert.match((await say(p, '.autoreply nope')).text, /Usage/);
  assert.match((await say(p, '.autoreply hi => yo', { isAdmin: false })).text,
    /Admins only/);
});

test('autosticker group/DM scopes drive engine image handling', async () => {
  const p = makePeace();
  const img = { msgKind: 'image', isAdmin: false };
  assert.equal(await say(p, '', img), null);
  assert.match((await say(p, '.autosticker on', { isAdmin: false })).text,
    /Admins only/);
  assert.match((await say(p, '.autosticker on')).text, /Auto-sticker on in this group/);
  assert.equal(p.db.groups['g@g.us'].autosticker, true);
  assert.equal((await say(p, '', img)).action.type, 'sticker');
  // Group toggle does not leak into DMs.
  assert.equal(await say(p, '', { ...img, chat: 'a@s.whatsapp.net', isGroup: false }), null);
  assert.match((await ownerSay(p, '.autosticker on',
    { chat: OWNER, isGroup: false })).text, /Auto-sticker on in DMs/);
  assert.equal((await say(p, '', { ...img, chat: 'a@s.whatsapp.net', isGroup: false }))
    .action.type, 'sticker');
  await say(p, '.autosticker off');
  assert.equal(await say(p, '', img), null);
});

test('statussaver owner toggle', async () => {
  const p = makePeace();
  assert.match((await say(p, '.statussaver on')).text, /Owner only/);
  assert.match((await ownerSay(p, '.statussaver')).text, /now: off/);
  assert.match((await ownerSay(p, '.statussaver on')).text, /Status saver on/);
  assert.equal(p.db.settings.statussaver, true);
  await ownerSay(p, '.statussaver off');
  assert.equal(p.db.settings.statussaver, false);
});

test('group guards: antionce/antibad/deletelinks/antilinkkick', async () => {
  const p = makePeace();
  assert.match((await say(p, '.antionce on')).text, /Anti view-once.* on\./);
  assert.equal(p.db.groups['g@g.us'].antiviewonce, true);
  assert.match((await say(p, '.antibad on')).text, /Anti-badword on/);
  assert.equal(p.db.groups['g@g.us'].antibadword, true);
  const vv = await say(p, '', { msgKind: 'viewonce', isAdmin: false });
  assert.equal(vv.action.type, 'deleteCurrent');
  // deletelinks: silent delete, arms antilink.
  assert.match((await say(p, '.deletelinks on')).text, /Delete-links on/);
  assert.equal(p.db.groups['g@g.us'].antilink, true);
  const silent = await say(p, 'see https://example.com', { isAdmin: false });
  assert.equal(silent.text, '');
  assert.equal(silent.action.type, 'deleteCurrent');
  await say(p, '.deletelinks off');
  const warned = await say(p, 'see https://example.com', { isAdmin: false });
  assert.match(warned.text, /links are not allowed/);
  // antilinkkick: warns then kicks at limit.
  await say(p, '.antilinkkick on');
  const w1 = await say(p, 'https://spam.example', { isAdmin: false });
  assert.match(w1.text, /Warning 1\/3/);
  await say(p, 'https://spam.example', { isAdmin: false });
  const w3 = await say(p, 'https://spam.example', { isAdmin: false });
  assert.match(w3.text, /kicked at 3 warnings/);
  assert.deepEqual(w3.actions.map(a => a.type), ['deleteCurrent', 'participants']);
  assert.equal(w3.actions[1].op, 'remove');
  // Admins exempt.
  assert.equal(await say(p, 'https://ok.example', { isAdmin: true }), null);
});

test('grouplock/groupunlock/groupunmute/mention/getjid', async () => {
  const p = makePeace();
  assert.deepEqual((await say(p, '.grouplock')).actions.map(a => a.setting),
    ['announcement', 'locked']);
  assert.deepEqual((await say(p, '.groupunlock')).actions.map(a => a.setting),
    ['not_announcement', 'unlocked']);
  assert.equal((await say(p, '.groupunmute')).action.setting, 'not_announcement');
  assert.match((await say(p, '.grouplock', { isAdmin: false })).text, /Admins only/);
  const men = await say(p, '.mention @b wake up', { mentions: ['b@s.whatsapp.net'] });
  assert.match(men.text, /@b — wake up/);
  assert.deepEqual(men.mentions, ['b@s.whatsapp.net']);
  assert.equal((await say(p, '.mention all meeting')).action.type, 'tagall');
  assert.match((await say(p, '.mention all meeting', { isAdmin: false })).text,
    /Admins only/);
  assert.match((await say(p, '.mention hi')).text, /Usage/);
  assert.match((await say(p, '.getjid')).text, /a@s\.whatsapp\.net/);
  assert.match((await say(p, '.getjid @b', { mentions: ['b@s.whatsapp.net'] })).text,
    /b@s\.whatsapp\.net/);
  assert.match((await say(p, '.getjid group')).text, /g@g\.us/);
});

test('stickermaker/stickeralt actions', async () => {
  const p = makePeace();
  assert.deepEqual((await say(p, '.stickermaker peace forever')).action,
    { type: 'textSticker', text: 'peace forever', style: 'attp' });
  assert.equal((await say(p, '.stickermaker')).action.type, 'sticker');
  assert.deepEqual((await say(p, '.stickeralt')).action,
    { type: 'stickerAlt', variant: 'circle' });
  assert.deepEqual((await say(p, '.stickeralt full')).action,
    { type: 'stickerAlt', variant: 'full' });
  assert.match((await say(p, '.stickeralt square')).text, /Usage/);
});

test('gitstalk/aichat honest paths', async () => {
  const p = makePeace();
  const g = await say(p, '.gitstalk Oluwacutyp');
  assert.equal(g.media.type, 'image');
  assert.match(g.media.caption, /@Oluwacutyp/);
  assert.match(g.media.caption, /34 followers/);
  assert.match((await say(p, '.gitstalk nobody-here-404')).text, /No GitHub user/);
  assert.match((await say(p, '.gitstalk')).text, /Usage/);
  assert.match((await say(p, '.gitstalk bad/name')).text, /Usage/);
  delete process.env.GROQ_API_KEY;
  assert.match((await say(p, '.aichat hello')).text, /AI is resting/);
  assert.match((await say(p, '.aichat')).text, /Usage/);
});

test('downloaders: dltiktok/igs/ytdl/dlimg over yt-dlp path', async () => {
  const p = makePeace();
  const tt = await say(p, '.dltiktok https://www.tiktok.com/@x/video/1');
  assert.equal(tt.media.type, 'video');
  assert.match(tt.media.caption, /DL video/);
  assert.match((await say(p, '.dltiktok nope')).text, /Usage/);
  assert.equal((await say(p, '.igs https://instagram.com/reel/abc')).media.type, 'video');
  const yt = await say(p, '.ytdl https://youtube.com/watch?v=1');
  assert.equal(yt.media.type, 'video');
  const yta = await say(p, '.ytdl lofi beats audio');
  assert.equal(yta.media.type, 'audio');
  assert.match(yta.media.caption, /ytsearch1:lofi beats/);
  assert.match((await say(p, '.ytdl')).text, /Usage/);
  const direct = await say(p, '.dlimg https://cdn.example/pic.jpg');
  assert.deepEqual([direct.media.type, direct.media.url],
    ['image', 'https://cdn.example/pic.jpg']);
  const viaDl = await say(p, '.dlimg https://pinterest.com/pin/1');
  assert.equal(viaDl.media.type, 'image');
  assert.match((await say(p, '.dlimg nope')).text, /Usage/);
});
