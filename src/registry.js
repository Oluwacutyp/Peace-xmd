// Registry-derived menu: economy meta + XMD command registry. The menu can
// never list a command that does not exist, or miss one that does.
import { COMMANDS } from './commands.js';
import { menuDoors, menuChoices } from './buttons.js';

export const ECONOMY = [
  ['ping','Check bot alive'],['register','Create your account'],['help','This menu'],
  ['wallet','Wallet, bank, safe'],['deposit','Deposit to bank'],['withdraw','Withdraw from bank'],
  ['give','Give cash to user'],['daily','Daily reward'],['weekly','Weekly reward'],
  ['work','Work a job'],['rob','Rob a user'],['shop','Shop by category'],['buy','Buy item [qty]'],
  ['inventory','Your items'],['land','Your plots'],['rent','Collect rent'],
  ['hire','Hire units [qty|all]'],['trainall','Train everything affordable'],['hq','Military HQ'],
  ['clash','Clash another player'],['slots','Slot machine'],['math','Math race'],
  ['ans','Answer math race'],['heist','Bank heist'],['mine','Mine gems'],['fish','Fish'],
  ['drill','Drill petroleum'],['leaderboard','Richest players'],['buygold','Gold identity tier ₦5m'],['profile','Player profile'],
  ['stop','Owner: stop bot'],['start','Owner: start bot'],
].map(([name, desc]) => ({ name, desc, category: 'economy', usage: `.${name}` }));

export const ALL_COMMANDS = [...ECONOMY, ...COMMANDS];
export const CATEGORIES = [...new Set(ALL_COMMANDS.map(c => c.category))];

const ICON = { economy: '💰', games: '🎮', fun: '😂', anime: '🎌', reactions: '💞',
  downloaders: '⬇️', makers: '🎨', search: '🔎', tools: '🧰', group: '👥', owner: '🥷', jianghu: '🍃', arcade: '🎰', ai: '🤖', coding: '💻' };

// Framed header shape mined from XLICON's menu (founder/owner/user/date/
// time/prefix), but registry-derived: their hand-listed menu drifts and
// misses half their plugins; this one cannot.
export function menu(category = '', prefix = '.', user = '') {
  const cat = String(category).toLowerCase();
  if (cat && CATEGORIES.includes(cat)) {
    const rows = ALL_COMMANDS.filter(c => c.category === cat)
      .map(c => `│ ᪣ ${prefix}${c.name} — ${c.desc}`);
    return { text: `┌─ム ${ICON[cat] || '•'} *${cat.toUpperCase()}* (${rows.length})\n${rows.join('\n')}\n╰──────────────────╯`,
      buttons: [{ label: '🥷 Menu', id: `${prefix}menu` }, ...menuDoors(prefix).slice(0, 5)],
      choices: menuChoices(prefix) };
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
  for (const c of CATEGORIES) {
    const names = ALL_COMMANDS.filter(x => x.category === c).map(x => `${prefix}${x.name}`);
    lines.push(`├─ム ${ICON[c] || '•'} *${c.toUpperCase()}* (${names.length})`);
    lines.push(`│ ${names.join('  ')}`, '│');
  }
  lines.push('╰─────────◆────────╯', '',
    `Details: ${prefix}menu <category> · ${prefix}guide`,
    `◆ Telegram https://t.me/mjhmtgrg · ${prefix}house · ${prefix}channel`,
    '> 「 ✦ Think Creativity · Think Peace ✦ 」');
  return { text: lines.join('\n'), buttons: menuDoors(prefix), choices: menuChoices(prefix) };
}
