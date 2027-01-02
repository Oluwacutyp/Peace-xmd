import test from 'node:test'; import assert from 'node:assert/strict';
import { NATIVEFORM_COMMANDS, fillReply, formFallbackText, parseFormSpec }
  from '../src/nativeform.js';
import { fmtUsd } from '../src/tradingdesk.js';
import { decorateReply, normalizeBox } from '../src/nextactions.js';
import { persistenceReport, assetLayersText, humanBytes }
  from '../src/auditrest.js';
import { ALL_COMMANDS } from '../src/registry.js';
const cmd=n=>ALL_COMMANDS.find(c=>c.name===n);

test('nativeform Sending carries text steps + option buttons, no filler',()=>{
  const r=NATIVEFORM_COMMANDS[0].run({arg:'feedback'});
  assert.match(r.text,/Step 1\/3: Rate Peace-xmd/); assert.ok(!/What should improve/.test(r.text),'no duplicate overview'); assert.match(r.text,/Type cancel to stop/);
  assert.deepEqual(r.buttons.map(b=>b.text),['Great','Okay','Bad','✖️ Cancel form']);
  const d=decorateReply({...r},{cmd:'nativeform',category:'makers'});
  assert.deepEqual(d.buttons.map(b=>b.id),
    ['.nativeform fill feedback|Great','.nativeform fill feedback|Okay',
     '.nativeform fill feedback|Bad','.nativeform cancel']);
  assert.ok(!/Sending/.test(r.text));
});
test('fill chain walks steps to receipt',()=>{
  assert.match(fillReply('feedback',['Great']).text,/step 2\/3/);
  assert.match(fillReply('feedback',['Great','Speed']).text,/Type your answer/);
  const done=NATIVEFORM_COMMANDS[0].run(
    {arg:'fill feedback|Great|Speed|more cards'});
  assert.match(done.text,/received ✅[\s\S]*more cards/);
});
test('box header closed, no stray glyph, overflow drops a line',()=>{
  assert.equal(normalizeBox('┌─ム 📈 *DESK*'),'╭─ 📈 *DESK* ─╮');
  const long=normalizeBox('┌─ム 🛒 *SHOP · WEAPONS* · Wallet ₦1,000,000 · Bank ₦2,000,000');
  assert.ok(!long.includes('ム')); assert.match(long,/─╮\n│ Wallet/);
});
test('money format one desk: BTC/XRP/sub-dollar decimals',()=>{
  assert.equal(fmtUsd(100000),'$100,000.00');
  assert.equal(fmtUsd(2),'$2.00'); assert.equal(fmtUsd(87.1234),'$87.12');
  assert.equal(fmtUsd(0.0000123),'$0.0000123');
});
test('crypto ticker + format, gold single space',async()=>{
  const fetchMock=async url=>new Response(JSON.stringify(
    url.includes('gold')?{price:3600}:url.includes('er-api')
    ?{rates:{NGN:1500,EUR:0.9,GBP:0.8,CNY:7,AED:3.67,ZAR:18}}
    :{ripple:{usd:2.5,ngn:3750,usd_24h_change:1}}),
    {status:200,headers:{'content-type':'application/json'}});
  const ctx=a=>({args:a,arg:a.join(' '),u:{},peace:{fetch:fetchMock,db:{}}});
  assert.match((await cmd('crypto').run(ctx(['xrp']))).text,/\*XRP\* \$2\.50/);
  const g=await cmd('goldprice').run(ctx([]));
  assert.ok(!/ {2}/.test(g.text),g.text); assert.ok(!g.text.includes('ム'));
});
test('assets missing layers say none with doors',()=>{
  const t=assetLayersText({name:'Peace'},'arena');
  for(const l of ['Asset: none','Equipment: none','Title: none','Patron: none'])
    assert.ok(t.includes(l),l);
});
test('persistence human + non-owner no internals',()=>{
  assert.equal(humanBytes(1536),'1.5 KB');
  const pub=persistenceReport(null,{saves:3,ms:12,bytes:2048},false);
  assert.ok(!/JSON|SQLite|mirror|canonical/.test(pub)); assert.match(pub,/healthy/);
  assert.match(persistenceReport(null,{saves:3,ms:12,bytes:2048},true),/2\.0 KB/);
});
test('realm events/journal carry next doors',async()=>{
  const ctx=a=>({args:a,arg:a.join(' '),chat:'1@g.us',isGroup:true,
    from:'2@s.whatsapp.net',name:'P',isOwner:false,
    peace:{db:{eventLog:[],settings:{}},file:null,
      user:()=>({name:'P'})}});
  const ev=await cmd('realm').run(ctx(['events']));
  assert.ok(ev.buttons.length>=3); assert.match(ev.text,/Next:/);
  const j=await cmd('realm').run(ctx(['journal']));
  assert.ok(j.buttons.length>=3);
});

// tapfix3 regression suite (live tap defects 2027-01-02)
