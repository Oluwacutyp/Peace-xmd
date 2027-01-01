import test from 'node:test'; import assert from 'node:assert';
import { sceneReply } from '../src/scenecard.js';
import { slotCardSvg, slotReply } from '../src/slotcard.js';
import { walletCardSvg, balanceCardSvg, profileCardSvg, forbesCardSvg, svgMedia } from '../src/walletcard.js';
import { powerBreakdown, arsenalLine, blockMath, applyLosses, lossesLine, battleReport } from '../src/battlereport.js';
const BIDI=/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/;
test('slot/scene payload law',()=>{
  const svg=slotCardSvg({spin:['__proto__','constructor','🍒'],bet:10,win:5,mult:1e21,wallet:100,name:'Evil\u202e\nFake'});
  assert.doesNotMatch(svg,/undefined|1e\+21|1000000000000000000000/); assert.doesNotMatch(svg,BIDI);
  const r=slotReply({spin:['🍒','🍒','🍒'],bet:100,win:500,mult:5,wallet:900,name:'Ada'});
  assert.match(r.text,/Won ₦500 \(5×\)/); assert.match(r.buttons[0],/\.slots 100/);
  const s=sceneReply({title:'Office'},'cap\u202e'+'x'.repeat(5000),Array(100).fill('b'.repeat(500)));
  assert.ok(s.text.length<=4096); assert.doesNotMatch(s.text,BIDI);
  assert.ok(Array.isArray(s.buttons)&&s.buttons.length<=3&&s.buttons.every(b=>b.length<=120));
  const ok=sceneReply({title:'Office'},'Work done',['.work','.rest']);
  assert.equal(ok.text,'Work done'); assert.equal(sceneReply({},'a\nb',[]).text,'a\nb'); assert.deepEqual(ok.buttons,['.work','.rest']);
});
test('wallet card law',()=>{
  for(const f of [walletCardSvg,balanceCardSvg,profileCardSvg]) assert.doesNotThrow(()=>f(null));
  const svg=walletCardSvg({name:'Evil\u202e\nFake',career:'x'.repeat(500),netWorth:-1e21,wallet:NaN,bank:Infinity,level:'<script>',heat:33.9});
  assert.doesNotMatch(svg,BIDI); assert.doesNotMatch(svg,/<script>|-\d|NaN|Infinity/); assert.match(svg,/BOUNTY HEAT 33%/);
  assert.doesNotMatch(forbesCardSvg([{name:'A\u202eB',worth:-5}]),BIDI);
  assert.match(walletCardSvg({name:'Ada',netWorth:9000000,wallet:100}),/₦9,000,000/);
  const m=svgMedia('<svg></svg>','c\u202e'+'x'.repeat(5000));
  assert.ok(m.caption.length<=4096); assert.doesNotMatch(m.caption,BIDI);
  assert.equal(svgMedia(null,null).buffer.length,0);
});
test('battle report law',()=>{
  assert.doesNotThrow(()=>powerBreakdown(null,null,null));
  const p=powerBreakdown({items:{w:-100,x:2},units:{m:-50,n:3},armouryLv:NaN,sfLv:Infinity},
    {m:{atk:10,def:10},n:{atk:2,def:3}},id=>id==='x'?{atk:5,def:5,cat:'weapons'}:null);
  assert.ok(p.atk>=0&&p.def>=0&&p.weapons===2&&Number.isFinite(p.mult));
  assert.doesNotMatch(arsenalLine([{items:{'__proto__':5,constructor:3,sword:2}}],id=>id==='sword'?{name:'Sword'}:null),/function Object|\[object/);
  assert.match(arsenalLine([{items:{sword:2}}],()=>({name:'Sword'})),/Sword x2/);
  const b=blockMath([{units:{safecracker:-10}}],{units:{bodyguard:-100}});
  assert.deepEqual([b.blockPct,b.cutPct,b.netPct],[0,0,0]);
  assert.deepEqual(blockMath([{units:{safecracker:2}}],{units:{bodyguard:16}}),{blockPct:20,cutPct:6,netPct:14,bg:16,sc:2});
  let u={units:{m:'10',n:NaN,o:-5}}; assert.doesNotThrow(()=>applyLosses(u,Infinity,()=>NaN,{}));
  assert.ok(Object.values(u.units).every(v=>Number.isFinite(v)&&v>=0));
  assert.doesNotMatch(lossesLine([['__proto__',-5],['x'.repeat(500),NaN]],{}),/\[object|-5|NaN/);
  const rep=battleReport({title:'T\u202e',attackerName:'A\u202e\nFake',defenderName:'B',atk:null,def:{},
    rollA:NaN,rollD:Infinity,arsenalA:'x'.repeat(5000),arsenalD:'y',lossesA:null,lossesD:[],
    UNITS:{},fmt:v=>String(v),extra:Array(100).fill('z'.repeat(500))});
  assert.doesNotMatch(rep,BIDI); assert.doesNotMatch(rep,/NaN|Infinity/); assert.ok(rep.length<=4096);
});
