import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, qiNeed } from '../src/jianghu.js';
import { ensureCultivation, dualSync, bodyNeed } from '../src/constitution.js';
const mk = (rng=()=>0.1)=>{const p=new Peace({rng,owner:'owner@s.whatsapp.net'});p.db.realmLinks['g@g.us']='arena';return p;};
const say=(p,text)=>p.handle({from:'u@s.whatsapp.net',name:'Peace',chat:'g@g.us',text,isGroup:true});

test('minor breakthrough needs no quest; major Stage9 does', async()=>{
  const p=mk(),u=p.user('u@s.whatsapp.net'),j=ensureJ(u);
  j.stage=3;j.qi=qiNeed(j);
  assert.match((await say(p,'.breakthrough')).text,/BREAKTHROUGH/); assert.equal(j.stage,4);
  j.stage=9;j.qi=qiNeed(j);
  assert.match((await say(p,'.breakthrough')).text,/Major realm/); assert.equal(j.stage,9);
  await say(p,'.trial start'); assert.ok(j.trial);
  j.quests[j.trial.kind]=(j.quests[j.trial.kind]||0)+j.trial.need;
  await say(p,'.trial claim');
  assert.match((await say(p,'.breakthrough')).text,/BREAKTHROUGH/); assert.equal(j.realm,1); assert.equal(j.stage,1);
});
test('dual never backfills at any price; sessions split one budget', async()=>{
  const p=mk(),u=p.user('u@s.whatsapp.net'),j=ensureJ(u),c=ensureCultivation(j);
  c.bodyStage=3;j.stage=1;j.stones=100;
  const r=await say(p,'.culttype dual');
  assert.equal(c.cultType,'dual'); assert.equal(j.stage,1); assert.equal(j.stones,100); assert.match(r.text,/no stages align|Qi track/);
  c.bodyStage=5; assert.equal(dualSync(j),null); assert.equal(j.stage,1); c.bodyStage=3;
  const qi0=j.qi,be0=c.bodyExp;
  const r2=await say(p,'.cultivate'); assert.ok(j.qi>qi0); assert.ok(c.bodyExp>be0); assert.match(r2.text,/Dual:/);
  const qi1=j.qi,be1=c.bodyExp;
  const r3=await say(p,'.bodytrain'); assert.ok(c.bodyExp>be1); assert.ok(j.qi>qi1||j.bankedQi>0); assert.match(r3.text,/Dual:/);
  const prof=await say(p,'.cultivator');
  assert.match(prof.text,/Qi track:/); assert.match(prof.text,/Body track:/); assert.match(prof.text,/minor — no quest/);
});
test('body minor no quest, body major quest-gated', async()=>{
  const p=mk(),u=p.user('u@s.whatsapp.net'),j=ensureJ(u),c=ensureCultivation(j);
  c.bodyExp=bodyNeed(c);
  assert.match((await say(p,'.bodybreakthrough')).text,/BODY BREAKTHROUGH/); assert.equal(c.bodyStage,2);
  c.bodyStage=9;c.bodyExp=bodyNeed(c);
  assert.match((await say(p,'.bodybreakthrough')).text,/Major body realm/);
});
test('system minor level promotes without quest', async()=>{
  const p=mk(),u=p.user('u@s.whatsapp.net'),j=ensureJ(u);
  j.system='vampire';j.sysLevel=3;j.sysXp=300;
  assert.match((await say(p,'.system promote')).text,/Lv4/);
});
