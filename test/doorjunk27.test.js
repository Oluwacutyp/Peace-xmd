// Next86 probe: core scalar envelopes (next85 residual
// wallet/bank/xp/level). Junk wallet/bank/safe 1e18 rendered
// and spent past the 1e15 wallet bound every other money
// reader enforces; junk level 1e12 made .daily want
// 100000+level*10000 absurd; junk xp 1e18 made gain()'s
// level-up while-loop effectively hang the bot. Exact
// generated shapes: money inside 1e15, level inside the
// 10000 envelope other readers use, xp inside one level
// band at that cap. Real records kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',GROUP='g@g.us';
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);
const mk=async()=>{const p=new Peace({rng:()=>0.1,owner:OWNER});
 await say(p,'.wallet'); return p;};

test('doorjunk27: junk money never exceeds wallet bound',async()=>{
 for(const junk of [1e18,'banana',-5,{evil:1},123.9]){
  const p=await mk(); const u=rec(p,SELF);
  u.wallet=junk; u.bank=junk; u.safe=junk;
  const r=await say(p,'.wallet');
  for(const k of ['wallet','bank','safe']){
   assert.ok(Number.isInteger(u[k])&&u[k]>=0&&u[k]<=1e15,
    `junk ${k} ${JSON.stringify(junk)} kept: ${u[k]} ${r.text}`);
  }
  assert.doesNotMatch(r.text,/1,000,000,000,000,000,000|banana|NaN/,r.text);
 }
 // Real money kept at face.
 const p=await mk(); const u=rec(p,SELF);
 u.wallet=123456789; u.bank=987654321; u.safe=555;
 await say(p,'.wallet');
 assert.equal(u.wallet,123456789); assert.equal(u.bank,987654321);
 assert.equal(u.safe,555);
});

test('doorjunk27: junk level never inflates daily',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.level=1e12; u.wallet=0; u.bank=0; u.last={};
 const r=await say(p,'.daily');
 assert.ok(u.level<=10000,'level kept: '+u.level);
 assert.ok(u.wallet<=100000+10000*10000,
  'daily minted absurd: '+u.wallet+' '+r.text);
 // Real level kept at face.
 const q=await mk(); const v=rec(q,SELF);
 v.level=250; await say(q,'.wallet'); assert.equal(v.level,250);
});

test('doorjunk27: junk xp never hangs gain or renders absurd',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.xp=1e18; u.level=1; u.wallet=0; u.bank=0; u.last={};
 const t0=Date.now();
 const r=await say(p,'.daily');
 assert.ok(Date.now()-t0<5000,'gain hung');
 assert.ok(u.xp<=10000000,'xp kept: '+u.xp+' '+r.text);
 assert.ok(u.level<=10000,'level runaway: '+u.level);
 // Real xp/level kept; normal gain still levels.
 const q=await mk(); const v=rec(q,SELF);
 v.level=2; v.xp=1950; v.last={};
 await say(q,'.daily');
 assert.equal(v.level,3); assert.equal(v.xp,50);
});
