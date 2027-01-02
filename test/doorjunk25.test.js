// Next84 probe: items/units/land/cars quantity junk (next83
// residual candidate). Junk owned quantity NaN'd the wallet on
// .buy (capLeft NaN, qty NaN, wallet -= NaN), negative cars sold
// back forever, junk/over-cap units hired past cap, absurd
// quantities rendered/sold at face. Exact generated shapes
// only (known ids, counted quantities, item/unit caps); real
// holdings kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',GROUP='g@g.us';
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);
const mk=async()=>{const p=new Peace({rng:()=>0.1,owner:OWNER});
 await say(p,'.wallet'); return p;};

test('doorjunk25: junk item quantity never NaNs wallet or blocks buy',async()=>{
 for(const junk of ['banana',{evil:1},-5,1e18]){
  const p=await mk(); const u=rec(p,SELF);
  u.items={pistol:junk,tsar:99,unknownthing:5}; u.wallet=1000000; u.bank=0;
  const r=await say(p,'.buy pistol');
  assert.match(r.text,/Bought 1× Pistol/i,
   `junk pistol ${JSON.stringify(junk)}: ${r.text}`);
  assert.ok(Number.isFinite(u.wallet)&&u.wallet<1000000,
   `wallet poisoned: ${u.wallet}`);
  assert.equal(u.items.pistol,1);
  assert.ok((u.items.tsar||0)<=1,'tsar over cap kept');
  assert.ok(!('unknownthing' in u.items),'unknown item kept');
 }
 // Real holdings kept at face; cap still honoured.
 const p=await mk(); const u=rec(p,SELF);
 u.items={pistol:3,tsar:1}; u.wallet=1000000;
 assert.match((await say(p,'.inventory')).text,/Pistol ×3/);
 assert.match((await say(p,'.buy tsar')).text,/at cap \(1\)/i);
 assert.equal(u.items.pistol,3);
});

test('doorjunk25: junk land/unit quantities never render or hire past cap',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.land={yaba:'banana',vi:-3,nowhere:7}; u.units={bodyguard:'banana',assassin:999,ghost:5};
 u.wallet=10000000; u.bank=0;
 const shop=await say(p,'.shop land');
 assert.doesNotMatch(shop.text,/owned banana|owned -3/i,shop.text);
 const hire=await say(p,'.hire bodyguard');
 assert.match(hire.text,/Hired|Bodyguard/i,hire.text);
 assert.ok(Number.isFinite(u.wallet),'wallet poisoned');
 assert.equal(u.units.bodyguard,1);
 assert.ok((u.units.assassin||0)<=10,'assassin over cap kept');
 assert.ok(!('ghost' in u.units)&&!('nowhere' in u.land));
 // Real land/units kept.
 const q=await mk(); const v=rec(q,SELF);
 v.land={yaba:2}; v.units={bodyguard:50}; v.wallet=10000000;
 assert.match((await say(q,'.land')).text,/plots owned 2/);
 assert.match((await say(q,'.hire bodyguard')).text,/cap|full|50/i);
 assert.equal(v.units.bodyguard,50);
});

test('doorjunk25: junk car quantity never sells back or concats',async()=>{
 for(const junk of ['banana',-5,{evil:1},1e18]){
  const p=await mk(); const u=rec(p,SELF);
  u.cars={bugatti:junk,unknowncar:3}; u.wallet=1000; u.bank=0;
  const r=await say(p,'.sellcar bugatti');
  assert.match(r.text,/No such car/i,
   `junk car ${JSON.stringify(junk)} sold: ${r.text}`);
  assert.equal(u.wallet,1000,'junk car paid out');
  assert.ok(!('unknowncar' in u.cars));
 }
 // Real car sells once at face, then garage is empty.
 const p=await mk(); const u=rec(p,SELF);
 u.cars={camry:1}; u.wallet=1000;
 assert.match((await say(p,'.sellcar camry')).text,/Sold Toyota Camry/i);
 assert.ok(u.wallet>1000);
 assert.match((await say(p,'.sellcar camry')).text,/No such car/i);
});
