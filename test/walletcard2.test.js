import test from 'node:test';
import assert from 'node:assert/strict';
import { walletCardSvg, balanceCardSvg } from '../src/walletcard.js';
import { Peace } from '../src/engine.js';

const d = { name:'Ada', level:9, career:'Trader', wallet:100000, bank:200000,
  safe:30000, clanVault:40000, clanName:'Peacethefirst', assets:500000,
  land:150000, items:50000, cars:100000, units:50000, galaxy:150000,
  netWorth:870000, stones:12, qi:34, cores:5, realm:2, heat:73,
  tier:'Gold', title:'Galaxy Sovereign', location:'Lekki, Lagos' };

test('wallet image: full net-worth breakdown, true heat, tier/title/location', () => {
  const svg = walletCardSvg(d);
  for (const s of ['870,000','SAFE','30,000','CLAN VAULT','40,000','Peacethefirst',
    'LAND','ITEMS','CARS','UNITS','BOUNTY HEAT 73%','Gold','Galaxy Sovereign','Lekki'])
    assert.match(svg, new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')), s);
});

test('balance card: bank-focused distinct card, liquid vs sealed', () => {
  const svg = balanceCardSvg(d);
  for (const s of ['BALANCE','200,000','300,000','LIQUID','SEALED','870,000'])
    assert.match(svg, new RegExp(s), s);
  assert.notEqual(svg, walletCardSvg(d));
});

test('.wallet/.balance/.bal/.bank native card image + meaning buttons + net worth', async () => {
  const p = new Peace({}); const A='a@s.whatsapp.net';
  const u = p.user(A,'Ada'); Object.assign(u,{wallet:100000,bank:200000,safe:30000,level:9});
  u.land={}; u.items={}; u.cars={}; u.units={};
  for (const c of ['.wallet','.balance','.bal','.bank']) {
    const r = await p.handle({from:A,name:'Ada',chat:'g@g.us',isGroup:true,text:c});
    assert.equal(r.nativeCard, true, c);
    assert.equal(r.media?.mimetype, 'image/svg+xml', c);
    assert.match(r.media.buffer.toString(), /NET WORTH|BALANCE/, c);
    assert.match(r.text, /Net worth/, c);
    assert.ok(r.buttons?.length >= 3, c);
    assert.ok(r.buttons.every(b => !String(b.label).startsWith('.')), c);
  }
  const b = await p.handle({from:A,name:'Ada',chat:'g@g.us',isGroup:true,text:'.bank'});
  assert.match(b.media.buffer.toString(), /BALANCE/);
  assert.match(b.cardTitle, /Balance/);
});
