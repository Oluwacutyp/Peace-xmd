// Next88 probe: trading-desk folio/watch exact shapes.
// Junk folio qty/avg (1e18/string/negative/NaN, non-object
// holding, 10000 keys) rendered $NaN/absurd paper value and
// a wall of rows; junk watch (5000 entries, objects, dupes)
// rendered a wall and fed a huge price-fetch id list.
// Exact generated shapes: folio plain object, <=20 known-shape
// coin ids, qty in (0,1e9], avg in [0,1e12]; watch <=12
// coin ids, deduped. Real holdings kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import { ALL_COMMANDS } from '../src/registry.js';
const cmd = n => ALL_COMMANDS.find(c => c.name === n);
const prices = { bitcoin:{usd:100000,ngn:150000000,usd_24h_change:2},
  ethereum:{usd:3000,ngn:4500000,usd_24h_change:-1} };
const fetchMock = async url => { const body =
  url.includes('coingecko') ? prices
  : url.includes('gold-api') ? { price: 3600, updatedAtReadable:'now' }
  : { rates:{ NGN:1500, EUR:0.9, GBP:0.8, CNY:7, AED:3.67, ZAR:18 } };
  return new Response(JSON.stringify(body),{status:200,headers:{'content-type':'application/json'}}); };
const ctx = (args=[],u={}) => ({ args, arg:args.join(' '), u, from:'1@s.whatsapp.net',
  peace:{ fetch:fetchMock, db:{users:{},groups:{}} } });

test('doorjunk29: junk folio never renders NaN/absurd/wall', async () => {
  const u = { folio: { bitcoin:{qty:1e18,avg:1e18},
    ethereum:{qty:'banana',avg:-5}, solana:'junk',
    ripple:{qty:-3,avg:NaN}, dogecoin:{qty:0,avg:1} } };
  for (let i=0;i<10000;i++) u.folio['coin'+i]={qty:1,avg:1};
  const r = await cmd('portfolio').run(ctx([],u));
  assert.ok(Object.keys(u.folio).length<=20,
    'folio keys kept: '+Object.keys(u.folio).length);
  for (const [id,h] of Object.entries(u.folio)) {
    assert.ok(h && typeof h==='object', id+' shape');
    assert.ok(h.qty>0 && h.qty<=1e9, id+' qty kept: '+h.qty);
    assert.ok(Number.isFinite(h.avg) && h.avg>=0 && h.avg<=1e12,
      id+' avg kept: '+h.avg);
  }
  assert.doesNotMatch(r.text,/NaN|1000000000000000000/,r.text.slice(0,400));
  assert.ok(r.text.length<4000,'wall: '+r.text.length);
  // junk holding must not block a real add/sell flow
  const u2 = { folio:{ bitcoin:'junk' } };
  const add = await cmd('portfolio').run(ctx(['add','btc','0.01'],u2));
  assert.match(add.text,/Added 0\.01 BTC/,add.text);
  assert.equal(u2.folio.bitcoin.qty,0.01);
  // real holding kept at face
  const u3 = { folio:{ bitcoin:{qty:0.5,avg:90000} } };
  const list = await cmd('portfolio').run(ctx([],u3));
  assert.match(list.text,/\$50,000/,list.text);
  assert.equal(u3.folio.bitcoin.qty,0.5);
  assert.equal(u3.folio.bitcoin.avg,90000);
});

test('doorjunk29: junk watch never walls or fetches huge', async () => {
  const u = { watch: Array.from({length:5000},(_,i)=>'coin'+i) };
  u.watch.push({x:1},'bitcoin','bitcoin',42,'x'.repeat(5000));
  const r = await cmd('desk').run(ctx(['watch','eth'],u));
  assert.ok(u.watch.length<=12,'watch kept: '+u.watch.length);
  assert.ok(u.watch.every(w=>typeof w==='string'&&/^[a-z0-9-]{2,40}$/.test(w)),
    'watch shapes: '+JSON.stringify(u.watch).slice(0,200));
  assert.equal(new Set(u.watch).size,u.watch.length,'watch deduped');
  assert.ok(r.text.length<2000,'wall: '+r.text.length);
  const u2 = { watch:['bitcoin','ethereum'] };
  const r2 = await cmd('desk').run(ctx(['watchlist'],u2));
  assert.match(r2.text,/BTC/,r2.text);
  assert.deepEqual(u2.watch,['bitcoin','ethereum']);
});

test('doorjunk29: junk folio sell/add never internal-errors', async () => {
  const u = { folio:{ bitcoin:{qty:'all',avg:'x'} } };
  const sell = await cmd('portfolio').run(ctx(['sell','btc','all'],u));
  assert.doesNotMatch(sell.text,/NaN|hiccup/,sell.text);
  const u2 = { folio:[1,2,3] };
  const list = await cmd('portfolio').run(ctx([],u2));
  assert.doesNotMatch(list.text,/NaN|hiccup/,list.text);
  assert.ok(u2.folio && typeof u2.folio==='object' && !Array.isArray(u2.folio));
});
