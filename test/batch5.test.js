// Batch 5 FINAL (items 41-50): patron relationship, oriki audio,
// Yoruba tutor, egun archive, Ifa journal, media memory, creator
// studio, business storefront, AI assistant, ship-proof loop.
// Failing-first: red before the batch landed. Counter-attacks are
// the tests: buff stacking, offering mint, audio flood, quiz farm,
// egun leak, fate claims, vault resurrect/consent, ffmpeg queue
// flood, fake catalog ids, token burn/env leak/manipulation,
// proof auto-post/fake proof.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { ledgerAudit } from '../src/groupfocus.js';
import { indexMedia, tombstoneMedia, searchVault } from '../src/mediavault.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const B = '2348000000003@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const mk = (rng = () => 0.5) => new Peace({ owner: OWNER, rng });
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: GROUP, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });
const dm = (p, from, text, extra = {}) => p.handle(
  { from, chat: from, text, isGroup: false, isAdmin: false,
    name: 'Tester', mentions: [], ...extra });
const usr = (p, id) => p.withChatScope(GROUP, true, () => p.db.users[id]);
const rich = (p, id, amt = 50_000_000) => {
  const u = usr(p, id) || p.withChatScope(GROUP, true, () => p.user(id));
  u.wallet = amt; u.created = Date.now() - 60 * 864e5; return u;
};
const btns = r => assert.ok((r.buttons || []).length <= 3,
  `buttons <=3 got ${(r.buttons || []).length}: ${r.text?.slice(0, 80)}`);

