import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',OTHER='2348333333333@s.whatsapp.net',
 STRANGER='2348444444444@s.whatsapp.net',GROUP='g@g.us';
const mk=()=>new Peace({rng:()=>0.1,owner:OWNER});
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);

test('social/view doors never seed Peace or a stranger',async()=>{
 const p=mk(); await say(p,'.wallet');
 for(const [text,mentions] of [['.propose @b',[BOT]],['.addfriend @b',[BOT]],
   ['.respect @b',[BOT]],['.networth @b',[BOT]]]){
   const out=await say(p,text,{mentions});
   assert.match(out.text,/Peace/i,text);
 }
 for(const [text,mentions] of [['.addfriend @s',[STRANGER]],
   ['.respect @s',[STRANGER]],['.networth @s',[STRANGER]]]){
   const out=await say(p,text,{mentions});
   assert.match(out.text,/never|no account|not.*played|nothing/i,text);
 }
 assert.equal(rec(p,BOT),undefined,'Peace never seeded');
 assert.equal(rec(p,STRANGER),undefined,'stranger never seeded');
 assert.deepEqual(rec(p,SELF).friends??[],[],'no friend edge to bot/stranger');
 // Proposal to a person who has not played: stored, not seeded;
 // their own accept is the act that creates their account.
 const prop=await say(p,'.propose @o',{mentions:[OTHER]});
 assert.match(prop.text,/proposed/i);
 assert.equal(rec(p,OTHER),undefined,'proposal seeds nobody');
 const acc=await say(p,'.acceptpartner',{from:OTHER,name:'Ola'});
 assert.match(acc.text,/partners/i);
 assert.equal(rec(p,SELF).partner,OTHER);
 assert.equal(rec(p,OTHER).partner,SELF);
});

test('corrupt social rows never partner Peace, crash, or concat',async()=>{
 const p=mk(); await say(p,'.wallet'); const u=rec(p,SELF);
 u.proposalFrom=BOT;
 const out=await say(p,'.acceptpartner');
 assert.match(out.text,/no pending|Peace|nothing/i);
 assert.equal(u.partner,undefined,'never partnered to Peace');
 assert.equal(rec(p,BOT),undefined,'accept seeds no Peace');
 u.proposalFrom=SELF;
 assert.match((await say(p,'.acceptpartner')).text,/no pending|yourself|nothing/i);
 assert.equal(u.partner,undefined);
 u.friends='corrupt';
 await say(p,'.wallet',{from:OTHER,name:'Ola'});
 const af=await say(p,'.addfriend @o',{mentions:[OTHER]});
 assert.match(af.text,/friends/i,'corrupt friends shape heals, no crash');
 assert.deepEqual(u.friends,[OTHER]);
 const ou=rec(p,OTHER); ou.respect='9';
 const rs=await say(p,'.respect @o',{mentions:[OTHER]});
 assert.match(rs.text,/1 respect/,'string respect never concatenates');
 assert.equal(ou.respect,1);
 // Legacy Peace partner: breakup clears own row, seeds nobody.
 const q=mk(); await say(q,'.wallet'); rec(q,SELF).partner=BOT;
 assert.match((await say(q,'.breakup')).text,/broke up/i);
 assert.equal(rec(q,SELF).partner,undefined);
 assert.equal(rec(q,BOT),undefined);
});

test('person doors kept; friend list bounded and deduped',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:OTHER,name:'Ola'});
 assert.match((await say(p,'.addfriend @o',{mentions:[OTHER]})).text,/friends/i);
 assert.match((await say(p,'.friends')).text,/Ola|2348333333333/);
 assert.match((await say(p,'.respect @o',{mentions:[OTHER]})).text,/1 respect/);
 assert.match((await say(p,'.networth @o',{mentions:[OTHER]})).text,/NET WORTH/);
 assert.match((await say(p,'.networth')).text,/NET WORTH/);
 const u=rec(p,SELF);
 u.friends=Array.from({length:600},(_,i)=>`2348999${String(i).padStart(4,'0')}@s.whatsapp.net`);
 const capped=await say(p,'.addfriend @o',{mentions:[OTHER]});
 assert.match(capped.text,/full|limit|already/i,'oversized legacy list admits no growth');
 assert.ok(u.friends.length<=500,'friend list healed to cap');
});
