// Registry-derived menu: economy meta + XMD command registry. The menu can
// never list a command that does not exist, or miss one that does.
import { COMMANDS } from './commands.js';
import { menuDoors, menuChoices } from './buttons.js';
import { setFinderSource, orderCats, PROFILES } from './groupfocus.js';
import { setDiscoverySource, categoryDoor } from './discovery.js';
import { setBodySource } from './embodied.js';

export const ECONOMY = [
  ['ping','Check bot alive'],['register','Create your account'],['help','This menu'],
  ['wallet','Wallet, bank, safe'],['deposit','Deposit to bank'],['withdraw','Withdraw from bank'],
  ['give','Give cash to user'],['daily','Daily reward'],['weekly','Weekly reward'],
  ['work','Work a job'],['rob','Rob a user'],['shop','Shop by category'],['buy','Buy item [qty]'],
  ['inventory','Your items'],['land','Your plots'],['rent','Collect rent'],
  ['hire','Hire units — .hire all cap-fills'],['trainall','Train everything affordable'],['hq','Peace Military Command — Galaxy War Division'],
  ['quicktrade','Quick Trade menu'],['sellall','Sell all gear (60%)'],['armoury','Armoury upgrade ladder'],
  ['sf','Special Force upgrade ladder'],['joint','Joint clash @ally @target'],
  ['clash','Clash another player'],['shoot','Armed attack @user, 1 ammo'],['slots','Slot machine'],['math','Math race'],
  ['ans','Answer math race'],['heist','Galaxy Season vault heist <city>'],['lore','Galaxy Season current chapter'],['shards','Galaxy shards 0/6 + set bonus'],['mine','Mine gems'],['fish','Fish'],
  ['drill','Drill petroleum'],['leaderboard','Richest players top 10 + rest'],['forbes','Forbes rich list $300k+ net worth'],['title','Assign title (owner)'],['buygold','Gold identity tier ₦5m'],['profile','Player profile'],
  ['stop','Owner: stop bot'],['start','Owner: start bot'],
].map(([name, desc]) => ({ name, desc, category: 'economy', usage: `.${name}` }));

export const ALL_COMMANDS = [...ECONOMY, ...COMMANDS];
setFinderSource(ALL_COMMANDS);
setDiscoverySource(ALL_COMMANDS);
setBodySource(ALL_COMMANDS, null);
// Useful-first category order: management/tools before games.
const CAT_ORDER = ['group', 'tools', 'economy', 'trading', 'ai', 'owner', 'jianghu',
  'search', 'downloaders', 'makers', 'coding', 'games', 'arcade', 'fun',
  'anime', 'reactions', 'islamic', 'yoruba'];
export const CATEGORIES = [...new Set(ALL_COMMANDS.map(c => c.category))]
  .sort((a, b) => (CAT_ORDER.indexOf(a) + 1 || 99) - (CAT_ORDER.indexOf(b) + 1 || 99));

const ICON = { economy: '💰', games: '🎮', fun: '😂', anime: '🎌', reactions: '💞',
  downloaders: '⬇️', makers: '🎨', search: '🔎', tools: '🧰', group: '👥', owner: '🥷', jianghu: '🌌', arcade: '🎰', ai: '🤖', coding: '💻', islamic: '🕌', yoruba: '🪘', trading: '📈' };

