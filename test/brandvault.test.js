import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const make=(rng=()=>0.9)=>new Peace({owner:'owner@s.whatsapp.net',rng,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const say=(p,text,extra={})=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'g1@g.us',text,isGroup:true,isAdmin:true,botAdmin:true,...extra});
const wallet=(p,jid)=>p.withChatScope('g1@g.us',true,()=>p.db.users[jid].wallet);
const setWallet=(p,jid,n)=>p.withChatScope('g1@g.us',true,()=>{p.db.users[jid].wallet=n;});

test('branding hierarchy: Peace Military Command HQ, Galaxy wallet/clan surfaces', async()=>{
 const p=make(); await say(p,'.gang create Night Owls');
 let r=await say(p,'.hq'); assert.match(r.text,/PEACE MILITARY COMMAND/); assert.match(r.text,/Galaxy/);
 r=await say(p,'.clan'); assert.match(r.text,/Galaxy Syndicate Command|PEACE MILITARY COMMAND/);
 r=await say(p,'.wallet'); assert.match(r.text,/GALAXY/);
});

test('clan personal vault: deposit/withdraw own only, immune rob/clash, wallet shows it', async()=>{
 const p=make(); await say(p,'.gang create Night Owls');
 await say(p,'.gang join night-owls',{from:'b@s.whatsapp.net',name:'Bola'});
 setWallet(p,'a@s.whatsapp.net',10000000); setWallet(p,'b@s.whatsapp.net',10000000);
 let r=await say(p,'.clan vault deposit 4000000'); assert.match(r.text,/personal vault/i);
 assert.equal(p.db.gangs['night-owls'].personalVaults['a@s.whatsapp.net'],4000000);
 r=await say(p,'.clan vault'); assert.match(r.text,/immune/i); assert.match(r.text,/nuke/i);
 r=await say(p,'.wallet'); assert.match(r.text,/Clan vault/);
 // boss cannot touch Bola's vault; Bola deposits own
 await say(p,'.clan vault deposit 3000000',{from:'b@s.whatsapp.net',name:'Bola'});
 r=await say(p,'.clan vault withdraw 1000000 @b',{mentions:['b@s.whatsapp.net']});
 assert.equal(p.db.gangs['night-owls'].personalVaults['b@s.whatsapp.net'],3000000);
 // rob + clash only touch wallet/bank, never personal vault
 await say(p,'.gang create Day Hawks',{from:'c@s.whatsapp.net',name:'Chidi'});
 setWallet(p,'c@s.whatsapp.net',10000000);
 p.withChatScope('g1@g.us',true,()=>{p.db.users['c@s.whatsapp.net'].items={pistol:1};p.db.users['c@s.whatsapp.net'].ammo=9;});
 r=await say(p,'.rob @a vault',{from:'c@s.whatsapp.net',name:'Chidi',mentions:['a@s.whatsapp.net']});
 assert.equal(p.db.gangs['night-owls'].personalVaults['a@s.whatsapp.net'],4000000);
 r=await say(p,'.clash @a',{from:'c@s.whatsapp.net',name:'Chidi',mentions:['a@s.whatsapp.net']});
 assert.equal(p.db.gangs['night-owls'].personalVaults['a@s.whatsapp.net'],4000000);
 // withdraw own works
 const before=wallet(p,'a@s.whatsapp.net');
 r=await say(p,'.clan vault withdraw 1000000'); assert.match(r.text,/personal vault/i);
 assert.equal(p.db.gangs['night-owls'].personalVaults['a@s.whatsapp.net'],3000000);
 assert.ok(wallet(p,'a@s.whatsapp.net')>before);
 // leaving returns vault to bank — never stranded/hostage
 r=await say(p,'.gang leave',{from:'b@s.whatsapp.net',name:'Bola'});
 assert.ok(!p.db.gangs['night-owls'].personalVaults['b@s.whatsapp.net']);
});

test('clan raid breach: stronger clan cracks personal vaults, capped, shield blocks', async()=>{
 let ri=0; const p=make(()=>[0.99,0.99,0.1][ri++]??0.1); await say(p,'.gang create Night Owls');
 await say(p,'.gang join night-owls',{from:'b@s.whatsapp.net',name:'Bola'});
 setWallet(p,'a@s.whatsapp.net',50000000);
 await say(p,'.clan vault deposit 10000000');
 await say(p,'.gang create Day Hawks',{from:'c@s.whatsapp.net',name:'Chidi'});
 setWallet(p,'c@s.whatsapp.net',50000000);
 await say(p,'.clan vault deposit 10000000',{from:'c@s.whatsapp.net',name:'Chidi'});
 p.db.gangs['day-hawks'].treasury=5000000;
 // make Night Owls overwhelmingly stronger
 p.db.gangs['night-owls'].armory=5000; p.db.gangs['night-owls'].fortressTier=50;
 let r=await say(p,'.clan raid day-hawks');
 assert.match(r.text,/personal vault/i);
 const left=p.db.gangs['day-hawks'].personalVaults['c@s.whatsapp.net'];
 assert.ok(left<10000000 && left>=7500000, 'breach capped at 25%: '+left);
 // shield blocks breach entirely
 p.db.gangs['day-hawks'].shieldUntil=Date.now()+3600e3;
 const beforeShield=p.db.gangs['day-hawks'].personalVaults['c@s.whatsapp.net'];
 r=await say(p,'.clan raid day-hawks'); assert.match(r.text,/shield/i);
 assert.equal(p.db.gangs['day-hawks'].personalVaults['c@s.whatsapp.net'],beforeShield);
});
