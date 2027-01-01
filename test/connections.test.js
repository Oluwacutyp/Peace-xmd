import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { netWorthOf, heatOf, addHeat, payFrom, SYSTEMS } from '../src/connections.js';

const A='2348000000001@s.whatsapp.net', B='2348000000002@s.whatsapp.net';
const mk=(rng=()=>0.99)=>new Peace({owner:'2348065574087',rng});
const say=(p,from,text,mentions=[])=>p.handle({from,name:from===A?'Ada':'Bola',chat:'',isGroup:false,text,mentions});

test('census: every major system declares its connections',()=>{
  for(const s of ['economy','forces','geography','syndicate','galaxy','careers','shop','land','cars','games','season','nuke','admin','ai','media','realms','pulse'])
    assert.ok(SYSTEMS[s]?.length>=3, `${s} under-connected`);
});

test('one net worth: wallet=leaderboard=profile=titles incl clan vault+cars+units',async()=>{
  const p=mk(); const u=p.user(A,'Ada');
  u.wallet=1000;u.bank=2000;u.safe=3000;u.land={yaba:1};u.items={pistol:1};u.cars={camry:1};u.units={bodyguard:2};
  p.db.gangs={g1:{id:'g1',name:'Wolves',members:[A],personalVaults:{[A]:7000}}};
  const nw=netWorthOf(p.db,A,u);
  assert.equal(nw.clanVault,7000); assert.ok(nw.cars>0&&nw.units>0&&nw.assets>0);
  const w=await say(p,A,'.wallet'); assert.match(w.text,new RegExp('Net worth ₦'+nw.total.toLocaleString('en-NG')));
  const lb=await say(p,A,'.leaderboard'); assert.match(lb.text||lb.media?.caption||'',new RegExp('₦'+nw.total.toLocaleString('en-NG')));
  const pr=await say(p,A,'.profile'); assert.match(pr.text,new RegExp('Net worth ₦'+nw.total.toLocaleString('en-NG')));
});

test('one heat: crime heat and galaxy bounty/chaos are the same number',()=>{
  const u={heat:10,jianghu:{bounty:2,chaos:5}};
  assert.equal(heatOf(u),44); // max(10, 2*12+5*4)
  addHeat(u,10); assert.equal(u.heat,54); assert.equal(heatOf(u),54);
});

test('payFrom: bank fallback everywhere, never silent, never overdraws',()=>{
  const u={wallet:100,bank:900};
  assert.deepEqual(payFrom(u,500),{ok:true,pull:400});
  assert.equal(u.wallet,0);assert.equal(u.bank,500);
  assert.equal(payFrom(u,10015).ok,false); assert.equal(u.bank,500);
});

test('clash/shoot/joint face forces + insurance/bunker/tithe like rob',async()=>{
  const p=mk(()=>0.99); const a=p.user(A,'Ada'), b=p.user(B,'Bola');
  a.wallet=5000000;a.items={plasma:1};a.ammo=10;a.units={assassin:10};a.created=Date.now()-9*864e5;
  b.wallet=1000000;b.insured=true;b.created=Date.now()-9*864e5;
  p.db.gangs={g1:{id:'g1',name:'Wolves',members:[A],treasury:0,personalVaults:{}}};
  const before=b.wallet;
  const r=await say(p,A,'.clash @x',[B]);
  assert.ok(b.wallet<before); assert.equal(b.insured,false,'insurance consumed by clash');
  assert.ok((p.db.gangs.g1.treasury||0)>0,'tithe paid on clash');
  assert.match(r.text||r.media?.caption||'',/heat|Police|EFCC|FBI|escaped|intercept/i);
});

test('hire/train/armoury/gold use bank fallback like buy',async()=>{
  const p=mk(); const u=p.user(A,'Ada'); u.wallet=1000;u.bank=10000000;
  const r=await say(p,A,'.hire bodyguard 2');
  assert.match(r.text,/Hired 2/); assert.match(r.text,/bank/i);
  const g=await say(p,A,'.buygold'); assert.match(g.text,/GOLD TIER/);
});

test('sellall cannot keep ammo for weapons sold; insurance qty capped',async()=>{
  const p=mk(); const u=p.user(A,'Ada'); u.wallet=10000000;
  await say(p,A,'.buy pistol'); assert.ok(u.ammo>0);
  await say(p,A,'.sellall'); assert.equal(u.ammo,0);
  const w0=u.wallet; await say(p,A,'.buy insurance 5');
  assert.equal(u.insured,true); assert.ok(w0-u.wallet<=500000,'only one insurance charged');
});

test('work/mine read geography price + fatigue + career, ledger records economy',async()=>{
  const p=mk(()=>0.5); const u=p.user(A,'Ada');
  u.items={pickaxe:1}; u.geo={node:'ikoyi',since:Date.now()}; u.fatigue=0;
  const r=await say(p,A,'.mine'); assert.match(r.text,/Ikoyi|price/i);
  const types=(p.db.eventLog||[]).map(e=>e.type);
  assert.ok(types.some(t=>/mine|work|economy/.test(t)), JSON.stringify(types));
});

test('charsave codes are signed: forged mint rejected, real export imports',async()=>{
  const p=mk(); const u=p.user(A,'Ada'); u.wallet=123456;
  const exp=await say(p,A,'.charsave export');
  const code=(exp.text.match(/PEACE1\.[A-Za-z0-9_-]+\.[0-9a-f]+/)||[])[0];
  assert.ok(code && code.split('.')[2].length===16, exp.text);
  const forgedPayload=Buffer.from(JSON.stringify({v:1,name:'Ada',wallet:10015100159,jianghu:{realm:9,stage:9},originRealm:'arena',nonce:'freshnonce1',trust:'trusted'})).toString('base64url');
  const {createHash}=await import('node:crypto');
  const forged=`PEACE1.${forgedPayload}.${createHash('sha256').update(forgedPayload).digest('hex').slice(0,8)}`;
  const bad=await say(p,B,`.charsave import ${forged}`);
  assert.match(bad.text,/Signature|Usage/); assert.notEqual(p.user(B).wallet,10015100159);
  const good=await say(p,B,`.charsave import ${code}`);
  assert.match(good.text,/imported/i);
});
test('market round-trip cannot mint (slippage+fee+treasury)', async () => {
  const p = mk(() => 0.5);
  const u = p.user(A, 'Ada'); u.wallet = 500_000_000;
  u.jianghu = { ...(u.jianghu || {}), stones: 0, mats: {}, cores: 0 };
  await say(p, A, '.market buy stones 1000');
  await say(p, A, '.market sell stones 1000');
  assert.ok(u.wallet < 500_000_000, `round trip lost money: ${u.wallet}`);
  assert.equal(u.jianghu.stones, 0);
});
test('lawyer burns personal heat and sets retainer', async () => {
  const p = mk(() => 0.5);
  const u = p.user(A, 'Ada'); u.wallet = 5_000_000; u.bank = 0; u.heat = 60;
  const r = await say(p, A, '.lawyer');
  assert.match(r.text, /Retainer 7d/); assert.equal(u.heat, 35); assert.ok(u.lawyerUntil > Date.now());
});
test('jail blocks physical systems beyond crime names', async () => {
  const p = mk(() => 0.5);
  const u = p.user(A, 'Ada'); u.jailUntil = Date.now() + 3600e3;
  const r = await say(p, A, '.mine');
  assert.match(r.text, /cell|jail/i);
});
