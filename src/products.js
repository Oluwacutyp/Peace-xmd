// Product list (owner-shared Silent Tech snippet, mined clean
// 2026-12-31): native listMessage listType=2 + productListInfo +
// biz/list product_list additional node. Catalog first via
// sock.getCatalog when the bot number is a real business catalog;
// otherwise honest Peace showcase products (pass/bot/credits) with
// the description saying the catalog is not set up yet — never
// pretending placeholder IDs are purchasable catalog items.
// Galaxy lotus header image, no external fetch, no hardcoded
// bot number. Any failure falls back to a text card, never silent.
import { withTimeout } from './watchdog.js';

export const PEACE_PRODUCTS = [
  { id: 'PEACE-GALAXY-PASS', name: 'Galaxy Pass', note: 'in-game ₦25M — .pass buy' },
  { id: 'PEACE-XMD-BOT', name: 'Peace-xmd Bot', note: 'this bot, in your group — .deploy' },
  { id: 'PEACE-CREDITS', name: 'Galaxy Credits', note: 'stones/qi economy — .shop' },
  { id: 'PEACE-DEVON', name: 'Devon', note: 'universal personal AI OS — .house' },
];

// Business fields from the catalog server are untrusted shapes:
// only string/finite-number ids survive, trimmed and deduped, so a
// forged catalog can never relay "[object Object]" product ids.
export function normalizeProducts(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set(), out = [];
  for (const p of list) {
    if (!p || typeof p !== 'object' || p.isHidden) continue;
    const raw = typeof p.id === 'string' ? p.id.trim()
      : (typeof p.id === 'number' && Number.isFinite(p.id) ? String(p.id) : '');
    if (!raw || raw.length > 128 || seen.has(raw)) continue;
    seen.add(raw);
    out.push({ id: raw,
      name: sanitizeRouteText(p.name, 80) || undefined,
      note: sanitizeRouteText(p.note, 120) || undefined,
      price: Number.isFinite(p.price) && p.price >= 0 ? p.price : undefined,
      currency: typeof p.currency === 'string' && /^[A-Za-z]{3}$/.test(p.currency.trim())
        ? p.currency.trim().toUpperCase() : undefined });
    if (out.length >= 30) break;
  }
  return out;
}

export function buildProductList({ products, botJid, thumb, source } = {}) {
  products = normalizeProducts(products);
  if (!products.length)
    throw new Error('product list needs at least one valid product id');
  if (!/^[1-9]\d{2,14}@s\.whatsapp\.net$/.test(String(botJid || '')))
    throw new Error('product list needs a valid business owner jid');
  const honest = source === 'bot catalog'
    ? '🌌 Peace-xmd\nChoose a product from the list'
    : '🌌 Peace-xmd\nShowcase — business catalog not set up yet, order in chat (.pass · .shop · .house)';
  return {
    content: { listMessage: {
      title: 'Peace-xmd Products', description: honest,
      buttonText: 'View products', footerText: '🌌 peacethefirst 🥷🏼', listType: 2,
      productListInfo: {
        headerImage: (Buffer.isBuffer(thumb) || thumb instanceof Uint8Array) && thumb.length && thumb.length <= 100000 ? { jpegThumbnail: thumb } : undefined,
        businessOwnerJid: botJid,
        productSections: [{ title: 'Peace-xmd',
          products: products.map(p => ({ productId: String(p.id) })) }],
      } } },
    additionalNodes: [{ tag: 'biz', attrs: {},
      content: [{ tag: 'list', attrs: { v: '2', type: 'product_list' } }] }],
  };
}

export const productsCard = (products, source) => {
  const valid = normalizeProducts(products);
  const shown = valid.length ? valid : PEACE_PRODUCTS;
  const honestSource = valid.length ? source : 'Peace showcase';
  return [
  '🌌 *Peace-xmd Products* 🥷🏼',
  honestSource === 'bot catalog' ? 'From the bot catalog:' : 'Showcase (business catalog not set up yet — order in chat):',
  ...shown.map(p => `◆ *${p.name || p.id}*${p.price != null && p.price >= 0 ? ` — ${p.currency ? p.currency + ' ' : ''}${p.price}` : ''}${p.note ? ` — ${p.note}` : ''}`),
  '', '▶ .pass Galaxy Pass · .shop credits · .house every product',
  ].join('\n');
};

