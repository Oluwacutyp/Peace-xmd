import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { PROFILES, emphasisOf, findCommands, finderStats, unloadFinder,
  recordLedger, supplyOf, mintMoney } from '../src/groupfocus.js';

const G='120@g.us', A='1@s.whatsapp.net', B='2@s.whatsapp.net';
const say=(p,from,text,opts={})=>p.handle({from,name:'Ada',chat:opts.chat||G,text,isGroup:opts.chat!==A,isAdmin:!!opts.admin,botAdmin:true});

test('emphasis: admin sets group, personal override, never locks', async()=>{
  const p=new Peace({owner:A});
  let r=await say(p,B,'.focus military'); assert.match(r.text,/admin/i);
  r=await say(p,B,'.focus military',{admin:true}); assert.match(r.text,/MILITARY|Military/);
  assert.equal(emphasisOf(p.db,G,B),'military');
  r=await say(p,B,'.focus me yoruba'); assert.match(r.text,/personal|your/i);
  assert.equal(emphasisOf(p.db,G,B),'yoruba');
  assert.equal(emphasisOf(p.db,G,A),'military');
  r=await say(p,B,'.orisha'); assert.doesNotMatch(r.text,/locked/i);
  r=await say(p,B,'.menu'); assert.match(r.text,/yoruba|YORUBA|Orisha|🪘/i);
  assert.ok(Object.keys(PROFILES).length===6);
});
test('quiet: minimal buttons/pulse emphasis', async()=>{
  const p=new Peace({owner:A});
  await say(p,B,'.focus quiet',{admin:true});
  const r=await say(p,B,'.ping');
  assert.ok((r.buttons||[]).length<=2, JSON.stringify(r.buttons));
});
test('finder: deterministic, toggle admins default, buttons, no AI', async()=>{
  unloadFinder();
  const hits=findCommands('show my money');
  assert.ok(hits.some(h=>h.name==='wallet'));
  assert.ok(finderStats().entries>3000);
  const p=new Peace({owner:A});
  let r=await say(p,B,'.find show my money'); assert.match(r.text,/admin/i);
  r=await say(p,B,'.find show my money',{admin:true});
  assert.match(r.text,/wallet/i); assert.ok(r.buttons.some(b=>b.id==='.wallet'&&!/^\./.test(b.label)));
  await say(p,B,'.find mode everyone',{admin:true});
  r=await say(p,'4@s.whatsapp.net','.find remove spammer'); assert.match(r.text,/kick|ban|warn/i);
  await say(p,B,'.find mode off',{admin:true});
  r=await say(p,B,'.find wallet',{admin:true}); assert.match(r.text,/off/i);
  // unknown suggestion uses finder
  await say(p,B,'.find mode everyone',{admin:true});
  r=await say(p,B,'.walet'); assert.match(r.text,/wallet/i);
});
test('ledger mint: president/clan issuance recorded, supply, inflation, limits', async()=>{
  const p=new Peace({owner:A});
  p.db.gangs={g1:{id:'g1',name:'TestClan',leader:B,members:[B],treasury:1000,ranks:{[B]:'boss'}}};
  const walletOf=()=>p.withChatScope(G,true,()=>p.user(B,'Ada').wallet); const before=walletOf();
  let r=await say(p,B,'.mint 5000000');
  assert.match(r.text,/issuance|printed|supply/i);
  assert.equal(walletOf(),before+5000000);
  const s=supplyOf(p.db); assert.ok(s.issued>=5000000); assert.ok(s.inflationPct>0);
  assert.ok(p.db.ledger.some(e=>e.kind==='mint'&&e.debit&&e.credit));
  r=await say(p,B,'.mint 999999999999'); assert.match(r.text,/limit|cap/i);
  r=await say(p,B,'.moneyledger'); assert.match(r.text,/supply|issuance/i);
  // non-leader cannot mint
  r=await say(p,'3@s.whatsapp.net','.mint 1000'); assert.match(r.text,/president|boss|leader|owner/i);
  // owner god-mint labelled
  r=await say(p,A,'.mint 1000'); assert.match(r.text,/god|owner/i);
  // transfer double-entry via recordLedger
  recordLedger(p.db,{kind:'transfer',from:A,to:B,amount:10});
  const t=p.db.ledger.at(-1); assert.equal(t.debit.amount,t.credit.amount);
});
