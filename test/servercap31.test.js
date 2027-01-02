import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',BOT='2348222222222@s.whatsapp.net',
 OTHER='2348333333333@s.whatsapp.net',STRANGER='2348444444444@s.whatsapp.net';
const mk=()=>new Peace({rng:()=>0.99,owner:OWNER});
const say=(p,text,extra={})=>p.handle({from:OWNER,name:'Owner',chat:OWNER,text,
 mentions:[],botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean)
 || p.db.users?.[id];

test('owner takemoney never seeds then drains a non-player',async()=>{
 const p=mk();
 const r=await say(p,'.takemoney @x 100000',{mentions:[STRANGER]});
 assert.match(r.text,/no account|not.*played|nothing/i,r.text);
 assert.equal(rec(p,STRANGER),undefined,'no stub account created to drain');
 await say(p,'.wallet',{from:STRANGER,name:'New',chat:STRANGER});
 assert.equal(rec(p,STRANGER).wallet,100000,'fresh start intact on first play');
});

test('owner addmoney never seeds Peace or a stranger',async()=>{
 const p=mk();
 for(const id of [BOT,STRANGER]){
  const r=await say(p,'.addmoney @x 5000',{mentions:[id]});
  assert.match(r.text,/no account|not.*played|nothing|Peace itself/i,r.text);
  assert.equal(rec(p,id),undefined,'no seeded wallet for '+id);
 }
});

test('owner money doors still work on a real player',async()=>{
 const p=mk(); await say(p,'.wallet',{from:OTHER,name:'Ola',chat:OTHER});
 const u=rec(p,OTHER); u.wallet=1000;
 let r=await say(p,'.addmoney @o 5000',{mentions:[OTHER]});
 assert.match(r.text,/5,000/,r.text); assert.equal(u.wallet,6000);
 r=await say(p,'.takemoney @o 1000',{mentions:[OTHER]});
 assert.match(r.text,/1,000/,r.text); assert.equal(u.wallet,5000);
});
