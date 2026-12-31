import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { pulseTick } from '../src/pulse.js';
import { SendQueue } from '../src/corepack.js';
const O='2348000000000@s.whatsapp.net', G1='111@g.us', G2='222@g.us';
test('pulse: two realms, events never cross (audit P0)', async () => {
  const p=new Peace({owner:O,rng:()=>0.5});
  for(const g of [G1,G2]) await p.handle({from:O,chat:g,isGroup:true,isAdmin:true,text:'.worldpulse on'});
  // distinct raid bosses per realm
  for(const [g,name] of [[G1,'AlphaBoss'],[G2,'BetaBoss']]) {
    await p.handle({from:O,chat:g,isGroup:true,text:'.world'});
    p.withChatScope(g,true,()=>{p.db.world.raid={name,tier:'Rare',level:5,hp:100,icon:'👹',spawnedAt:1};p.db.world.chronicle=[];p.db.world.prices={};}); }
  const sent=[]; await pulseTick(p,async(c,t)=>sent.push([c,t]));
  assert.ok(sent.some(([c,t])=>c===G1&&/AlphaBoss/.test(t)));
  assert.ok(sent.some(([c,t])=>c===G2&&/BetaBoss/.test(t)));
  assert.ok(!sent.some(([c,t])=>c===G1&&/BetaBoss/.test(t)),'no cross-realm leak');
  assert.ok(!sent.some(([c,t])=>c===G2&&/AlphaBoss/.test(t)));
});
test('queue: independent chats progress, same chat ordered', async () => {
  const q=new SendQueue({delay:()=>0,taskTimeoutMs:2000,concurrency:4});
  const order=[];
  const slow=q.enqueue(async()=>{await new Promise(r=>setTimeout(r,80));order.push('slow');},'a@g.us');
  const fast=q.enqueue(async()=>{order.push('fast');return 1;},'b@g.us');
  assert.equal(await fast,1); await slow;
  assert.deepEqual(order,['fast','slow']);
});
test('schema version + ticket id/status', async () => {
  const p=new Peace({owner:O});
  assert.equal(p.db.schemaVersion,2);
  const r=await p.handle({from:O,chat:O,text:'.support wallet button broken'});
  assert.match(r.text,/Ticket \*T1\*/);
  const s=await p.handle({from:O,chat:O,text:'.ticket T1'});
  assert.match(s.text,/status \*open\*/);
});
test('health public minimal, antiforeign LID-safe (source pins)', () => {
  const src=fs.readFileSync(new URL('../src/whatsapp.js',import.meta.url),'utf8');
  assert.match(src,/Public liveness only/);
  assert.match(src,/jidOf\(p\)\.endsWith\('@s\.whatsapp\.net'\)/);
});