// Framed header shape mined from XLICON's menu (founder/owner/user/date/
// time/prefix), but registry-derived: their hand-listed menu drifts and
// misses half their plugins; this one cannot.
export function menu(category = '', prefix = '.', user = '', emphasis = 'galaxy') {
  let [cat, pageArg] = String(category).trim().toLowerCase().split(/\s+/);
  if (cat === 'galaxy') cat = 'jianghu'; // surface name Galaxy, internal key unchanged
  if (cat === 'all' || (cat && CATEGORIES.includes(cat))) {
    // Paginate: Galaxy alone is 2,100+ rows / ~300KB — WhatsApp
    // truncates it behind Read more. 50 rows/page, tappable next/prev.
    const all = cat === 'all' ? ALL_COMMANDS : ALL_COMMANDS.filter(c => c.category === cat);
    const PER = 30, pages = Math.max(1, Math.ceil(all.length / PER));
    const page = Math.min(pages, Math.max(1, parseInt(pageArg) || 1));
    const clip = d => { d = String(d || '').replace(/\s+/g, ' ').trim();
      return d.length > 46 ? d.slice(0, 45).replace(/\s+\S*$/, '') + '…' : d; };
    const rows = all.slice((page - 1) * PER, page * PER)
      .flatMap((c, i) => [...(i && i % 10 === 0 ? ['│'] : []),
        `│ ᪣ ${prefix}${c.name} — ${clip(c.desc)}`]);
    const nav = [];
    if (page < pages) nav.push({ label: `➡ Page ${page + 1}/${pages}`, id: `${prefix}menu ${cat === 'jianghu' ? 'galaxy' : cat} ${page + 1}` });
    if (page > 1) nav.push({ label: `⬅ Page ${page - 1}`, id: `${prefix}menu ${cat === 'jianghu' ? 'galaxy' : cat} ${page - 1}` });
    if (pages > 2) nav.push({ label: `⏭ Last (${pages})`, id: `${prefix}menu ${cat === 'jianghu' ? 'galaxy' : cat} ${pages}` });
    const title = cat === 'all' ? 'ALL COMMANDS' : cat === 'jianghu' ? 'GALAXY' : cat.toUpperCase();
    const door = cat === 'all' ? null : categoryDoor(cat);
    const doorHead = door
      ? `${door.blurb}\nTry: ${door.examples.join(' · ')}\n` : '';
    return { text: `┌─ム ${cat === 'all' ? '📋' : ICON[cat] || '•'} *${title}* (${all.length} commands) · page ${page}/${pages}\n${doorHead}${rows.join('\n')}\n╰──────────────────╯`,
      buttons: [...nav, { label: '🥷 Menu', id: `${prefix}menu` }, ...menuDoors(prefix).slice(0, 4)],
      choices: [...nav.slice(0, 2).map(b => ({ label: b.label, cmd: b.id })), ...menuChoices(prefix)].slice(0, 4) };
  }
  const now = new Date();
  const date = now.toLocaleDateString('en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Lagos' });
  const time = now.toLocaleTimeString('en-US',
    { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Africa/Lagos' });
  const lines = [
    '┌─ム PEACE-XMD 🥷🏼',
    '│ *ғᴏᴜɴᴅᴇʀ:* peacethefirst',
    ...(user ? [`│ *ᴜsᴇʀ:* ${user}`] : []),
    `│ *ᴅᴀᴛᴇ:* ${date}`,
    `│ *ᴛɪᴍᴇ:* ${time} (WAT)`,
    `│ *ᴘʀᴇғɪx:* ${prefix} · ${ALL_COMMANDS.length} commands`,
    '╰──────────────────╯', '',
    '┌─ム ᴀᴠᴀɪʟᴀʙʟᴇ ᴄᴏᴍᴍᴀɴᴅs', '│'];
  const prof = PROFILES[emphasis] || PROFILES.galaxy;
  lines.push(`│ ${prof.icon} *focus:* ${prof.label} — ${prof.home}`, '│');
  for (const c of orderCats(CATEGORIES, emphasis)) {
    const names = ALL_COMMANDS.filter(x => x.category === c).map(x => `${prefix}${x.name}`);
    lines.push(`├─ム ${ICON[c] || '•'} *${c === 'jianghu' ? 'GALAXY' : c.toUpperCase()}* (${names.length})`);
    lines.push(`│ ${names.join('  ')}`, '│');
  }
  lines.push('╰─────────◆────────╯', '',
    `Details: ${prefix}menu <category> · ${prefix}guide`,
    `◆ Telegram https://t.me/mjhmtgrg · ${prefix}house · ${prefix}channel`,
    '> 「 ✦ Think Creativity · Think Peace ✦ 」');
  return { text: lines.join('\n'), buttons: menuDoors(prefix), choices: menuChoices(prefix) };
}
