import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePollArgs, buildPollV6 } from '../src/pollv6.js';
import { registerChoices, choiceButtons } from '../src/choices.js';
import { sceneCardSvg } from '../src/scenecard.js';
import { slotCardSvg, slotReply } from '../src/slotcard.js';
import { buildAdminBadge, parseAdminBadge } from '../src/adminbadge.js';
const B='\u202e', C='\x01';
test('poll: selectable never exceeds options, text cleaned/bounded/deduped, ends bounded', () => {
  const p = parsePollArgs('Q? | ' + Array.from({length:20},(_,i)=>'o'+i).join(' | ') + ' --multi 20');
  assert.ok(p.selectable <= p.options.length);
  const q = parsePollArgs(B+'Q'+C+'? | '+B+'a | a | ' + 'x'.repeat(5000));
  assert.ok(!q.question.includes(B) && !q.question.includes(C));
  assert.equal(q.options.filter(o=>o==='a').length, 1);
  assert.ok(q.options.every(o=>o.length<=100));
  assert.ok(parsePollArgs('Q? | a | b --ends 999999999d').error);
  const v = buildPollV6({question:'q', options:['a','b'], selectable:99, endTime:-5});
  assert.ok(v.pollCreationMessageV6.selectableOptionsCount <= 2);
  assert.equal(v.pollCreationMessageV6.endTime, undefined);
  assert.throws(() => buildPollV6({question:'q', options:null}), /poll options/);
  const ok = parsePollArgs('Best? | Jollof | Suya --ends 24h --multi 2');
  assert.equal(ok.endsMs, 86400000); assert.equal(ok.selectable, 2);
});
test('choices: proto ids refused, null-safe, cmd/label law', () => {
  const db = {};
  assert.equal(registerChoices(db, '__proto__', {chat:'c', options:[{label:'x',cmd:'.a'}]}), null);
  assert.equal({}.chat, undefined);
  const r = registerChoices(db, 'm', {chat:'c', options:[null, {label:B+'x'.repeat(300), cmd:'.a\n.evil'}, {label:'ok', cmd:'.b 2'}]});
  assert.equal(r.options.length, 1); assert.equal(r.options[0].cmd, '.b 2');
  assert.deepEqual(choiceButtons([null, {label:'y', cmd:'.c'}]), [{label:'y', id:'.c'}]);
});
test('scene/slot svg: hue/mult injection refused, numbers honest, null-safe', () => {
  const svg = sceneCardSvg({title:'t', glyph:'g', hue:['red"/><script>x</script>','m','a'], lines:[], rows:[['k','v'.repeat(500)]], buttons:[]});
  assert.ok(!svg.includes('<script>'));
  assert.ok(sceneCardSvg(null).includes('<svg'));
  const s = slotCardSvg({spin:['🍒'], bet:100, win:50, mult:'2</text><script>x</script>', wallet:NaN, name:B+'n'.repeat(300)});
  assert.ok(!s.includes('<script>') && !s.includes('NaN') && !s.includes(B));
  const r = slotReply({spin:'abc', bet:'x', win:0, mult:1, wallet:1, name:'n'});
  assert.ok(!r.caption?.includes('NaN') && !r.text.includes('NaN'));
});
test('badge: label cleaned, timestamp finite, parse bounded', () => {
  const b = buildAdminBadge({label:B+'boss'+C, timestamp:'x'});
  assert.ok(!b.message.protocolMessage.memberLabel.label.includes(B));
  assert.ok(Number.isFinite(b.message.protocolMessage.memberLabel.labelTimestamp));
  assert.ok(parseAdminBadge('x'.repeat(500)).label.length <= 30);
  assert.equal(buildAdminBadge({label:'PEACE', timestamp:123}).message.protocolMessage.memberLabel.labelTimestamp, 123);
});
