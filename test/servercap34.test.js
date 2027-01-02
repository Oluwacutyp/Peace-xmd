import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const A='2348111111111@s.whatsapp.net',B='2348333333333@s.whatsapp.net',
 C='2348444444444@s.whatsapp.net',BOT='2348222222222@s.whatsapp.net';
const say=(p,text,extra={})=>p.handle({from:A,name:'Ade',chat:'g@g.us',
 isGroup:true,text,mentions:[],botJid:BOT,...extra});
async function setup(){const p=new Peace({rng:()=>0.99,
 owner:'owner@s.whatsapp.net'});
 p.db.realmLinks['g@g.us']='arena';
 await say(p,'.wallet');await say(p,'.wallet',{from:B,name:'Bola'});
 await say(p,'.wallet',{from:C,name:'Chidi'});
 return p;}

test('joint by two names invites ally vs target',async()=>{
 const p=await setup();
 const r=await say(p,'.joint Bola Chidi');
 assert.match(r.text,/JOINT CLASH INVITE/,r.text);
 assert.match(r.text,/Ade \+ Bola vs Chidi/,r.text);
 assert.deepEqual(r.mentions,[B,C]);
 assert.equal(p.db.jointInvites[B].foe,C);
});

test('joint mixed name and mention keeps ally/target order',async()=>{
 let p=await setup();
 let r=await say(p,'.joint Bola @c',{mentions:[C]});
 assert.match(r.text,/Ade \+ Bola vs Chidi/,r.text);
 assert.deepEqual(r.mentions,[B,C]);
 p=await setup();
 r=await say(p,'.joint @b Chidi',{mentions:[B]});
 assert.match(r.text,/Ade \+ Bola vs Chidi/,r.text);
 assert.deepEqual(r.mentions,[B,C]);
 assert.equal(p.db.jointInvites[B].foe,C);
});

test('joint unknown or extra name fires no invite',async()=>{
 let p=await setup();
 let r=await say(p,'.joint Bola Nobody');
 assert.doesNotMatch(r.text,/JOINT CLASH INVITE/,r.text);
 assert.deepEqual(p.db.jointInvites||{},{});
 p=await setup();
 r=await say(p,'.joint Bola Chidi Extra');
 assert.doesNotMatch(r.text,/JOINT CLASH INVITE/,r.text);
 assert.deepEqual(p.db.jointInvites||{},{});
 // mention form and reply form stand
 p=await setup();
 r=await say(p,'.joint @b @c',{mentions:[B,C]});
 assert.match(r.text,/Ade \+ Bola vs Chidi/,r.text);
 p=await setup();
 r=await say(p,'.joint Bola',{quotedFrom:C});
 assert.match(r.text,/Ade \+ Bola vs Chidi/,r.text);
});
