// Trading desk — live crypto / FX / gold, paper portfolio.
// Owner 2027-01-02: "I won't be able to find the crypto command…
// live portfolio, FX, trading desk". Audit found ONE buried door:
// .crypto in 'search', no aliases, symbol ids only (btc failed),
// no portfolio/FX/gold desk at all. This module is the desk:
// its own 'trading' category (menu door + icon), finder synonyms,
// live prices (CoinGecko / open.er-api / gold-api, all keyless,
// verified live 2027-01-02), paper portfolio with real PnL math.
// Paper only: no real-money routing, no keys, nothing custodial.
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

export const COINS = { btc: 'bitcoin', bitcoin: 'bitcoin', eth: 'ethereum',
  ethereum: 'ethereum', sol: 'solana', solana: 'solana', bnb: 'binancecoin',
  xrp: 'ripple', ripple: 'ripple', doge: 'dogecoin', dogecoin: 'dogecoin',
  ada: 'cardano', cardano: 'cardano', ton: 'the-open-network',
  usdt: 'tether', tether: 'tether', usdc: 'usd-coin', trx: 'tron',
  tron: 'tron', link: 'chainlink', chainlink: 'chainlink',
  matic: 'matic-network', dot: 'polkadot', ltc: 'litecoin',
  litecoin: 'litecoin', shib: 'shiba-inu', pepe: 'pepe', sui: 'sui',
  near: 'near', apt: 'aptos', arb: 'arbitrum', op: 'optimism' };
export const coinId = s => COINS[String(s || '').toLowerCase()] ||
  (/^[a-z0-9-]{2,40}$/.test(String(s || '').toLowerCase())
    ? String(s).toLowerCase() : null);
const TOP = ['bitcoin', 'ethereum', 'solana', 'binancecoin', 'ripple'];
export const SYM = { bitcoin: 'BTC', ethereum: 'ETH', solana: 'SOL',
  binancecoin: 'BNB', ripple: 'XRP' };
const cache = new Map(); // bounded, 60s — 256MB host law
async function getJSON(ctx, url) {
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < 60000) return hit.j;
  const res = await ctx.peace.fetch(url,
    { signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`source returned ${res.status}`);
  const j = await res.json();
  if (cache.size > 40) cache.clear();
  cache.set(url, { at: Date.now(), j });
  return j;
}
export async function coinPrices(ctx, ids) {
  const j = await getJSON(ctx, 'https://api.coingecko.com/api/v3/simple/price?ids=' +
    ids.join(',') + '&vs_currencies=usd,ngn&include_24hr_change=true');
  return j;
}
// Sensible decimals (retap: SOL printed 4dp, XRP 6dp — noise,
// not precision). >=$10: cents. $0.01-$10: 4dp. Sub-cent: 6-8dp.
// Trailing zeros trim to at least cents: $2.50, $87.12, $0.5235.
export const fmtUsd = n => { const v = Number(n);
  if (!Number.isFinite(v)) return '$0.00';
  const a = Math.abs(v);
  const dp = a >= 10 ? 2 : a >= 0.01 ? 4 : a >= 0.0001 ? 6 : 8;
  let out = v.toLocaleString('en-US',
    { minimumFractionDigits: dp, maximumFractionDigits: dp });
  if (dp > 2) out = out.replace(/0+$/, '').replace(/\.$/, '.00');
  if (/\.\d$/.test(out)) out += '0';
  return '$' + out; };
// Quantities never print float dust (0.30000000000000004).
export const fmtQty = n => { const v = Number(n);
  if (!Number.isFinite(v)) return '0';
  return String(Math.round(v * 1e8) / 1e8); };
// Example amounts scale with price (retap: .crypto xrp suggested
// buying 0.01 XRP ≈ 2 cents; 0.01 BTC ≈ $1,000). ~$100 worth,
// rounded to a clean 1/2/5 step.
export const exampleQty = price => { const p = Number(price);
  if (!(p > 0)) return '0.01';
  const raw = 100 / p;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map(m => m * mag)
    .sort((x, y) => Math.abs(x - raw) - Math.abs(y - raw))[0];
  return fmtQty(step); };
const usd = fmtUsd;
const ngn = n => '₦' + Math.round(Number(n)).toLocaleString('en-NG');
const chg = n => Number.isFinite(n)
  ? ` ${n >= 0 ? '🟢+' : '🔴'}${n.toFixed(2)}%` : '';
// Compact ₦ (proportional font: full ₦150,000,000 rows wrapped
// the desk box and the bubble vanished on Web). ₦150m / ₦4.5m.
export const ngnShort = n => { const v = Number(n);
  if (!Number.isFinite(v)) return '₦0';
  const a = Math.abs(v);
  const s = a >= 1e9 ? (v/1e9).toFixed(2)+'b' : a >= 1e6 ? (v/1e6).toFixed(1)+'m'
    : a >= 1e3 ? (v/1e3).toFixed(1)+'k' : String(Math.round(v));
  return '₦' + s.replace(/\.0+([bmk])$/, '$1'); };