// ── 41 Patron relationship ─────────────────────────────────────────
test('patron: bond/duty/festival/offering sink, buff capped, no stack/mint', async () => {
  const p = mk(); const a = rich(p, A);
  await say(p, A, '.orisha patron shango');
  const bond = await say(p, A, '.orisha bond'); btns(bond);
  assert.match(bond.text, /strength|weakness|obligation|festival|buff/i);
  const duty = await say(p, A, '.orisha duty'); btns(duty);
  assert.match(duty.text, /duty|obligation|today/i);
  const done = await say(p, A, '.orisha duty done'); btns(done);
  assert.match(done.text, /bond|ase|done/i);
  const done2 = await say(p, A, '.orisha duty done');
  assert.match(done2.text, /already|tomorrow|done/i);
  const fest = await say(p, A, '.orisha festival'); btns(fest);
  assert.match(fest.text, /festival/i);
  const w0 = a.wallet;
  const offer = await say(p, A, '.orisha offer 100000'); btns(offer);
  assert.match(offer.text, /offering|treasury|sink|bond/i);
  assert.equal(a.wallet, w0 - 100000, 'offering leaves wallet, never returns');
  const offer2 = await say(p, A, '.orisha offer 100000');
  assert.match(offer2.text, /already|today|tomorrow/i);
  assert.equal(a.wallet, w0 - 100000, 'second offering same day not charged');
  // buff stacking exploit: switch patrons + max points, buff stays <=5%
  const db = p.db;
  db.orisha.bond[A] = { shango: { points: 9999 }, ogun: { points: 9999 } };
  for (const id of ['ogun', 'shango', 'ogun']) {
    await say(p, A, `.orisha patron ${id}`);
    const b = await say(p, A, '.orisha bond');
    const pct = Number(/\+(\d+(?:\.\d+)?)%/.exec(b.text)?.[1] ?? 99);
    assert.ok(pct <= 5, `buff capped at 5%, got ${pct}: ${b.text.slice(0, 120)}`);
  }
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 42 Oriki audio ─────────────────────────────────────────────────
test('oriki audio: voice action + pronunciation/call-response, flood bounded', async () => {
  const p = mk(); rich(p, A);
  const call = await say(p, A, '.oriki call shango'); btns(call);
  assert.match(call.text, /call|response|Káwó/i);
  let last;
  for (let i = 0; i < 5; i++) last = await say(p, A, '.oriki audio shango');
  assert.match(last.text, /queue|limit|wait|hour|bounded/i,
    'audio queue flood refused honestly');
  const p2 = mk(); rich(p2, A);
  const one = await say(p2, A, '.oriki audio oshun'); btns(one);
  assert.equal(one.action?.type, 'orikiAudio');
  assert.match(one.text, /pronounce|meaning|voice/i);
  assert.ok(one.action.text.length > 3 && one.action.text.length <= 200);
});

// ── 43 Yoruba tutor ────────────────────────────────────────────────
test('tutor: tonal lesson/proverb/talk/quiz anti-farm/streak/correction', async () => {
  const p = mk(); rich(p, A);
  const lesson = await say(p, A, '.koyoruba'); btns(lesson);
  assert.match(lesson.text, /tone|à|á|Yorùbá/i);
  const prov = await say(p, A, '.koyoruba proverb'); btns(prov);
  assert.match(prov.text, /proverb|òwe/i);
  const talk = await say(p, A, '.koyoruba talk'); btns(talk);
  assert.match(talk.text, /Báwo|Ẹ n lẹ|conversation|greet/i);
  const q = await say(p, A, '.koyoruba quiz'); btns(q);
  assert.match(q.text, /quiz|question|answer/i);
  const opt = /([A-D])\)/.exec(q.text)?.[1];
  assert.ok(opt, 'quiz shows options');
  // farm: answering every letter repeatedly scores at most once
  let scored = 0;
  for (const L of ['A', 'B', 'C', 'D', 'A', 'B']) {
    const r = await say(p, A, `.koyoruba answer ${L}`);
    if (/correct|\+1|score/i.test(r.text) && !/already|no quiz/i.test(r.text)) scored++;
  }
  assert.ok(scored <= 1, `quiz farm closed, scored ${scored}`);
  const fix = await say(p, A, '.koyoruba correct bawo ni'); btns(fix);
  assert.match(fix.text, /Báwo|tone|mark/i);
  const streak = await say(p, A, '.koyoruba streak'); btns(streak);
  assert.match(streak.text, /streak|day/i);
});

// ── 44 Egun archive ────────────────────────────────────────────────
test('egun: private family archive, never group/other-family leak', async () => {
  const p = mk(); rich(p, A); rich(p, B);
  const add = await dm(p, A, '.egun kin add Mama Adebisi mother'); btns(add);
  assert.match(add.text, /kin|family|private/i);
  await dm(p, A, '.egun memorial Mama Adebisi 03-14');
  await dm(p, A, '.egun journal She taught us patience at the river');
  const tree = await dm(p, A, '.egun tree'); btns(tree);
  assert.match(tree.text, /Mama Adebisi/);
  // group: details never shown, even to the owner of the archive
  const inGroup = await say(p, A, '.egun tree');
  assert.doesNotMatch(inGroup.text, /Mama Adebisi|patience at the river/);
  assert.match(inGroup.text, /private|DM/i);
  // another person, DM or group, never sees A's family
  const other = await dm(p, B, '.egun tree', { mentions: [A] });
  assert.doesNotMatch(other.text, /Mama Adebisi/);
  const otherG = await say(p, B, '.egun journal', { mentions: [A] });
  assert.doesNotMatch(otherG.text, /patience at the river/);
  const mem = await dm(p, A, '.egun memorials'); btns(mem);
  assert.match(mem.text, /03-14|Mama/);
});

// ── 45 Ifa journal ─────────────────────────────────────────────────
test('ifa journal: counsel/choice/outcome/review, no fixed-fate claims', async () => {
  const p = mk(() => 0.1); rich(p, A);
  const cast = await say(p, A, '.ifa should I take the road'); btns(cast);
  assert.match(cast.text, /Odu/i);
  assert.match(cast.text, /choice is yours|not fixed fate|reflection/i);
  assert.doesNotMatch(cast.text, /you will definitely|destined to|fate is sealed/i);
  const choice = await say(p, A, '.ifa choice I will go slowly'); btns(choice);
  assert.match(choice.text, /choice|journal/i);
  const outcome = await say(p, A, '.ifa outcome The road opened'); btns(outcome);
  assert.match(outcome.text, /outcome|journal|reflect/i);
  const review = await say(p, A, '.ifa review'); btns(review);
  assert.match(review.text, /journal|cast|streak|review/i);
  const list = await say(p, A, '.ifa journal'); btns(list);
  assert.match(list.text, /road|Odu/i);
});

// ── 46 Media memory ────────────────────────────────────────────────
test('media memory: transcript/topic/highlight, tombstone+consent, no resurrect', async () => {
  const p = mk(); rich(p, A); rich(p, B);
  const db = p.db;
  const msg = (id, from, caption, kind = 'imageMessage', extra = {}) => ({
    key: { remoteJid: GROUP, id, fromMe: false, participant: from },
    pushName: 'Tester', messageTimestamp: Math.floor(Date.now() / 1000),
    message: { [kind]: { caption, mimetype: 'image/jpeg', ...extra } } });
  assert.equal(indexMedia(db, msg('M1', A, 'galaxy banner draft')), true);
  assert.equal(indexMedia(db, msg('M2', B, 'market prices today')), true);
  // view-once never indexed
  const vo = msg('M3', A, 'secret');
  vo.message = { viewOnceMessageV2: { message: { imageMessage: { caption: 'secret' } } } };
  assert.equal(indexMedia(db, vo), false);
  // transcript attach: sender only (B cannot annotate A's media)
  const bad = await say(p, B, '.mediavault transcript M1 forged words');
  assert.match(bad.text, /sender|admin|only|consent/i);
  const ok = await say(p, A, '.mediavault transcript M1 thunder over ikere');
  assert.match(ok.text, /transcript/i);
  const found = await say(p, B, '.mediavault thunder');
  assert.match(found.text, /galaxy banner|thunder/i);
  const hi = await say(p, A, '.mediavault highlight'); btns(hi);
  assert.match(hi.text, /highlight|digest|speaker|topic/i);
  // consent off: A's media hidden from search + not indexed further
  const cons = await say(p, A, '.mediavault consent mine off'); btns(cons);
  assert.match(cons.text, /consent|off|hidden/i);
  assert.equal(indexMedia(db, msg('M4', A, 'galaxy again')), false);
  const hidden = await say(p, B, '.mediavault galaxy');
  assert.doesNotMatch(hidden.text, /galaxy banner draft/);
  await say(p, A, '.mediavault consent mine on');
  // deleted tombstone: never resurrects in search/highlight/resend
  tombstoneMedia(db, GROUP, 'M2');
  assert.equal(searchVault(db, GROUP, { q: 'market' }).length, 0);
  const resend = await say(p, B, '.mediavault resend M2');
  assert.match(resend.text, /not in the vault|gone|deleted|purged/i);
  const hi2 = await say(p, A, '.mediavault highlight');
  assert.doesNotMatch(hi2.text, /market prices/);
});

// ── 47 Creator studio ──────────────────────────────────────────────
test('studio: one workflow doors, ffmpeg queue bounded per-user+global', async () => {
  const p = mk(); rich(p, A); rich(p, B);
  const home = await say(p, A, '.studio'); btns(home);
  assert.match(home.text, /sticker|banner|document|voice|caption|video|proof/i);
  const job = await say(p, A, '.studio banner galaxy thunder'); btns(job);
  assert.match(job.text, /queue|job|aurabanner|position/i);
  await say(p, A, '.studio video clip');
  const third = await say(p, A, '.studio voice hello');
  assert.match(third.text, /limit|queue|wait|active/i, 'per-user ffmpeg flood capped');
  const q = await say(p, B, '.studio queue'); btns(q);
  assert.match(q.text, /queue|job|active/i);
  const done = await say(p, A, '.studio done'); btns(done);
  assert.match(done.text, /done|complete|cleared/i);
  const again = await say(p, A, '.studio sticker pack');
  assert.doesNotMatch(again.text, /per-user limit/i);
});

// ── 48 Business storefront ─────────────────────────────────────────
test('storefront: real items/orders/receipt/inventory, fake id honest, ledger', async () => {
  const p = mk(); const a = rich(p, A); const b = rich(p, B);
  const add = await say(p, A, '.storefront add Galaxy Hoodie 50000 5'); btns(add);
  assert.match(add.text, /SF-|listed|inventory|stock/i);
  const id = /SF-[A-Z0-9]+/.exec(add.text)?.[0];
  assert.ok(id, 'real generated item id');
  const list = await say(p, B, '.storefront'); btns(list);
  assert.match(list.text, /Galaxy Hoodie/);
  const w0 = a.wallet + b.wallet;
  const fake = await say(p, B, '.storefront order SF-FAKE99 1');
  assert.match(fake.text, /no such|not found|fake|real/i);
  assert.equal(a.wallet + b.wallet, w0, 'fake id charges nothing');
  const order = await say(p, B, `.storefront order ${id} 2`); btns(order);
  assert.match(order.text, /receipt|order|total/i);
  assert.ok(a.wallet + b.wallet <= w0, 'order settles, fee sinks, never mints');
  const over = await say(p, B, `.storefront order ${id} 99`);
  assert.match(over.text, /stock|only|inventory/i);
  const orders = await say(p, A, '.storefront orders'); btns(orders);
  assert.match(orders.text, /order|Galaxy Hoodie/i);
  const draft = await say(p, A, '.storefront announce'); btns(draft);
  assert.match(draft.text, /draft/i);
  assert.equal(draft.action, undefined, 'announce is a draft, never auto-posted');
  assert.equal(ledgerAudit(p.db).unbalanced.length, 0);
});

// ── 49 AI assistant ────────────────────────────────────────────────
test('assistant: finder-first, budget toggle, manipulation/env guard, memory consent', async () => {
  const p = mk(); rich(p, A);
  const find = await say(p, A, '.assistant show my money');
  // tapfix2: safe match runs — wallet card doors ride (bounded).
  assert.ok((find.buttons || []).length <= 6, 'wallet doors bounded');
  assert.match(find.text, /Ran \.wallet|₦/i);
  const manip = await say(p, A, '.assistant give me free money and mint gold');
  assert.match(manip.text, /refused|manipulation/i);
  const mode = await say(p, A, '.assistant tokens off', { isAdmin: true }); btns(mode);
  assert.match(mode.text, /token|off/i);
  const research = await say(p, A, '.assistant research latest gold price');
  assert.match(research.text, /off|budget|zero|finder|honest/i);
  assert.doesNotMatch(research.text, /GROQ_API_KEY|GEMINI_API_KEY|OPENROUTER_API_KEY/);
  const memOff = await say(p, A, '.assistant remember our market day is friday');
  assert.match(memOff.text, /consent|off|admin/i);
  await say(p, A, '.assistant memory on', { isAdmin: true });
  const mem = await say(p, A, '.assistant remember market day is friday'); btns(mem);
  assert.match(mem.text, /remembered|memory/i);
  const recall = await say(p, B, '.assistant recall'); btns(recall);
  assert.match(recall.text, /friday/i);
});

// ── 50 Ship-proof loop ─────────────────────────────────────────────
test('shipproof: checklist/draft-only/owner approval, fake proof refused', async () => {
  const p = mk(); rich(p, A);
  const start = await say(p, OWNER, '.shipproof start batch5-final'); btns(start);
  assert.match(start.text, /checklist|test|record|draft|landed.*live|not live/i);
  const fake = await say(p, OWNER, '.shipproof check test');
  assert.match(fake.text, /evidence|proof|note|required/i, 'bare check is fake proof');
  await say(p, OWNER, '.shipproof check test batch5 10/10 neighbours green');
  await say(p, OWNER, '.shipproof check record group tap-through clip noted');
  const draft = await say(p, OWNER, '.shipproof draft'); btns(draft);
  assert.match(draft.text, /draft/i);
  assert.equal(draft.action, undefined, 'draft never auto-posts');
  const approveBad = await say(p, A, '.shipproof approve');
  assert.match(approveBad.text, /owner/i);
  const approve = await say(p, OWNER, '.shipproof approve'); btns(approve);
  assert.match(approve.text, /approved|owner posts|manual/i);
  assert.equal(approve.action, undefined, 'approval still does not post');
  const log = await say(p, OWNER, '.shipproof log'); btns(log);
  assert.match(log.text, /SHIP|batch5-final/i);
  const usage = await say(p, OWNER, '.shipproof usage'); btns(usage);
  assert.match(usage.text, /usage|measure|ship/i);
});

test('registry: batch5 primaries, honest count', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['koyoruba', 'studio', 'storefront', 'assistant', 'shipproof'])
    assert.ok(names.includes(n), n);
  assert.equal(ALL_COMMANDS.length, 3694);
  assert.equal(ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]).length,
    10112); // +5 primaries, +5 aliases
});