export async function sendProductList({ sock, send, chat, headerImage, prepare, generate,
  timeoutMs = 15000, retries = 1,
  sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  // Bounds are law, not caller advice: Infinity retries hung the
  // send path forever in adversarial probe; clamp both knobs.
  retries = Number.isFinite(retries) ? Math.min(2, Math.max(0, Math.floor(retries))) : 1;
  timeoutMs = Number.isFinite(timeoutMs) ? Math.min(60000, Math.max(100, timeoutMs)) : 15000;
  let products = [], source = 'Peace showcase', route = null, attempts = 0;
  if (typeof sock?.getCatalog === 'function') {
    const businessId = String(sock.user?.id || '').split(':')[0].split('@')[0] || undefined;
    // Retry taxonomy is only honest if retryable codes actually
    // retry — bounded (default once), never auth/malformed/unset.
    for (;;) {
      attempts++;
      try {
        const catalog = await withTimeout(sock.getCatalog({ limit: 30 }), timeoutMs, { label: 'catalog' });
        route = normalizeCatalogRoute(catalog, { businessId, showcase: PEACE_PRODUCTS });
        break;
      } catch (e) {
        const code = classifyRouteError(e);
        if (ROUTE_ERRORS[code].retryable && attempts <= retries) {
          await sleep(250 * attempts); continue;
        }
        console.error('products catalog:', e.message);
        route = normalizeCatalogRoute(null, { showcase: PEACE_PRODUCTS });
        route.error = { code, retryable: ROUTE_ERRORS[code].retryable };
        route.cardText = ROUTE_ERRORS[code].card +
          " Showing a general showcase instead — these are not this business's live products.";
        break;
      }
    }
    if (route.ok) {
      products = route.products.map(p => ({ id: p.id, name: p.name,
        note: p.note || undefined, price: p.price ?? undefined,
        currency: p.currency ?? undefined }));
      source = 'bot catalog';
    }
  }
  if (!products.length) {
    // No real catalog: invented product ids resolve against the
    // business catalog server-side and render as broken
    // placeholder tiles (owner live group). Honest text card
    // instead — never fake a catalog.
    try {
      const sent = await (send || ((c, m, o) => sock.sendMessage(c, m, o)))(chat,
        { text: (route?.cardText ? route.cardText + '\n' : '') + productsCard(PEACE_PRODUCTS, source) });
      return { ok: false, fallback: true, source, attempts, total: route?.total ?? null,
        truncated: !!route?.truncated, routeError: route?.error?.code || null,
        dropped: route?.dropped || {},
        count: PEACE_PRODUCTS.length, msgId: sent?.key?.id || null };
    } catch (e2) {
      console.error('products showcase fallback failed:', e2.message);
      return { ok: false, fallback: true, source,
        count: PEACE_PRODUCTS.length, error: e2.message,
        fallbackError: e2.message, msgId: null };
    }
  }
  try {
    if (typeof sock?.relayMessage !== 'function') throw new Error('relayMessage missing');
    let thumb;
    if (headerImage && prepare && Buffer.isBuffer(headerImage)
        && headerImage.length && headerImage.length <= 16e6) {
      const media = await withTimeout(prepare({ image: headerImage },
        { upload: sock.waUploadToServer }), timeoutMs, { label: 'products-header' });
      if (media?.imageMessage?.jpegThumbnail)
        thumb = Buffer.from(media.imageMessage.jpegThumbnail);
    }
    const uid = String(sock.user?.id || '');
    if (!/^\d+:\d+@s\.whatsapp\.net$/.test(uid) && !/^\d+@s\.whatsapp\.net$/.test(uid))
      throw new Error('business owner jid unavailable (LID session)');
    const botJid = uid.split(':')[0].split('@')[0] + '@s.whatsapp.net';
    const { content, additionalNodes } = buildProductList({ products, botJid, thumb, source });
    const msg = generate(chat, content, { userJid: sock.user.id });
    await withTimeout(sock.relayMessage(chat, msg.message,
      { messageId: msg.key.id, additionalNodes }), timeoutMs, { label: 'products' });
    return { ok: true, source, attempts, count: products.length, total: route?.total ?? null,
      truncated: !!route?.truncated, dropped: route?.dropped || {}, msgId: msg.key.id };
  } catch (e) {
    console.error('products fallback:', e.message);
    try {
      const sent = await (send || ((c, m, o) => sock.sendMessage(c, m, o)))(chat, { text: (route?.cardText ? route.cardText + '\n' : '') + productsCard(products, source) });
      return { ok: false, fallback: true, source, attempts, count: products.length,
        total: route?.total ?? null, truncated: !!route?.truncated,
        error: e.message, msgId: sent?.key?.id || null };
    } catch (e2) {
      console.error('products fallback failed:', e2.message);
      return { ok: false, fallback: true, source, count: products.length,
        error: e.message, fallbackError: e2.message, msgId: null };
    }
  }
}

// Server-route hardening: catalog reply is untrusted beyond ids —
// price/currency/image/mention/bidi/foreign-business/total honesty,
// error taxonomy with labelled showcase fallback, never silence.
export function sanitizeRouteText(v, cap) {
  if (typeof v !== 'string') return '';
  const t = v.replace(/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069\u200B-\u200F\uFEFF]/g, ' ')
    .replace(/@(\d{5,})/g, '@ $1').replace(/\s+/g, ' ').trim();
  return [...t].slice(0, cap).join('');
}
export function safeImageUrl(v) {
  if (typeof v !== 'string' || v.length > 512) return null;
  let u; try { u = new URL(v); } catch { return null; }
  if (u.protocol !== 'https:' || u.username || u.password) return null;
  // SSRF-ish hosts never relay: loopback/private/link-local/reserved
  // literals (URL normalizes 2130706433/0x7f000001 to 127.0.0.1),
  // localhost and intranet suffixes. DNS rebinding stays named —
  // imageUrl is not fetched on the send path today.
  const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return null;
  const v4 = host.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (v4) {
    const [a, b] = [Number(v4[1]), Number(v4[2])];
    if (a === 0 || a === 10 || a === 127 || a >= 224 ||
        (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127)) return null;
  }
  if (host.includes(':') && (host === '::1' || host === '::' ||
      host.startsWith('fe8') || host.startsWith('fe9') || host.startsWith('fea') ||
      host.startsWith('feb') || host.startsWith('fc') || host.startsWith('fd') ||
      host.startsWith('::ffff:127.') || host.startsWith('::ffff:10.') ||
      host.startsWith('::ffff:192.168.'))) return null;
  return u.toString();
}
export const ROUTE_ERRORS = {
  catalog_unset: { retryable: false, card: 'No catalog is set up for this business yet.' },
  catalog_empty: { retryable: false, card: 'This business catalog is empty right now.' },
  catalog_malformed: { retryable: false, card: 'The catalog reply could not be read.' },
  catalog_auth: { retryable: false, card: 'The catalog could not be accessed.' },
  catalog_rate: { retryable: true, card: 'The catalog is busy; try again shortly.' },
  catalog_timeout: { retryable: true, card: 'The catalog took too long to reply.' },
  catalog_network: { retryable: true, card: 'The catalog could not be reached.' },
  catalog_all_dropped: { retryable: false, card: 'No usable products came back from the catalog.' },
};
export function classifyRouteError(err) {
  if (err && typeof err.code === 'string' && err.code in ROUTE_ERRORS) return err.code;
  const msg = String(err?.message || err || '').toLowerCase();
  // Word boundaries: "generated"/"separate" contain "rate" and
  // "4030 items" contains 403 — substring classify retried lies.
  if (/timeout|timed out|abort/.test(msg)) return 'catalog_timeout';
  if (/\b429\b|rate[-\s]?limit|too many requests/.test(msg)) return 'catalog_rate';
  if (/\b401\b|\b403\b|unauthorized|forbidden|permission denied/.test(msg)) return 'catalog_auth';
  if (/enotfound|econn|network|fetch failed|socket/.test(msg)) return 'catalog_network';
  return 'catalog_malformed';
}
export function normalizeCatalogRoute(payload, ctx = {}) {
  const dropped = {}, drop = r => { dropped[r] = (dropped[r] || 0) + 1; };
  const fail = code => {
    const showcase = Array.isArray(ctx.showcase) ? ctx.showcase.slice(0, 30) : [], e = ROUTE_ERRORS[code];
    return { ok: false, source: showcase.length ? 'showcase_fallback' : 'unavailable',
      products: showcase, dropped, error: { code, retryable: e.retryable },
      cardText: showcase.length
        ? `${e.card} Showing a general showcase instead — these are not this business's live products.` : e.card };
  };
  if (payload == null) return fail('catalog_unset');
  const list = Array.isArray(payload) ? payload : Array.isArray(payload.products) ? payload.products : null;
  if (!list) return fail('catalog_malformed');
  if (!list.length) return fail('catalog_empty');
  const seen = new Set(), products = [];
  for (const entry of list) {
    if (products.length >= 30) { drop('over_cap'); continue; }
    if (!entry || typeof entry !== 'object') { drop('not_object'); continue; }
    const rawId = entry.id ?? entry.productId;
    if (typeof rawId !== 'string' && !(typeof rawId === 'number' && Number.isFinite(rawId))) { drop('bad_id'); continue; }
    // Reject over-long ids, never truncate: slicing at 64 collided
    // distinct products and relayed an id the catalog never issued.
    const id = String(rawId).trim();
    if (!id || id.length > 128) { drop('bad_id'); continue; }
    if (seen.has(id)) { drop('duplicate_id'); continue; }
    // Foreign check under every field name a catalog might use,
    // jid/device forms normalized so our own business is not dropped.
    const bizOf = v => v == null ? null
      : String(v).split('@')[0].split(':')[0].trim() || null;
    const claimedBiz = [entry.businessId, entry.business_id, entry.businessJid,
      entry.ownerJid, entry.owner].map(bizOf).find(Boolean);
    if (ctx.businessId && claimedBiz && claimedBiz !== bizOf(ctx.businessId)) { drop('foreign_business'); continue; }
    if (entry.isHidden) { drop('hidden'); continue; }
    const name = sanitizeRouteText(entry.name ?? entry.title, 80)
      || sanitizeRouteText(id, 80) || 'product';
    let price = null;
    if (entry.price != null) {
      const n = typeof entry.price === 'number' ? entry.price
        : typeof entry.price === 'string' && entry.price.trim() !== '' ? Number(entry.price) : NaN;
      if (!Number.isFinite(n) || n < 0 || n > 1e12) { drop('bad_price'); continue; }
      price = n;
    }
    seen.add(id);
    products.push({ id, name, note: sanitizeRouteText(entry.note ?? entry.description, 200),
      price, currency: price == null ? null
        : typeof entry.currency === 'string' && /^[A-Za-z]{3}$/.test(entry.currency.trim())
          ? entry.currency.trim().toUpperCase() : null,
      imageUrl: safeImageUrl(entry.imageUrl ?? entry.image), priceIsZero: price === 0 });
  }
  if (!products.length) return fail('catalog_all_dropped');
  // Total honesty: a claimed total below what was received, or an
  // absurd one, is a lie — null, never relayed. Truncation is named
  // even with no total: over-cap drops were silently hidden behind
  // "Showing 30 products."
  const claimed = Number.isInteger(payload.total) && payload.total >= 0
    && payload.total <= 1000000 ? payload.total : null;
  const totalHonest = claimed != null && claimed >= list.length;
  const truncated = (dropped.over_cap || 0) > 0
    || (totalHonest && claimed > products.length);
  return { ok: true, source: 'catalog', products, dropped, error: null,
    total: totalHonest ? claimed : null, truncated,
    cardText: totalHonest && claimed > products.length
      ? `Showing ${products.length} of ${claimed} products.`
      : truncated
        ? `Showing ${products.length} products (list capped — more in the catalog).`
        : `Showing ${products.length} product${products.length === 1 ? '' : 's'}.` };
}
