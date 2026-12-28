// Maker service — real PNG rendering with ffmpeg drawtext (logo/quote/meme/
// text-sticker). No external API, works offline in the Fly image.
import { execFile } from 'node:child_process';

const esc = s => String(s).replace(/\\/g, '\\\\').replace(/:/g, '\\:').replace(/'/g, "\\'")
  .replace(/%/g, '\\%').slice(0, 120);
const wrap = (s, n = 22) => String(s).split(/\s+/).reduce((rows, w) => {
  const last = rows[rows.length - 1];
  if (!last || (last + ' ' + w).length > n) rows.push(w); else rows[rows.length - 1] = last + ' ' + w;
  return rows;
}, []).slice(0, 6).join('\n');

export function makerArgs(text, style = 'logo') {
  const bg = { logo: '0x1a0533', quote: '0x0b1e2d', meme: '0x111111', attp: '0x2d0a4e' }[style] || '0x1a0533';
  const fg = { logo: '0xffd166', quote: 'white', meme: 'white', attp: '0x7CFC98' }[style] || 'white';
  const body = style === 'quote' ? `“${wrap(text)}”` : wrap(text, style === 'attp' ? 14 : 22);
  const filter = `drawtext=text='${esc(body)}':fontcolor=${fg}:fontsize=${style === 'attp' ? 64 : 44}` +
    `:x=(w-text_w)/2:y=(h-text_h)/2:line_spacing=14`;
  return ['-f', 'lavfi', '-i', `color=c=${bg}:s=800x800`, '-vf', filter,
    '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', 'pipe:1'];
}

export function makeMaker(run = null) {
  const exec = run || ((args) => new Promise((resolve, reject) => {
    execFile(process.env.FFMPEG_BIN || 'ffmpeg', args,
      { timeout: 30000, maxBuffer: 8 * 1024 * 1024, encoding: 'buffer' },
      (err, stdout) => err ? reject(new Error('maker render failed')) : resolve(stdout));
  }));
  return async (text, style) => {
    const buf = await exec(makerArgs(text, style));
    if (!buf?.length) throw new Error('maker render empty');
    return buf;
  };
}
