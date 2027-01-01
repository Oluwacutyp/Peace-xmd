import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>0.9,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const say=(p,text,extra={})=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'g1@g.us',text,isGroup:true,isAdmin:true,botAdmin:true,...extra});

test('syndicate dossier: vault, ranks step, fortress, heat, shield, raid, share, lawyer', async()=>{
 const p=make();
 await say(p,'.gang create Night Owls');
 await say(p,'.gang join night-owls',{from:'b@s.whatsapp.net',name:'Bola'});
 p.withChatScope('g1@g.us',true,()=>{p.db.users['a@s.whatsapp.net'].wallet=100000000;});
 let r=await say(p,'.clan deposit 10000000'); assert.match(r.text,/vault|diamonds/i);
 r=await say(p,'.clan'); assert.match(r.text,/SYNDICATE DOSSIER/); assert.match(r.text,/Tier-/); assert.match(r.text,/75/); assert.ok(r.buttons.length>=3);
 r=await say(p,'.clan ranks'); assert.match(r.text,/Boss.*\+20/s); assert.match(r.text,/Co-Boss.*\+15/s); assert.match(r.text,/Lieutenant.*\+10/s); assert.match(r.text,/Enforcer.*\+5/s);
 r=await say(p,'.clan roster'); assert.match(r.text,/Ada/); assert.doesNotMatch(r.text,/2349047943737/);
 r=await say(p,'.clan promote @b',{mentions:['b@s.whatsapp.net']}); assert.match(r.text,/Enforcer/);
 r=await say(p,'.clan promote @b',{mentions:['b@s.whatsapp.net']}); assert.match(r.text,/Lieutenant/);
 r=await say(p,'.clan demote @b',{mentions:['b@s.whatsapp.net']}); assert.match(r.text,/Enforcer/);
 r=await say(p,'.clan upgrade turrets'); assert.match(r.text,/Turret/i);
 r=await say(p,'.clan upgrade armory'); assert.match(r.text,/Armory/i);
 r=await say(p,'.clan upgrade fortress'); assert.match(r.text,/Tier-/);
 r=await say(p,'.clan shield'); assert.match(r.text,/12h|shield/i);
 r=await say(p,'.clan safehouse'); assert.match(r.text,/Safehouse.*ON/i);
 // rival
 await say(p,'.gang create Day Hawks',{from:'c@s.whatsapp.net',name:'Chidi'});
 p.db.gangs['day-hawks'].treasury=5000000; p.db.gangs['day-hawks'].vaultDiamonds=5000;
 r=await say(p,'.clan raid day-hawks'); assert.match(r.text,/raid|wins|breach/i);
 r=await say(p,'.clan heat'); assert.match(r.text,/heat/i);
 r=await say(p,'.clan lowkey'); assert.match(r.text,/heat/i);
 r=await say(p,'.lawyer'); assert.match(r.text,/lawyer|heat|bounty/i);
 const before=p.withChatScope('g1@g.us',true,()=>p.db.users['b@s.whatsapp.net'].wallet);
 r=await say(p,'.clan share 100000'); assert.match(r.text,/share|each/i); assert.ok(p.withChatScope('g1@g.us',true,()=>p.db.users['b@s.whatsapp.net'].wallet)>before);
 r=await say(p,'.clan withdraw 50000 @b',{mentions:['b@s.whatsapp.net']}); assert.match(r.text,/withdraw/i);
 r=await say(p,'.clan close'); assert.match(r.text,/CLOSED/i);
 r=await say(p,'.gang join night-owls',{from:'d@s.whatsapp.net',name:'Dele'}); assert.match(r.text,/closed|invite/i);
});
test('syndicate permissions: operative cannot withdraw/promote', async()=>{
 const p=make(); await say(p,'.gang create Owls'); await say(p,'.gang join owls',{from:'b@s.whatsapp.net',name:'Bola'});
 p.db.gangs.owls.treasury=100000;
 let r=await say(p,'.clan withdraw 1000',{from:'b@s.whatsapp.net',name:'Bola'}); assert.match(r.text,/Boss|Co-Boss|rank/i);
 r=await say(p,'.clan promote @b',{from:'b@s.whatsapp.net',name:'Bola',mentions:['b@s.whatsapp.net']}); assert.match(r.text,/Boss|Co-Boss|rank/i);
});
