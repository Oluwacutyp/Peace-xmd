// Next83 probe: gold/shards/onboard/give-cap user-record junk
// (next82 residual: remaining stores unprobed beyond current
// guards). Junk u.gold truthy held the ₦5m GOLD tier free and
// blocked .buygold forever; junk u.shards values counted as held
// shards and claimed the ₦50m set bonus; junk u.shardClaimed
// blocked a real claim forever; junk u.onboard string internal'd
// .start skip; junk u.givenToday string bypassed the new-player
// transfer cap. Exact generated shapes only; real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { CITIES } from '../src/season.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',OTHER='2348333333333@s.whatsapp.net',
 GROUP='g@g.us';
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);
const mk=async()=>{const p=new Peace({rng:()=>0.1,owner:OWNER});
 await say(p,'.wallet'); return p;};

test('doorjunk24: junk gold never holds the tier, real gold kept',async()=>{
 for(const junk of ['banana',{evil:1},true,-5,0]){
  const p=await mk(); const u=rec(p,SELF);
  u.gold=junk; u.wallet=0; u.bank=0;
  const r=await say(p,'.buygold');
  assert.doesNotMatch(r.text,/already hold the GOLD/i,
   `junk gold ${JSON.stringify(junk)} holds tier: ${r.text}`);
  assert.match(r.text,/GOLD tier is/i);
  assert.ok(!u.gold,'junk gold not dropped');
 }
 // Real bought gold (timestamp) still holds and blocks rebuy.
 const p=await mk(); const u=rec(p,SELF);
 u.gold=Date.now()-864e5; u.wallet=99999999;
 assert.match((await say(p,'.buygold')).text,/already hold the GOLD/i);
 assert.ok(u.gold>0,'real gold dropped');
});

test('doorjunk24: junk shards never claim the set bonus',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.shards=Object.fromEntries(CITIES.map(c=>[c.id,'banana']));
 u.wallet=1000;
 const r=await say(p,'.shards claim');
 assert.match(r.text,/Incomplete set: 0\/6/i,`junk shards claim: ${r.text}`);
 assert.equal(u.wallet,1000,'junk shards paid bonus');
 assert.ok(!u.shardClaimed);
 // Junk container shapes too.
 for(const junk of ['banana',42,[1,2,3,4,5,6]]){
  const q=await mk(); const v=rec(q,SELF);
  v.shards=junk; v.wallet=1000;
  assert.match((await say(q,'.shards claim')).text,/Incomplete set: 0\/6/i);
  assert.equal(v.wallet,1000);
 }
 // Junk shardClaimed never blocks a real full set.
 const s=await mk(); const w=rec(s,SELF);
 w.shards=Object.fromEntries(CITIES.map(c=>[c.id,1]));
 w.shardClaimed='banana'; w.wallet=1000;
 const paid=await say(s,'.shards claim');
 assert.match(paid.text,/SIX SHARDS/i,`real set blocked: ${paid.text}`);
 assert.ok(w.wallet>1000,'real set bonus not paid');
 // Real claimed flag still blocks a second claim.
 const again=await say(s,'.shards claim');
 assert.match(again.text,/already claimed/i);
});

test('doorjunk24: junk onboard/givenToday never internal or bypass',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.onboard='banana';
 const r=await say(p,'.start skip');
 assert.match(r.text,/Onboarding skipped/i,`junk onboard: ${r.text}`);
 assert.equal(u.onboard.skipped,true);
 // New-player cap: junk givenToday string must not bypass.
 const q=await mk(); await say(q,'.wallet',{from:OTHER,name:'Ola'});
 const v=rec(q,SELF); v.wallet=999999999; v.created=Date.now();
 v.giveDay=Math.floor((Date.now()+3600e3)/864e5); v.givenToday='banana';
 const before=rec(q,OTHER).wallet;
 const g=await say(q,'.give 300000 @o',{mentions:[OTHER]});
 assert.match(g.text,/New-player transfer cap/i,
  `cap bypassed: ${g.text}`);
 assert.equal(rec(q,OTHER).wallet,before,'cap bypass paid');
 assert.equal(typeof v.givenToday,'number');
});