// next88: folio/watch exact generated shapes. Legacy junk
// (qty/avg 1e18/string/negative/NaN, non-object holding,
// 10000 keys; watch 5000 entries/objects/dupes) rendered
// $NaN/absurd paper value and walls, and fed a huge
// price-fetch id list. Writers cap qty<=1e9, folio<=20,
// watch<=12; readers enforce the same shapes. Real
// holdings/watch kept at face; over-envelope drops, never
// clamps into a grant.
const coinShape = v => typeof v === 'string' &&
  /^[a-z0-9-]{2,40}$/.test(v) ? v : null;
export const cleanFolio = u => {
  const src = (u.folio && typeof u.folio === 'object' &&
    !Array.isArray(u.folio)) ? u.folio : {};
  const out = {};
  for (const [id, h] of Object.entries(src)) {
    if (Object.keys(out).length >= 20) break;
    if (!coinShape(id) || !h || typeof h !== 'object' ||
      Array.isArray(h)) continue;
    const qty = typeof h.qty === 'number' &&
      Number.isFinite(h.qty) ? h.qty : NaN;
    const avg = typeof h.avg === 'number' &&
      Number.isFinite(h.avg) ? h.avg : NaN;
    if (!(qty > 0) || qty > 1e9) continue;
    if (!(avg >= 0) || avg > 1e12) continue;
    out[id] = { qty, avg };
  }
  return u.folio = out;
};
export const cleanWatch = u => {
  const src = Array.isArray(u.watch) ? u.watch : [];
  const out = [];
  for (const w of src) {
    if (out.length >= 12) break;
    const id = coinShape(w);
    if (id && !out.includes(id)) out.push(id);
  }
  return u.watch = out;
};

const doors = [
  { label: '📈 Trading desk', id: '.desk' },
  { label: '💼 Portfolio', id: '.portfolio' },
  { label: '💱 FX rates', id: '.forex' },
  { label: '🥇 Gold XAUUSD', id: '.goldprice' }];
const fail = e => R(`📈 *Desk source hiccup* — ${String(e.message || e).slice(0, 80)}.\n` +
  'Prices are live-fetched, never faked; try again in a moment.',
  { buttons: doors.slice(0, 2) });

