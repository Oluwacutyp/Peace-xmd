// Next82 probe: proposals/intent-log store junk (next81 residual:
// proposals junk-value pending-block candidate). A junk pending
// proposal ('banana', an object, self, Peace) blocked every real
// .propose forever — the target never received a real proposal and
// nothing told them to reject. Junk intentLog rows (5000 x ~15KB)
// survived ensureIntent unbounded against the 256MB tier.
// Exact generated shapes only; real proposal/intent rows kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureIntent } from '../src/aiintent.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',OTHER='2348333333333@s.whatsapp.net',
 THIRD='2348555555555@s.whatsapp.net',GROUP='g@g.us';
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);
const mk=async()=>{const p=new Peace({rng:()=>0.1,owner:OWNER});
 await say(p,'.wallet'); return p;};

test('doorjunk23: junk pending never blocks a real propose',async()=>{
 for(const junk of ['banana',{evil:1},42,OTHER,BOT]){
  const p=await mk(); p.db.proposals={[OTHER]:junk};
  const r=await say(p,'.propose @o',{mentions:[OTHER]});
  assert.match(r.text,/proposed/i,`junk ${JSON.stringify(junk)} blocks: ${r.text}`);
  assert.equal(p.db.proposals[OTHER],SELF);
 }
 // Junk proposalFrom on an existing operative.
 const p=await mk(); await say(p,'.wallet',{from:OTHER,name:'Ola'});
 rec(p,OTHER).proposalFrom={evil:1};
 assert.match((await say(p,'.propose @o',{mentions:[OTHER]})).text,/proposed/i);
 assert.equal(rec(p,OTHER).proposalFrom,SELF);
 // Junk keys drop; a real pending among junk still blocks honestly.
 const q=await mk(); q.db.proposals={};
 for(let i=0;i<6000;i++)q.db.proposals['junk'+i]='x';
 q.db.proposals[OTHER]=THIRD;
 assert.match((await say(q,'.propose @o',{mentions:[OTHER]})).text,
  /already has a pending/i);
 assert.equal(q.db.proposals[OTHER],THIRD,'real pending kept');
 assert.ok(Object.keys(q.db.proposals).length<=5000);
 assert.ok(Object.entries(q.db.proposals).every(([k,v])=>
  /^\d{3,20}@(s\.whatsapp\.net|lid)$/.test(k)&&
  /^\d{3,20}@(s\.whatsapp\.net|lid)$/.test(v)&&k!==v),
  'proposals not exact-shape');
 // Rejecting junk is no pending, not a phantom rejection.
 const s=await mk(); s.db.proposals={[SELF]:'banana'};
 assert.match((await say(s,'.rejectpartner')).text,/No pending/i);
});

test('doorjunk23: junk intentLog never bloats the 256MB tier',()=>{
 const now=Date.now();
 const db={intentLog:[
  ...Array.from({length:5000},()=>({at:'banana',from:'x'.repeat(5000),
   intent:'y'.repeat(5000),text:'z'.repeat(5000)})),
  null,'junk',42,
  {at:now,from:SELF,intent:'chat',authorityClaim:false,text:'hello'}],
  supportQueue:Array.from({length:5000},(_,i)=>({id:i+1,status:'open',
   text:'t'.repeat(5000)}))};
 ensureIntent(db);
 assert.ok(db.intentLog.length<=200,`intent rows ${db.intentLog.length}`);
 assert.ok(db.intentLog.every(r=>typeof r.at==='number'&&r.at>0&&
  typeof r.from==='string'&&r.from.length<=80&&
  typeof r.intent==='string'&&r.intent.length<=40&&
  typeof r.authorityClaim==='boolean'&&
  typeof r.text==='string'&&r.text.length<=300),
  'intent rows not exact-shape');
 assert.ok(db.supportQueue.length<=500,
  `support rows ${db.supportQueue.length}`);
 // Real row kept at face.
 assert.ok(db.intentLog.some(r=>r.text==='hello'&&r.intent==='chat'));
});
