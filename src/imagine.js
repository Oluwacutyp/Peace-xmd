// .imagine end-to-end: fetch real image bytes through a free ladder and
// reply with the image attached (buffer media rides the interactive
// header). Live bug 2026-12-31: reply carried only a media URL; the
// button decorator added buttons and interactivePayload ignored URL
// media, so users got text+buttons and no image — a text-only success.
// Now: bytes validated by magic, honest error + retry when all fail.
import { readBoundedBody } from './mediaguard.js';
const RUNGS = [
  p => `https://image.pollinations.ai/prompt/${p}?width=1024&height=1024&nologo=true&model=flux&seed=${seed()}`,
  p => `https://image.pollinations.ai/prompt/${p}?width=1024&height=1024&nologo=true&model=turbo&seed=${seed()}`,
  p => `https://image.pollinations.ai/prompt/${p}?width=768&height=768&nologo=true&seed=${seed()}`,
];
const seed = () => Math.floor(Math.random() * 1e9);
export const imagineUrls = prompt => RUNGS.map(f => f(encodeURIComponent(prompt)));

export function imageMime(buf) {
  if (!buf || buf.length < 5000) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50) return 'image/png';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

export async function generateImage(prompt, fetchImpl = fetch) {
  const errors = [];
  for (const url of imagineUrls(prompt)) {
    try {
      const res = await fetchImpl(url, { signal: AbortSignal.timeout(60000) });
      if (!res.ok) { errors.push(`HTTP ${res.status}`); continue; }
      let buf;
      try { buf = await readBoundedBody(res, 16 * 1024 * 1024); }
      catch (e) { errors.push(e.message === 'too-large' ? 'image too large' : e.message); continue; }
      const mime = imageMime(buf);
      if (!mime) { errors.push('not an image'); continue; }
      return { buffer: buf, mimetype: mime };
    } catch (e) { errors.push(e.name === 'TimeoutError' ? 'timeout' : e.message); }
  }
  return { error: errors.join(', ') || 'no rung answered' };
}

export async function imagineReply(ctx) {
  const prompt = String(ctx.arg || '').trim();
  if (!prompt) return { text: '🎨 *Imagine* — describe the image and I will generate it.\n\nExample: `.imagine a galaxy cat in purple armour`\nTry: `.imagine cyberpunk Lagos at night`',
    buttons: [{ label: '🤖 AI menu', id: '.menu ai' }, { label: '🥷 Menu', id: '.menu' }], exactButtons: true };
  const out = await generateImage(prompt, ctx.peace?.fetch || fetch);
  const retry = { label: '🔁 Try again', id: `.imagine ${prompt}`.slice(0, 200) };
  if (out.error) return {
    text: `⚠️ Image generation failed for “${prompt}” (${out.error}).\nNo image was made — tap Try again, or reword the prompt.`,
    buttons: [retry, { label: '🤖 AI menu', id: '.menu ai' }, { label: '🥷 Menu', id: '.menu' }],
    exactButtons: true };
  const caption = `🎨 ${prompt}\n✦ Think Creativity · Think Peace ✦`;
  return { text: caption, exactButtons: true,
    buttons: [{ label: '🎨 New variation', id: retry.id },
      { label: '🤖 AI menu', id: '.menu ai' }, { label: '🥷 Menu', id: '.menu' }],
    media: { type: 'image', buffer: out.buffer, mimetype: out.mimetype, caption } };
}
