import test from 'node:test';
import assert from 'node:assert/strict';
import { voteStanza, myAddonsQuery, parseVoteRows, findAll,
  parseChanPollArgs, formatTally } from '../src/chanpoll.js';
import { menuCaption, menuReply, mediaPayload, variantForDay, fmtUptime }
  from '../src/menucard.js';
import { breakthroughCardSvg, ranksCardSvg, momentCardSvg, earnedTitles }
  from '../src/momentcard.js';
import { parseAura, buildAuraVideoMessage, AURABANNER_COMMANDS }
  from '../src/aurabanner.js';

const J = '120363999888777666@newsletter', B = '\u202e\u0001\nFAKE';

test('chanpoll: dedupe/cap options, jid law, honest rows, cycle-safe', () => {
  assert.equal(voteStanza({ jid: J, serverId: 1, options: ['A', 'A', 'B'] })
    .content[1].content.length, 2);
  assert.throws(() => voteStanza({ jid: J, serverId: 1, options: ['x'.repeat(500)] }), /255/);
  assert.throws(() => myAddonsQuery('evil@x'), /newsletter/);
  const rows = parseVoteRows({ content: [{ tag: 'votes', content: [
    { tag: 'vote', attrs: { count: 'x' }, content: Buffer.alloc(32) },
    { tag: 'vote', attrs: { count: '-5' }, content: Buffer.from('ab') },
    { tag: 'vote', attrs: { count: '3' }, content: Buffer.alloc(32, 1) }] }] });
  assert.deepEqual(rows.map(r => r.count), [null, 3]);
  const c = { tag: 'x', content: [] }; c.content.push(c);
  assert.equal(findAll(c, 'message').length, 0);
  assert.ok(parseChanPollArgs(['tally', '42', Array(100).fill('O').join(' | ')], J)
    .options.length <= 50);
  const f = formatTally({ rows: [{ option: B + 'x'.repeat(500), count: NaN, hash: null }],
    total: NaN, serverId: '1' });
  assert.ok(!f.includes('\u202e') && !f.includes('NaN') && f.length < 300);
  assert.match(formatTally(null), /No votes/);
  // valid door unchanged
  assert.match(formatTally({ rows: [{ option: 'Hey', count: 5, hash: 'a'.repeat(64) }],
    total: 5, serverId: '42' }), /Hey — 5 \(100%\)/);
});

test('menucard: caption injection cleaned, payload type/mentions law', () => {
  const cap = menuCaption({ name: B + 'n'.repeat(500), prefix: B + 'p', mode: B,
    uptimeSec: Infinity });
  assert.ok(!cap.includes('\u202e') && !cap.includes('\nFAKE') && !cap.includes('Infinity'));
  assert.ok(cap.includes('prefix .'));
  assert.ok(menuReply({ category: B + 'x'.repeat(500) }).text.length < 1500);
  assert.ok(['ridge', 'planet'].includes(variantForDay(new Date('junk'))));
  assert.equal(fmtUptime(Infinity), '0m');
  assert.equal(mediaPayload(null), null);
  assert.equal(mediaPayload({ media: { type: '__proto__', buffer: Buffer.from('x') } }), null);
  const p = mediaPayload({ media: { type: 'document', url: 'javascript:alert(1)',
    mimetype: 'image/svg+xml', fileName: B + 'f'.repeat(500), caption: 'c'.repeat(5000) },
    mentions: ['12345@s.whatsapp.net', '12345@s.whatsapp.net', 'x@g.us', 7] });
  assert.equal(p.document.url, ''); assert.equal(p.mimetype, 'application/octet-stream');
  assert.deepEqual(p.mentions, ['12345@s.whatsapp.net']);
  assert.ok(p.caption.length <= 1024 && !p.fileName.includes('\u202e'));
});

test('momentcard: numeric injection refused, proto sect, honest money', () => {
  const svg = breakthroughCardSvg({ name: B + 'n'.repeat(500), sect: '__proto__',
    from: 'a', to: 'b', qi: '<script>1</script>', stones: '<script>2</script>',
    level: '<script>3</script>' });
  assert.ok(!svg.includes('<script>') && !svg.includes('\u202e') && svg.includes('Galaxy'));
  assert.ok(breakthroughCardSvg(null).includes('BREAKTHROUGH'));
  const ranks = ranksCardSvg({ title: 't'.repeat(5000),
    rows: [{ name: 'n', worth: 'x', tier: 'y'.repeat(5000), level: 1e21, delta: 1e21 }] });
  assert.ok(ranks.includes('₦—') && ranks.length < 8000);
  assert.ok(!momentCardSvg({ kicker: 'k'.repeat(5000), title: 't', name: 'n',
    lines: 'abcd' }).includes('k'.repeat(100)));
  assert.ok(!JSON.stringify(earnedTitles({ jianghu: { realm: Infinity },
    wins: Infinity }, Infinity)).includes('Infinity'));
  // valid door unchanged
  assert.match(ranksCardSvg({ title: 'FORBES', rows: [{ name: 'Bola', worth: 9000000, level: 12 }] }),
    /₦9,000,000/);
});

test('aurabanner: proto style refused, prepared/thumb law, null-safe', () => {
  assert.match(parseAura('__proto__').error, /No banner style/);
  assert.match(parseAura('constructor').error, /No banner style/);
  assert.ok(!parseAura(B + 'x'.repeat(500)).error.includes('\u202e'));
  assert.throws(() => buildAuraVideoMessage(null), /prepared/);
  const vm = buildAuraVideoMessage({ url: 'u', contextInfo: { mentionedJid: ['x@g.us'] } },
    '__proto__', 'notbuffer');
  assert.equal(vm.width, 2000); assert.ok(!('contextInfo' in vm));
  assert.ok(!('jpegThumbnail' in vm));
  assert.equal(AURABANNER_COMMANDS[0].run(null).action.style, 'aura');
  assert.deepEqual(parseAura('banner'), { style: 'banner' });
});
