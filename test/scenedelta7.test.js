// Scene-delta-door bunker: sealed/open is a scene with consequences,
// not a panel line. Exact remaining, durability, exit/retreat door.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>0.9,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const say=(p,text,extra={})=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'g1@g.us',text,isGroup:true,isAdmin:true,botAdmin:true,...extra});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
const rows=r=>(r.list?.sections||[]).flatMap(s=>s.rows||[]).map(x=>x.id);
async function hostGuest(p){
  await say(p,'.gang create Night Owls');
  await say(p,'.gang create Day Hawks',{from:'c@s.whatsapp.net',name:'Chidi'});
  await say(p,'.bunker @c',{mentions:['c@s.whatsapp.net']});
  return p.db.gangs['night-owls'];
}
test('scenedelta7: sealed bunker narrates lockdown, exact clock, exit door',async()=>{
  const p=make(); const g=await hostGuest(p);
  g.bunker.blast=2; g.bunker.guests[0].until=Date.now()+(5*60+30)*60000;
  const r=await say(p,'.bunker');
  assert.match(r.text,/SEALED/i);
  assert.match(r.text,/5h 30m/);                    // minute-true, not ceil-hours
  assert.match(r.text,/2\/3 Blast Defenses/);       // durability
  assert.match(r.text,/75%/);                       // charged consequence
  assert.match(r.text,/25%|doors.only/i);           // spent-charge consequence
  assert.match(r.text,/Chidi/);
  assert.match(r.text,/\.exit bunker/);             // exact exit door
  assert.ok(ids(r).includes('.bunker extend'),'extend commit door while sealed');
  assert.ok(rows(r).includes('.bunker repair'),'quick-menu repair row');
  assert.ok(rows(r).includes('.exit bunker'),'quick-menu exit row');
});
test('scenedelta7: open bunker narrates hatch, unlocked, exposure, retreat',async()=>{
  const p=make(); await say(p,'.gang create Night Owls');
  const g=p.db.gangs['night-owls']; g.bunker.blast=3;
  const r=await say(p,'.bunker');
  assert.match(r.text,/OPEN|UNSEALED|hatch/i);
  assert.doesNotMatch(r.text,/SEALED —|doors sealed/i);
  assert.match(r.text,/Guest Slot: 0\/1/);
  assert.match(r.text,/expos|no guest|nobody.*shelter|unprotected/i);
  assert.match(r.text,/\.bunker @ally/);            // retreat/pull-in door
  assert.ok(!ids(r).includes('.bunker extend'),'no dead extend door, no guests');
  assert.ok(!ids(r).includes('.bunker repair'),'no dead repair door at full blast');
  assert.ok(rows(r).length>=3,'quick-menu rows');
});
test('scenedelta7: spent blast is a durability warning with exact repair cost',async()=>{
  const p=make(); const g=await hostGuest(p);
  g.bunker.blast=0; g.treasury=200000;
  const r=await say(p,'.bunker');
  assert.match(r.text,/0\/3 Blast Defenses/);
  assert.match(r.text,/spent|spent charges|doors.only|25%/i);
  assert.match(r.text,/1,500,000|₦1,500,000/);     // 3 charges x 500k exact
  assert.ok(ids(r).includes('.bunker repair'),'repair is the committing door');
});
test('scenedelta7: exit and pull-in narrate what changed and exposure',async()=>{
  const p=make(); await say(p,'.gang create Night Owls');
  await say(p,'.gang create Day Hawks',{from:'c@s.whatsapp.net',name:'Chidi'});
  let r=await say(p,'.bunker @c',{mentions:['c@s.whatsapp.net']});
  assert.match(r.text,/ALLIED BUNKER SHIELD ACTIVATED/i);
  assert.match(r.text,/SEALED|sealed/i);
  assert.match(r.text,/75%/);
  assert.match(r.text,/12h/);
  r=await say(p,'.exit bunker',{from:'c@s.whatsapp.net',name:'Chidi'});
  assert.match(r.text,/left|outside/i);
  assert.match(r.text,/expos|protection ended|no longer/i);
  assert.match(r.text,/Guest Slot: 0\/1/);
  assert.ok(ids(r).includes('.wallet')||ids(r).includes('.bunker'),'next door after exit');
});
