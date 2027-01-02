import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',OTHER='2348333333333@s.whatsapp.net',
 STRANGER='2348444444444@s.whatsapp.net',ALLY='2348555555555@s.whatsapp.net',GROUP='g@g.us';
const mk=()=>new Peace({rng:()=>0.99,owner:OWNER});
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean)
 || p.db.users?.[id];

test('engine money/combat doors never seed a stranger',async()=>{
 const p=mk(); await say(p,'.wallet'); const u=rec(p,SELF); const w0=u.wallet;
 for(const text of ['.give @s 1000','.rob @s','.clash @s','.shoot @s']){
   const out=await say(p,text,{mentions:[STRANGER]});
   assert.match(out.text,/no account|never played|nothing/i,text+': '+out.text);
 }
 assert.equal(rec(p,STRANGER),undefined,'stranger never seeded');
 assert.equal(u.wallet,w0,'nothing paid/looted');
});

test('joint/profile/titles/title never seed stranger or Peace',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:ALLY,name:'Ally'});
 const j=await say(p,'.joint @a @s',{mentions:[ALLY,STRANGER]});
 assert.match(j.text,/no account|never played|nothing/i,j.text);
 for(const [text,m] of [['.profile @s',STRANGER],['.titles @s',STRANGER],
   ['.profile @b',BOT],['.titles @b',BOT]]){
   const out=await say(p,text,{mentions:[m]});
   assert.match(out.text,/no account|never played|Peace|nothing/i,text+': '+out.text);
 }
 const t=await say(p,'.title @s Hero',{mentions:[STRANGER]});
 assert.match(t.text,/no account|never played|nothing|Owner only/i,t.text);
 assert.equal(rec(p,STRANGER),undefined,'stranger never seeded');
 assert.equal(rec(p,BOT),undefined,'Peace never seeded');
});

test('person doors kept for someone who has played',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:OTHER,name:'Ola'});
 const o=rec(p,OTHER); const ow=o.wallet;
 const g=await say(p,'.give @o 1000',{mentions:[OTHER]});
 assert.match(g.text,/Bob → Ola/i,g.text);
 assert.equal(o.wallet,ow+1000);
 assert.match((await say(p,'.profile @o',{mentions:[OTHER]})).text,/Ola/i);
 assert.match((await say(p,'.titles @o',{mentions:[OTHER]})).text,/Ola/i);
 assert.match((await say(p,'.clash @o',{mentions:[OTHER]})).text,/shield|CLASH/i);
});