export const TRADING_COMMANDS = [
  { name: 'desk', category: 'trading', aliases: ['tradingdesk', 'markets'],
    desc: 'Trading desk — live crypto, FX, gold + your portfolio doors',
    usage: '.desk · .desk watch <coin> · .desk watchlist',
    ownerOnly: false, groupOnly: false, adminOnly: false,
    run: async ctx => {
      const sub = (ctx.args[0] || '').toLowerCase();
      const u = ctx.u || {};
      if (sub === 'watch' || sub === 'unwatch') {
        const id = coinId(ctx.args[1]);
        if (!id) return R('👁️ *.desk watch <coin>* — e.g. .desk watch btc · .desk watchlist',
          { buttons: doors });
        cleanWatch(u);
        if (sub === 'watch') {
          if (!u.watch.includes(id) && u.watch.length >= 12)
            return R('👁️ Watchlist full (12). .desk unwatch <coin> frees a slot.',
              { buttons: doors });
          if (!u.watch.includes(id)) u.watch.push(id);
        } else u.watch = u.watch.filter(w => w !== id);
        return R(`👁️ Watchlist: ${u.watch.map(w => SYM[w] || w.toUpperCase()).join(' · ') || 'empty'}`,
          { buttons: [{ label: '👁️ Watchlist prices', id: '.desk watchlist' }, ...doors.slice(1, 3)] });
      }
      try {
        cleanWatch(u);
        const ids = sub === 'watchlist' && u.watch.length ? u.watch : TOP;
        const [prices, fx, gold] = await Promise.all([
          coinPrices(ctx, ids),
          getJSON(ctx, 'https://open.er-api.com/v6/latest/USD').catch(() => null),
          getJSON(ctx, 'https://api.gold-api.com/price/XAU').catch(() => null)]);
        const rows = ids.filter(id => prices[id]).map(id =>
          `🪙 *${SYM[id] || id.toUpperCase()}* ${usd(prices[id].usd)}${chg(prices[id].usd_24h_change)} · ${ngnShort(prices[id].ngn)}`);
        cleanFolio(u);
        const folio = Object.keys(u.folio).length
          ? `💼 ${Object.keys(u.folio).length} holding(s) — tap Portfolio`
          : '💼 Portfolio empty — .portfolio add btc 0.01';
        // No box frame / long rules: proportional font wrapped
        // them and the interactive bubble vanished on Web.
        // Short rows + exact 3 doors = renders everywhere.
        return R(['📈 *TRADING DESK* · live (% = 24h)', ...rows,
          fx?.rates?.NGN ? `💱 $1 = *${ngn(fx.rates.NGN)}* · €1 = ${ngn(fx.rates.NGN / fx.rates.EUR)}` : '💱 FX down — .forex retries',
          fx?.rates?.NGN && fx.rates.GBP ? `💱 £1 = *${ngn(fx.rates.NGN / fx.rates.GBP)}*` : '💱 GBP down — .forex retries',
          gold?.price ? `🥇 XAUUSD *${usd(gold.price)}*/oz` : '🥇 Gold down — .goldprice retries',
          folio].join('\n'),
          { exactButtons: true, buttons: doors.slice(1) });
      } catch (e) { return fail(e); }
    } },
  { name: 'portfolio', category: 'trading', aliases: ['folio', 'holdings'],
    desc: 'Live paper portfolio — add/sell coins, real prices, PnL in $/₦',
    usage: '.portfolio · .portfolio add btc 0.01 · .portfolio sell btc all',
    ownerOnly: false, groupOnly: false, adminOnly: false,
    run: async ctx => {
      const u = ctx.u || (ctx.u = {});
      cleanFolio(u);
      const sub = (ctx.args[0] || '').toLowerCase();
      if (sub === 'add' || sub === 'buy' || sub === 'sell') {
        const id = coinId(ctx.args[1]);
        const qtyRaw = String(ctx.args[2] || '').toLowerCase();
        if (!id || !qtyRaw) return R(
          `💼 *.portfolio ${sub} <coin> <qty>* — e.g. .portfolio add btc 0.01 · .portfolio sell eth all\nPaper desk: live prices, no real money moves.`,
          { buttons: doors });
        try {
          const p = (await coinPrices(ctx, [id]))[id];
          if (!p) return R(`💼 Unknown coin “${ctx.args[1]}”. Try btc · eth · sol · bnb · xrp — or full id .portfolio add bitcoin 0.01`,
            { buttons: doors });
          const held = u.folio[id];
          if (sub === 'sell') {
            if (!held) return R(`💼 You hold no ${SYM[id] || id.toUpperCase()}. .portfolio shows holdings.`,
              { buttons: doors });
            const qty = qtyRaw === 'all' ? held.qty : parseFloat(qtyRaw);
            if (!(qty > 0) || qty > held.qty + 1e-12)
              return R(`💼 You hold ${fmtQty(held.qty)} ${SYM[id] || id.toUpperCase()} — sell that or less, or .portfolio sell ${ctx.args[1]} all`,
                { buttons: doors });
            const proceeds = qty * p.usd, cost = qty * held.avg;
            held.qty -= qty;
            if (held.qty <= 1e-12) delete u.folio[id];
            const pnl = proceeds - cost;
            return R(`💼 *Sold ${fmtQty(qty)} ${SYM[id] || id.toUpperCase()}* @ ${usd(p.usd)} = ${usd(proceeds)} (${ngn(qty * p.ngn)})\n` +
              `Realised PnL: ${pnl >= 0 ? '🟢 +' : '🔴 '}${usd(pnl)} vs avg entry ${usd(held.avg)}`,
              { buttons: doors });
          }
          const qty = parseFloat(qtyRaw);
          if (!(qty > 0) || qty > 1e9) return R('💼 Quantity must be a positive number — .portfolio add btc 0.01',
            { buttons: doors });
          if (!held && Object.keys(u.folio).length >= 20)
            return R('💼 Portfolio full (20 coins). Sell something first.', { buttons: doors });
          const cur = held || { qty: 0, avg: 0 };
          cur.avg = (cur.qty * cur.avg + qty * p.usd) / (cur.qty + qty);
          cur.qty += qty; u.folio[id] = cur;
          return R(`💼 *Added ${fmtQty(qty)} ${SYM[id] || id.toUpperCase()}* @ ${usd(p.usd)} (${ngn(qty * p.ngn)})\n` +
            `Now holding ${fmtQty(cur.qty)} · avg entry ${usd(cur.avg)} · .portfolio for live PnL`,
            { buttons: doors });
        } catch (e) { return fail(e); }
      }
      const ids = Object.keys(u.folio);
      if (!ids.length) return R(
        '💼 *Your portfolio is empty* — paper desk, live prices, no real money.\n' +
        'Start: .portfolio add btc 0.001 · .portfolio add eth 0.05 · .portfolio add xrp 50\n' +
        'Then .portfolio shows live value + PnL in $ and ₦.',
        { buttons: [{ label: '📈 See live desk', id: '.desk' },
          { label: '🪙 BTC price', id: '.crypto btc' }, ...doors.slice(2)] });
      try {
        const prices = await coinPrices(ctx, ids);
        let totUsd = 0, totCost = 0, totNgn = 0;
        const rows = ids.map(id => {
          const h = u.folio[id], p = prices[id];
          if (!p) return `🪙 *${SYM[id] || id.toUpperCase()}* ${fmtQty(h.qty)} · no price`;
          const val = h.qty * p.usd, pnl = val - h.qty * h.avg;
          totUsd += val; totCost += h.qty * h.avg; totNgn += h.qty * p.ngn;
          return `🪙 *${SYM[id] || id.toUpperCase()}* ${fmtQty(h.qty)} = *${usd(val)}* (${ngnShort(h.qty * p.ngn)})\n` +
            `   avg ${usd(h.avg)} · PnL ${pnl >= 0 ? '🟢+' : '🔴'}${usd(pnl)}`;
        });
        const pnl = totUsd - totCost;
        return R(['💼 *PORTFOLIO* · live paper', ...rows,
          `Σ *${usd(totUsd)}* · ${ngnShort(totNgn)}`,
          `Σ PnL ${pnl >= 0 ? '🟢+' : '🔴'}${usd(pnl)}${totCost ? ` (${(pnl / totCost * 100).toFixed(2)}%)` : ''}`,
          '.portfolio add <coin> <qty>'].join('\n'),
          { exactButtons: true, buttons: [doors[0], doors[2], doors[3]] });
      } catch (e) { return fail(e); }
    } },
  { name: 'forex', category: 'trading', aliases: ['fxrates', 'rates'],
    desc: 'Live FX desk — USD/EUR/GBP to NGN + convert (.fx 100 USD NGN)',
    usage: '.forex · .forex 100 eur · .fx 100 USD NGN',
    ownerOnly: false, groupOnly: false, adminOnly: false,
    run: async ctx => {
      try {
        const j = await getJSON(ctx, 'https://open.er-api.com/v6/latest/USD');
        const r = j.rates || {};
        if (!r.NGN) throw new Error('no NGN rate in source');
        const amt = parseFloat(ctx.args[0]);
        const cur = (ctx.args[1] || 'USD').toUpperCase();
        const conv = amt > 0 && r[cur]
          ? `\n💱 ${amt} ${cur} = *${ngn(amt / r[cur] * r.NGN)}*` : '';
        return R(['💱 *FX DESK* · live',
          `🇺🇸 $1 = *${ngn(r.NGN)}*`,
          `🇪🇺 €1 = *${ngn(r.NGN / r.EUR)}*`,
          `🇬🇧 £1 = *${ngn(r.NGN / r.GBP)}*`,
          `🇨🇳 ¥1 = ${ngn(r.NGN / r.CNY)} · 🇦🇪 AED ${ngn(r.NGN / r.AED)}`,
          `Convert: .forex 100 eur${conv}`].join('\n'),
          { exactButtons: true, buttons: [doors[0], doors[1], doors[3]] });
      } catch (e) { return fail(e); }
    } },
  { name: 'goldprice', category: 'trading', aliases: ['xauusd', 'goldspot'],
    desc: 'Live gold XAUUSD spot — oz, gram, ₦ value',
    usage: '.goldprice · .goldprice 10 (grams)',
    ownerOnly: false, groupOnly: false, adminOnly: false,
    run: async ctx => {
      try {
        const [g, fx] = await Promise.all([
          getJSON(ctx, 'https://api.gold-api.com/price/XAU'),
          getJSON(ctx, 'https://open.er-api.com/v6/latest/USD').catch(() => null)]);
        if (!g?.price) throw new Error('no gold price in source');
        const perGram = g.price / 31.1035;
        const grams = parseFloat(ctx.args[0]);
        const ngnRate = fx?.rates?.NGN;
        return R(['🥇 *GOLD · XAUUSD* · live',
          `1 oz *${usd(g.price)}*${ngnRate ? ` · ${ngnShort(g.price * ngnRate)}` : ''}`,
          `1g ${usd(perGram)}${ngnRate ? ` · ${ngnShort(perGram * ngnRate)}` : ''}`,
          grams > 0 ? `${grams}g = *${usd(grams * perGram)}*${ngnRate ? ` · ${ngnShort(grams * perGram * ngnRate)}` : ''}` : 'Yours: .goldprice 10 (grams)',
          `Updated ${g.updatedAtReadable || 'just now'}`].join('\n'),
          { exactButtons: true, buttons: doors.slice(0, 3) });
      } catch (e) { return fail(e); }
    } },
];
