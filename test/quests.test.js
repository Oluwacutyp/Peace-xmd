import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, attributes, questBoard, questChance, resolveQuest } from '../src/jianghu.js';
const mk=(rng=()=>0.5)=>new Peace({rng,owner:'owner@s.whatsapp.net'});
const say=async(p,text,extra={})=>p.handle({from:'u@s.whatsapp.net',name:'Peace',chat:'g@g.us',text,isGroup:true,...extra});

test('attributes derived from stats, talent, path, realm, gear, reputation',()=>{
  const p=mk(); const u=p.user('u@s.whatsapp.net'); const j=ensureJ(u);
  const base=attributes(u);
  assert.ok(base.str>=5 && base.luck>=1 && base.power>0 && base.crit>0);
  j.stats.str+=50; j.stats.luck=40; j.realm=4; j.rep=30;
  j.weapon={name:'Blade',power:200,tier:4,refine:3}; j.path='swordsman'; j.talent={name:'Ancient Bloodline',mult:1.6};
  const strong=attributes(u);
  assert.ok(strong.power>base.power); assert.ok(strong.luck>base.luck);
  assert.ok(strong.social>base.social); assert.ok(strong.gear>base.gear);
});

test('quest board scales to player and chance responds to attributes',()=>{
  const p=mk(()=>0.5); const u=p.user('u@s.whatsapp.net'); const j=ensureJ(u);
  const weak=questBoard(u,()=>0.5);
  assert.equal(weak.length,5);
  assert.ok(weak.every(q=>q.rank&&q.foe>0&&q.reward.cash>0&&q.checks.length>=2));
  const q=weak[2]; const c1=questChance(u,q);
  j.stats.str+=200; j.stats.agi+=200; j.stats.int+=200; j.stats.luck=80; j.realm=6;
  j.weapon={name:'God Blade',power:900,tier:5,refine:5};
  assert.ok(questChance(u,q)>c1);
  const strongBoard=questBoard(u,()=>0.5);
  assert.ok(Math.max(...strongBoard.map(x=>x.foe))>Math.max(...weak.map(x=>x.foe)));
});

test('resolveQuest outcomes: crit, success, partial, failure consequences',()=>{
  const p=mk(); const u=p.user('u@s.whatsapp.net'); u.wallet=1000000; const j=ensureJ(u); j.stones=100;
  const q=questBoard(u,()=>0.5)[0];
  const crit=resolveQuest(u,q,0.001); assert.equal(crit.outcome,'critical');
  const fail=resolveQuest(u,q,0.999); assert.equal(fail.outcome,'failure');
  assert.ok(j.injury>0 || j.rep<0 || j.questLog.length>=2);
  assert.ok(j.questLog.length>=2);
});

test('commands attrs/quests/quest flow',async()=>{
  const p=mk(()=>0.1); const u=p.user('u@s.whatsapp.net'); u.wallet=1000000; const j=ensureJ(u); j.energy=100;
  assert.match((await say(p,'.attrs')).text,/ATTRIBUTES/);
  assert.match((await say(p,'.quests')).text,/QUEST BOARD/);
  assert.match((await say(p,'.quest accept 1')).text,/accepted|QUEST/);
  const r=await say(p,'.quest attempt');
  assert.match(r.text,/CRITICAL|SUCCESS|PARTIAL|FAILED/);
  assert.match((await say(p,'.quest log')).text,/QUEST LOG/);
});
