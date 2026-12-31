// XMD all-repos gap lane tests — pair/update/env, toggles, vcf, fun,
// makers, downloaders, tempmail. Adapter actions asserted by shape;
// network sources faked at the fetch seam.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { COMMANDS } from '../src/commands.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { XMDALL_COMMANDS, buildVcf } from '../src/xmdallgaps.js';

const OWNER = 'owner@s.whatsapp.net';
function fakeFetch(url, opts = {}) {
  const u = String(url);
  const json = body => Promise.resolve({ ok: true, status: 200,
    json: async () => body, text: async () => JSON.stringify(body) });
  if (u.includes('releases/latest')) return json({ tag_name: 'v99.0.0',
    html_url: 'https://github.com/Oluwacutyp/Peace-xmd/releases/v99.0.0' });
  if (u.includes('openverse')) return json({ results: [
    { url: 'https://img.example/cat.jpg', title: 'Cat' }] });
  if (u.includes('aptoide')) return json({ datalist: { list: [
    { name: 'WhatsApp Messenger', package: 'com.whatsapp',
      file: { vername: '2.26.1', filesize: 50 * 1048576,
        path: 'https://pool.apk.aptoide.com/whatsapp.apk' } }] } });
  if (u.includes('emojik')) return Promise.resolve({ ok: true, status: 200,
    json: async () => ({}), text: async () => '' });
  if (u.includes('guerrillamail') && u.includes('get_email_address'))
    return json({ email_addr: 'abc@guerrillamailblock.com', sid_token: 'sid123' });
  if (u.includes('guerrillamail') && u.includes('check_email'))
    return json({ list: [{ mail_from: 'hi@example.com', mail_subject: 'Hello',
      mail_excerpt: 'body text' }] });
  return Promise.resolve({ ok: false, status: 404,
    json: async () => ({}), text: async () => '' });
}
function makePeace() {
  return new Peace({ owner: OWNER, rng: () => 0.5, fetchImpl: fakeFetch,
    downloader: async (target, kind) => ({ title: `DL ${kind}`, url: 'https://cdn.example/m.mp4' }),
    maker: async (text, style) => Buffer.from(`PNG:${style}:${text}`) });
}
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const ownerSay = (p, text, extra = {}) => say(p, text, { from: OWNER, ...extra });

test('xmdall gaps: 29 commands, zero name/alias collisions', () => {
  assert.equal(XMDALL_COMMANDS.length, 29);
  const names = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(names).size, names.length, 'duplicate name/alias');
  for (const n of ['pair', 'take', 'update', 'chatbot', 'img', 'tag', 'vcf', 'env',
    'getpp', 'insult', 'resetlink', 'wasted', 'imgblur', 'apk', 'textmaker',
    'removebg', 'autostatus', 'emojimix', 'tempmail', 'antivv', 'fbdl',
    'stickertelegram', 'eightball', 'clearsession', 'simage', 'gif', 'forward',
    'url', 'setpp'])
    assert.ok(COMMANDS.some(c => c.name === n || (c.aliases || []).includes(n)), n); // primaries + merged aliases
});

test('pair/update/env/clearsession are owner-gated and real', async () => {
  const p = makePeace();
  assert.match((await say(p, '.pair')).text, /Owner only/);
  assert.match((await ownerSay(p, '.pair 2348012345678')).text, /Linked devices/);
  assert.match((await ownerSay(p, '.pair 08012345678')).text, /Usage: \.pair/);
  assert.match((await ownerSay(p, '.update')).text, /update available.*v99\.0\.0/s);
  const env = await ownerSay(p, '.env');
  assert.match(env.text, /mode = "public"/);
  assert.doesNotMatch(env.text, /API_KEY|TOKEN|SECRET/);
  assert.match((await ownerSay(p, '.env groq_api_key')).text, /Variables:/);
  assert.match((await ownerSay(p, '.clearsession')).text, /Confirm/);
  assert.equal((await ownerSay(p, '.clearsession confirm')).action.type, 'clearSession');
});

test('chatbot/autostatus/antivv toggles drive existing machinery', async () => {
  const p = makePeace();
  assert.match((await ownerSay(p, '.chatbot on')).text, /Chatbot on/);
  assert.equal(p.db.settings.chatbotpm, true);
  assert.equal(p.db.settings.autoai, true);
  assert.match((await ownerSay(p, '.autostatus on')).text, /Auto-status/);
  assert.equal(p.db.settings.autostatus, true);
  assert.match((await say(p, '.antivv on')).text, /Anti view-once.* on\./);
  assert.equal(p.db.groups['g@g.us'].antiviewonce, true);
  assert.match((await say(p, '.antivv off', { isAdmin: false })).text, /Admins only/);
});

test('vcf export builds real cards, skips LID-only members', async () => {
  const { vcf, count } = buildVcf([
    { id: '2348012345678@s.whatsapp.net', name: 'Ada' },
    { id: '123456@lid', phoneNumber: '2348098765432@s.whatsapp.net' },
    { id: '999@lid' },
  ], 'Family; Group');
  assert.equal(count, 2);
  assert.match(vcf, /BEGIN:VCARD\r\nVERSION:3\.0\r\nFN:Ada/);
  assert.match(vcf, /TEL;TYPE=CELL:\+2348012345678/);
  assert.match(vcf, /waid=2348098765432/);
  assert.match(vcf, /ORG:Family\\; Group/);
  const p = makePeace();
  assert.equal((await say(p, '.vcf')).action.type, 'vcfExport');
  assert.match((await say(p, '.vcf', { isAdmin: false })).text, /Admins only/);
});

