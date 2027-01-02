// Next85 probe: consumable quantities (next84 residual
// ammo/nukeshieldUntil). Junk u.ammo 1e18 = free shots/heists
// forever (qtyOf uncapped); buying 5 domes (35d) pushed
// nukeshieldUntil past the 31d live-tail window so the paid
// dome read as NO dome / exposed. Exact generated shapes:
// ammo inside the 100k count envelope, dome stacking capped
// inside the live window, charge only for accepted quantity.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',GROUP='g@g.us';
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);
const mk=async()=>{const p=new Peace({rng:()=>0.1,owner:OWNER});
 await say(p,'.wallet'); return p;};

test('doorjunk26: junk ammo never grants unbounded charges',async()=>{
 for(const junk of [1e18,'banana',-5,{evil:1}]){
  const p=await mk(); const u=rec(p,SELF);
  u.ammo=junk; u.items={pistol:1}; u.wallet=1000000; u.bank=0;
  const r=await say(p,'.buy ammo');
  assert.ok(u.ammo<=100000,`junk ammo ${JSON.stringify(junk)} kept: ${u.ammo} ${r.text}`);
  assert.ok(Number.isFinite(u.wallet),'wallet poisoned');
 }
 // Real ammo kept at face; buy adds 30.
 const p=await mk(); const u=rec(p,SELF);
 u.ammo=42; u.wallet=1000000;
 assert.match((await say(p,'.buy ammo')).text,/Total ammo: 72/);
 assert.equal(u.ammo,72);
 // At envelope cap: refused, no charge.
 const q=await mk(); const v=rec(q,SELF);
 v.ammo=100000; v.wallet=1000000;
 const r=await say(q,'.buy ammo');
 assert.match(r.text,/cap/i,r.text);
 assert.equal(v.wallet,1000000); assert.equal(v.ammo,100000);
});

test('doorjunk26: paid dome stacking never cancels itself',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.wallet=1000000000; u.bank=0;
 const r=await say(p,'.buy nukeshield 5');
 assert.match(r.text,/Bought [1-4]×/i,r.text);
 assert.ok(u.nukeshieldUntil>Date.now()+6*864e5,'dome not live');
 assert.ok(u.nukeshieldUntil<=Date.now()+31*864e5,'dome past live window');
 assert.ok(u.wallet>=1000000000-4*75000000,'charged for refused domes: '+u.wallet);
 const st=await say(p,'.nukeshield status');
 assert.match(st.text,/ACTIVE/,st.text);
 // Renew at cap: refused, no charge.
 const before=u.wallet;
 const rn=await say(p,'.nukeshield buy');
 assert.match(rn.text,/cap|full|renew/i,rn.text);
 assert.equal(u.wallet,before);
 // Junk dome stamps grant nothing and buy still works.
 for(const junk of ['banana',Infinity,Date.now()+365*864e5,-5]){
  const q=await mk(); const v=rec(q,SELF);
  v.nukeshieldUntil=junk; v.wallet=100000000; v.bank=0;
  const s=await say(q,'.nukeshield status');
  assert.doesNotMatch(s.text,/ACTIVE/,`junk dome ${junk}: ${s.text}`);
  assert.match((await say(q,'.buy nukeshield')).text,/Bought 1×/i);
  assert.ok(v.nukeshieldUntil<=Date.now()+8*864e5);
 }
});

test('doorjunk26: junk convictions never render absurd record',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.convictions=1e18;
 await say(p,'.wallet');
 assert.ok(u.convictions<=1000000,'convictions kept: '+u.convictions);
 const q=await mk(); const v=rec(q,SELF);
 v.convictions='banana';
 await say(q,'.wallet');
 assert.equal(v.convictions||0,0);
});
