import test from 'node:test'; import assert from 'node:assert';
import { ALL_COMMANDS, CATEGORIES, menu } from '../src/registry.js';
import { findCommands } from '../src/groupfocus.js';
const cmd = n => ALL_COMMANDS.find(c => c.name === n);
const prices = { bitcoin:{usd:100000,ngn:150000000,usd_24h_change:2},
  ethereum:{usd:3000,ngn:4500000,usd_24h_change:-1}, solana:{usd:200,ngn:300000,usd_24h_change:5},
  binancecoin:{usd:600,ngn:900000,usd_24h_change:0}, ripple:{usd:2,ngn:3000,usd_24h_change:1} };
const fetchMock = async url => { const body =
  url.includes('coingecko') ? prices
  : url.includes('gold-api') ? { price: 3600, updatedAtReadable:'now' }
  : { rates:{ NGN:1500, EUR:0.9, GBP:0.8, CNY:7, AED:3.67, ZAR:18 } };
  return new Response(JSON.stringify(body),{status:200,headers:{'content-type':'application/json'}}); };
const ctx = (args=[],u={}) => ({ args, arg:args.join(' '), u, from:'1@s.whatsapp.net',
  peace:{ fetch:fetchMock, db:{users:{},groups:{}} } });
test('desk doors exist, trading category, census', () => {
  for (const n of ['desk','portfolio','forex','goldprice','crypto'])
    assert.equal(cmd(n).category,'trading',n);
  assert.ok(CATEGORIES.includes('trading'));
  assert.match(menu('trading').text,/\.portfolio/);
  assert.equal(ALL_COMMANDS.length,3698);
});
test('finder: crypto/portfolio/fx/gold land on desk doors', () => {
  for (const [q,want] of [['crypto','crypto'],['my portfolio','portfolio'],
    ['fx rates','forex'],['gold price','goldprice'],['trading desk','desk']])
    assert.ok(findCommands(q,5).some(h=>h.name===want),q);
});
test('desk + forex + gold live-shaped', async () => {
  assert.match((await cmd('desk').run(ctx())).text,/TRADING DESK[\s\S]*BTC[\s\S]*USD\/NGN[\s\S]*XAUUSD/);
  assert.match((await cmd('forex').run(ctx(['100','eur']))).text,/100 EUR = \*₦166,667\*/);
  assert.match((await cmd('goldprice').run(ctx(['10']))).text,/10g =/);
});
test('portfolio add/list/sell PnL exact', async () => {
  const u={};
  await cmd('portfolio').run(ctx(['add','btc','0.01'],u));
  assert.equal(u.folio.bitcoin.qty,0.01); assert.equal(u.folio.bitcoin.avg,100000);
  const list=await cmd('portfolio').run(ctx([],u));
  assert.match(list.text,/PORTFOLIO[\s\S]*\$1,000/);
  const sold=await cmd('portfolio').run(ctx(['sell','btc','all'],u));
  assert.match(sold.text,/Sold 0.01 BTC/); assert.deepEqual(u.folio,{});
  assert.match((await cmd('portfolio').run(ctx([],u))).text,/empty/);
});
test('crypto symbol btc works, buttons are doors', async () => {
  const r=await cmd('crypto').run(ctx(['btc']));
  assert.match(r.text,/\*BTC\* \$100,000\.00/); assert.ok(r.buttons.some(b=>b.id==='.desk'));
});
