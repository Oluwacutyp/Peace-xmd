// Lazy novel registry: metadata from the generated manifest, the real
// 5.6MB novelsystems module dynamic-imported on first novel command.
import { NOVEL_MANIFEST } from './novelmanifest.js';

let loaded = null;
export function loadNovel() {
  return loaded ??= import('./novelsystems.js');
}
export const novelLoaded = () => loaded !== null;
let byName = null;
export async function novelCommand(name) {
  const m = await loadNovel();
  byName ??= new Map(m.NOVEL_COMMANDS.map(c => [c.name, c]));
  return byName.get(name);
}
export const NOVEL_LAZY_COMMANDS = NOVEL_MANIFEST.split('\n').filter(Boolean)
  .map(line => {
    const [name, desc, aliases] = line.split('\t');
    return { name, category: 'jianghu', desc, usage: `.${name}`,
      aliases: aliases ? aliases.split(',') : [],
      ownerOnly: false, groupOnly: false, adminOnly: false,
      run: async ctx => (await novelCommand(name)).run(ctx) };
  });
