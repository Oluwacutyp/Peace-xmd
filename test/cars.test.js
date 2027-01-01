import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const mk=()=>new Peace({owner:'o@s.whatsapp.net',rng:()=>0.5,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
test('cars dealership native card + buy image receipt + clout + garage + sell',async()=>{
 const p=mk(),say=t=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'',text:t});
 await say('.register'); p.user('a@s.whatsapp.net').wallet=1000000; // starter ₦100k < Camry ₦350k
 const c=await say('.cars');
 assert.equal(c.nativeCard,true); assert.equal(c.media.mimetype,'image/jpeg');
 assert.match(c.text,/LUXURY CARS|DEALERSHIP/); assert.match(c.text,/status.flex/i);
 assert.match(c.text,/upkeep .*\/day/); assert.match(c.text,/clout/i); assert.match(c.text,/```\.buycar/);
 const b=await say('.buycar camry');
 assert.equal(b.nativeCard,true); assert.equal(b.media.mimetype,'image/jpeg');
 assert.match(b.text,/Camry/); assert.match(b.text,/clout/i); assert.match(b.text,/upkeep/i);
 const g=await say('.garage'); assert.match(g.text,/Camry/); assert.match(g.text,/clout/i);
 const w=await say('.wallet'); assert.match(w.text,/[Cc]lout/);
 const pr=await say('.profile'); assert.match(pr.text,/[Cc]lout/);
 const s=await say('.sellcar camry'); assert.match(s.text,/Sold/);
 const g2=await say('.garage'); assert.doesNotMatch(g2.text,/Camry ×1/);
});
test('weapon buy success image card with power receipt',async()=>{
 const p=mk(),say=t=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'',text:t});
 await say('.register');
 const b=await say('.buy pistol');
 assert.equal(b.nativeCard,true); assert.equal(b.media.mimetype,'image/jpeg');
 assert.match(b.text,/Pistol/); assert.match(b.text,/ATK 18/);
});
test('daily drains car upkeep honestly',async()=>{
 const p=mk(),say=t=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'',text:t});
 await say('.register'); p.user('a@s.whatsapp.net').wallet=1000000; await say('.buycar camry');
 const d=await say('.daily');
 assert.match(d.text,/upkeep/i);
});
