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
      name: typeof p.name === 'string' ? p.name.slice(0, 80) : undefined,
      note: typeof p.note === 'string' ? p.note.slice(0, 120) : undefined });
    if (out.length >= 30) break;
  }
  return out;
}

export function buildProductList({ products, botJid, thumb, source } = {}) {
  products = normalizeProducts(products);
  if (!products.length)
    throw new Error('product list needs at least one valid product id');
  if (!/^\d{3,15}@s\.whatsapp\.net$/.test(String(botJid || '')))
    throw new Error('product list needs a valid business owner jid');
  const honest = source === 'bot catalog'
    ? '🌌 Peace-xmd\nChoose a product from the list'
    : '🌌 Peace-xmd\nShowcase — business catalog not set up yet, order in chat (.pass · .shop · .house)';
  return {
    content: { listMessage: {
      title: 'Peace-xmd Products', description: honest,
      buttonText: 'View products', footerText: '🌌 peacethefirst 🥷🏼', listType: 2,
      productListInfo: {
        headerImage: thumb ? { jpegThumbnail: thumb } : undefined,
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
  ...shown.map(p => `◆ *${p.name || p.id}*${p.note ? ` — ${p.note}` : ''}`),
  '', '▶ .pass Galaxy Pass · .shop credits · .house every product',
  ].join('\n');
};

export async function sendProductList({ sock, chat, headerImage, prepare, generate,
  timeoutMs = 15000 } = {}) {
  let products = [], source = 'Peace showcase';
  if (typeof sock?.getCatalog === 'function') {
    try {
      const catalog = await withTimeout(sock.getCatalog({ limit: 30 }), timeoutMs, { label: 'catalog' });
      products = normalizeProducts(catalog?.products);
      if (products.length) source = 'bot catalog';
    } catch (e) { console.error('products catalog:', e.message); }
  }
  if (!products.length) {
    // No real catalog: invented product ids resolve against the
    // business catalog server-side and render as broken
    // placeholder tiles (owner live group). Honest text card
    // instead — never fake a catalog.
    const sent = await sock.sendMessage(chat,
      { text: productsCard(PEACE_PRODUCTS, source) });
    return { ok: false, fallback: true, source,
      count: PEACE_PRODUCTS.length, msgId: sent?.key?.id || null };
  }
  try {
    if (typeof sock?.relayMessage !== 'function') throw new Error('relayMessage missing');
    let thumb;
    if (headerImage && prepare) {
      const media = await withTimeout(prepare({ image: headerImage },
        { upload: sock.waUploadToServer }), timeoutMs, { label: 'products-header' });
      if (media?.imageMessage?.jpegThumbnail)
        thumb = Buffer.from(media.imageMessage.jpegThumbnail);
    }
    const botJid = String(sock.user?.id || '').split(':')[0].split('@')[0] + '@s.whatsapp.net';
    const { content, additionalNodes } = buildProductList({ products, botJid, thumb, source });
    const msg = generate(chat, content, { userJid: sock.user.id });
    await withTimeout(sock.relayMessage(chat, msg.message,
      { messageId: msg.key.id, additionalNodes }), timeoutMs, { label: 'products' });
    return { ok: true, source, count: products.length, msgId: msg.key.id };
  } catch (e) {
    console.error('products fallback:', e.message);
    try {
      const sent = await sock.sendMessage(chat, { text: productsCard(products, source) });
      return { ok: false, fallback: true, source, count: products.length,
        error: e.message, msgId: sent?.key?.id || null };
    } catch (e2) {
      console.error('products fallback failed:', e2.message);
      return { ok: false, fallback: true, source, count: products.length,
        error: e.message, fallbackError: e2.message, msgId: null };
    }
  }
}
