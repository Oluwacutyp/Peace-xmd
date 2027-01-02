// Next87 probe: record count envelopes (next86 residual
// wins/losses). Junk wins/losses 1e18 rendered an absurd
// clash record and earned clash titles; junk arena rating
// 1e18 topped arena rankings forever; junk gameStats
// wins/earned 1e18 topped .topgames and rendered absurd
// wager earnings. Exact generated shapes: counts inside
// the 100k count envelope other records use, arena rating
// inside 100..10000, gameStats earned inside the 1e15
// wallet bound. Real records kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',GROUP='g@g.us';
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);
const mk=async()=>{const p=new Peace({rng:()=>0.1,owner:OWNER});
 await say(p,'.wallet'); return p;};

test('doorjunk28: junk clash record never exceeds count envelope',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.wins=1e18; u.losses=1e18;
 const r=await say(p,'.profile');
 assert.ok(u.wins<=100000&&u.losses<=100000,
  'record kept: '+u.wins+'/'+u.losses+' '+r.text);
 assert.doesNotMatch(r.text,/1000000000000000000/,r.text);
 const q=await mk(); const v=rec(q,SELF);
 v.wins=123; v.losses=45; await say(q,'.wallet');
 assert.equal(v.wins,123); assert.equal(v.losses,45);
});

test('doorjunk28: junk arena rating never tops rankings forever',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.arena={rating:1e18,wins:1e18,losses:1e18};
 const r=await say(p,'.arena rank');
 assert.ok(u.arena.rating<=10000,'rating kept: '+u.arena.rating);
 assert.ok(u.arena.wins<=100000&&u.arena.losses<=100000,
  'arena record kept: '+u.arena.wins+'/'+u.arena.losses);
 assert.doesNotMatch(r.text,/1000000000000000000/,r.text);
 const q=await mk(); const v=rec(q,SELF);
 v.arena={rating:1450,wins:30,losses:12};
 await say(q,'.wallet');
 assert.equal(v.arena.rating,1450); assert.equal(v.arena.wins,30);
});

test('doorjunk28: junk gameStats never tops topgames absurdly',async()=>{
 const p=await mk(); const u=rec(p,SELF);
 u.gameStats={wins:1e18,losses:1e18,draws:1e18,streak:1e18,
  best:1e18,earned:1e18,played:1e18};
 const r=await say(p,'.gamestats');
 for(const k of ['wins','losses','draws','streak','best','played'])
  assert.ok(u.gameStats[k]<=100000,
   'gameStats '+k+' kept: '+u.gameStats[k]+' '+r.text);
 assert.ok(u.gameStats.earned<=1e15,
  'earned kept: '+u.gameStats.earned);
 assert.doesNotMatch(r.text,/1000000000000000000/,r.text);
 const q=await mk(); const v=rec(q,SELF);
 v.gameStats={wins:10,losses:3,draws:1,streak:2,best:5,
  earned:250000,played:14};
 await say(q,'.wallet');
 assert.equal(v.gameStats.wins,10);
 assert.equal(v.gameStats.earned,250000);
});
