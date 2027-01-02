import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',OTHER='2348333333333@s.whatsapp.net',
 STRANGER='2348444444444@s.whatsapp.net',GROUP='g@g.us';
const mk=()=>new Peace({rng:()=>0.99,owner:OWNER});
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);

test('connected-world mention doors never seed or loot a stranger',async()=>{
 const p=mk(); await say(p,'.wallet'); const u=rec(p,SELF);
 const w0=u.wallet;
 for(const text of ['.duel @s','.family knight @s','.fame bond @s',
   '.knights appoint @s','.companion contract @s','.elderlaw @s',
   '.elderlaw proxy @s','.packrules promise @s forever',
   '.traitsteal player @s','.favor @s blessing']){
   const out=await say(p,text,{mentions:[STRANGER]});
   assert.match(out.text,/never|no account|not.*played|nothing/i,text+': '+out.text);
 }
 assert.equal(rec(p,STRANGER),undefined,'stranger never seeded');
 assert.equal(u.wallet,w0,'no seeded wallet looted / no proxy fee taken');
});

test('Peace/self refused, usage burns nothing',async()=>{
 const p=mk(); await say(p,'.wallet'); const u=rec(p,SELF);
 for(const text of ['.elderlaw @b','.elderlaw proxy @b','.packrules promise @b forever',
   '.traitsteal player @b','.favor @b blessing']){
   const out=await say(p,text,{mentions:[BOT]});
   assert.match(out.text,/Peace|nothing/i,text+': '+out.text);
 }
 assert.equal(rec(p,BOT),undefined,'Peace never seeded');
 const e0=u.jianghu?.energy;
 const out=await say(p,'.traitsteal player');
 assert.match(out.text,/Usage/i);
 assert.equal(u.jianghu?.energy,e0,'usage door burns no energy');
 const self=await say(p,'.favor @me blessing',{mentions:[SELF]});
 assert.ok(self.text.length>0);
});

test('person doors kept for a cultivator who has played',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:OTHER,name:'Ola'});
 assert.match((await say(p,'.fame bond @o',{mentions:[OTHER]})).text,/Bond with Ola/i);
 assert.match((await say(p,'.knights appoint @o',{mentions:[OTHER]})).text,/appointed knight/i);
 assert.match((await say(p,'.elderlaw @o',{mentions:[OTHER]})).text,/Realm gap|NON-INTERVENTION/i);
 assert.match((await say(p,'.favor @o insight',{mentions:[OTHER]})).text,/FAVOR GRANTED/i);
 assert.match((await say(p,'.duel @o',{mentions:[OTHER]})).text,/DUEL/i);
});
