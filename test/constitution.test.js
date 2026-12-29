import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, attributes, questBoard, resolveQuest } from '../src/jianghu.js';
import { ensureConstitution, stress, temper, rollDilemma, chooseDecision,
  tickConsequences, breakthroughBonus, constitutionPowerMult, DILEMMAS } from '../src/constitution.js';
const mk=(rng=()=>0.5)=>new Peace({rng,owner:'owner@s.whatsapp.net'});
const say=async(p,text)=>p.handle({from:'u@s.whatsapp.net',name:'Peace',chat:'g@g.us',text,isGroup:true});

test('constitution defaults, physique by path, strain feeds heart demon',()=>{
  const p=mk(); const u=p.user('u@s.whatsapp.net'); const j=ensureJ(u);
  const c=ensureConstitution(j);
  assert.equal(c.foundation,50); assert.equal(c.strain,0);
  j.path='vampire';
  stress(j,80,'test');
  assert.ok(c.strain>=70); assert.ok(c.heartDemon>0);
  temper(j,{daoHeart:40,strain:-50});
  assert.ok(c.strain<70);
});

test('foundation/strain move power and breakthrough bonus',()=>{
  const p=mk(); const u=p.user('u@s.whatsapp.net'); const j=ensureJ(u);
  const c=ensureConstitution(j);
  c.foundation=100; c.strain=0; c.heartDemon=0; c.daoHeart=100;
  const strong=attributes(u).power, bonusStrong=breakthroughBonus(j);
  assert.ok(constitutionPowerMult(j)>1);
  c.foundation=0; c.strain=100; c.heartDemon=100; c.daoHeart=0;
  assert.ok(attributes(u).power<strong);
  assert.ok(breakthroughBonus(j)<bonusStrong);
});

test('decision choices move karma/body and delayed consequences mature',()=>{
  const p=mk(); const u=p.user('u@s.whatsapp.net'); u.wallet=100000; const j=ensureJ(u);
  const c=ensureConstitution(j);
  c.dilemma=DILEMMAS.find(d=>d.id==='spare');
  const res=chooseDecision(j,u,0); // spare
  assert.ok(res); assert.ok(c.karma>0); assert.equal(c.pending.length,1);
  assert.equal(c.decisions.length,1); assert.equal(c.dilemma,null);
  let lines=[];
  for(let i=0;i<3;i++) lines=tickConsequences(j,u);
  assert.ok(lines.some(l=>/Consequence arrives/.test(l)));
  assert.equal(c.pending.length,0);
});

test('hunger dilemma forced for low-blood system paths',()=>{
  const p=mk(); const u=p.user('u@s.whatsapp.net'); const j=ensureJ(u);
  j.path='werewolf'; j.blood=5;
  assert.equal(rollDilemma(j,()=>0.9).id,'hunger');
  const res=chooseDecision(j,u,1); // endure
  assert.ok(ensureConstitution(j).daoHeart>50);
  assert.ok(res.choice.label.match(/Endure/));
});

test('quest failure stresses constitution',()=>{
  const p=mk(); const u=p.user('u@s.whatsapp.net'); u.wallet=1000000; const j=ensureJ(u);
  const q=questBoard(u,()=>0.5)[4];
  const before=ensureConstitution(j).strain;
  const res=resolveQuest(u,q,0.999);
  assert.equal(res.outcome,'failure');
  assert.ok(ensureConstitution(j).strain>before);
});

test('commands constitution/decision/consolidate/rest flow',async()=>{
  const p=mk(()=>0.1); const u=p.user('u@s.whatsapp.net'); const j=ensureJ(u);
  j.energy=100; j.qi=500;
  assert.match((await say(p,'.constitution')).text,/BODY CONSTITUTION/);
  assert.match((await say(p,'.decision')).text,/DECISION/);
  assert.match((await say(p,'.decision 1')).text,/You chose/);
  assert.match((await say(p,'.decision log')).text,/DECISION LOG/);
  assert.match((await say(p,'.consolidate')).text,/Foundation consolidated/);
  assert.match((await say(p,'.rest')).text,/Rest/);
});