test('group/profile actions: resetlink, tag, getpp, setpp', async () => {
  const p = makePeace();
  assert.equal((await say(p, '.resetlink')).action.type, 'groupRevoke');
  const tagged = await say(p, '.tag @2348012345678 come here',
    { mentions: ['2348012345678@s.whatsapp.net'] });
  assert.match(tagged.text, /@2348012345678 — come here/);
  assert.deepEqual(tagged.mentions, ['2348012345678@s.whatsapp.net']);
  assert.match((await say(p, '.tag hello')).text, /Usage/);
  assert.deepEqual((await say(p, '.getpp', { mentions: ['b@s.whatsapp.net'] })).action,
    { type: 'getpp', target: 'b@s.whatsapp.net' });
  assert.equal((await say(p, '.getpp group')).action.target, 'g@g.us');
  assert.deepEqual((await ownerSay(p, '.setpp group')).action,
    { type: 'setpp', scope: 'group' });
  assert.match((await say(p, '.setpp')).text, /Owner only/);
});

test('fun: eightball + insult', async () => {
  const p = makePeace();
  assert.match((await say(p, '.eightball will it rain?')).text, /🎱/);
  assert.match((await say(p, '.eightball')).text, /Usage/);
  const ins = await say(p, '.insult @b', { mentions: ['b@s.whatsapp.net'] });
  assert.match(ins.text, /@b/);
  assert.deepEqual(ins.mentions, ['b@s.whatsapp.net']);
});

test('makers: take/simage/gif/effects/textmaker/emojimix/telegram', async () => {
  const p = makePeace();
  assert.equal((await say(p, '.take')).action.type, 'sticker');
  assert.equal((await say(p, '.simage')).action.type, 'toimg');
  assert.equal((await say(p, '.gif')).action.type, 'toGif');
  assert.deepEqual((await say(p, '.imgblur')).action, { type: 'imgEffect', effect: 'blur' });
  assert.deepEqual((await say(p, '.wasted')).action, { type: 'imgEffect', effect: 'wasted' });
  assert.equal((await say(p, '.removebg')).action.type, 'removebg');
  const tm = await say(p, '.textmaker meme hello world');
  assert.equal(tm.media.buffer.toString(), 'PNG:meme:hello world');
  const tm2 = await say(p, '.textmaker peace');
  assert.equal(tm2.media.buffer.toString(), 'PNG:logo:peace');
  const mix = await say(p, '.emojimix 😀😎');
  assert.equal(mix.media.type, 'image');
  assert.match(mix.media.url, /emojik\.vercel\.app/);
  assert.match((await say(p, '.emojimix 😀')).text, /Usage/);
  assert.deepEqual((await say(p, '.stickertelegram https://t.me/addstickers/MyPack 3')).action,
    { type: 'telegramSticker', pack: 'MyPack', index: 3 });
});

test('img/apk/fbdl/forward/url', async () => {
  const p = makePeace();
  const img = await say(p, '.img cat');
  assert.equal(img.media.url, 'https://img.example/cat.jpg');
  const apk = await say(p, '.apk whatsapp');
  assert.equal(apk.media.type, 'document');
  assert.equal(apk.media.fileName, 'WhatsApp_Messenger.apk');
  assert.match(apk.media.caption, /50\.0MB/);
  const fb = await say(p, '.fbdl https://facebook.com/watch?v=1');
  assert.equal(fb.media.type, 'video');
  assert.match((await say(p, '.fbdl nope')).text, /Usage/);
  assert.deepEqual((await say(p, '.forward', { mentions: ['b@s.whatsapp.net'] })).action,
    { type: 'forwardQuoted', target: 'b@s.whatsapp.net' });
  assert.equal((await say(p, '.url')).action.type, 'uploadUrl');
});

test('apk over WhatsApp ceiling returns link, not a doomed document', async () => {
  const p = new Peace({ owner: OWNER, rng: () => 0.5,
    fetchImpl: async () => ({ ok: true, status: 200, text: async () => '',
      json: async () => ({ datalist: { list: [{ name: 'Big Game',
        file: { vername: '1.0', filesize: 300 * 1048576,
          path: 'https://pool.apk.aptoide.com/big.apk' } }] } }) }) });
  const r = await say(p, '.apk big game');
  assert.equal(r.media, undefined);
  assert.match(r.text, /Too big.*big\.apk/s);
});

test('tempmail creates inbox then reads it', async () => {
  const p = makePeace();
  assert.match((await say(p, '.tempmail inbox')).text, /No temp inbox/);
  assert.match((await say(p, '.tempmail')).text, /abc@guerrillamailblock\.com/);
  const inbox = await say(p, '.tempmail inbox');
  assert.match(inbox.text, /hi@example\.com/);
  assert.match(inbox.text, /Hello/);
});
