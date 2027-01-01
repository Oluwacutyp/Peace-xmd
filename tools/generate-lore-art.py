#!/usr/bin/env python3
"""Bundled lore card art for Peace Galaxy (build-time only).

Deterministically generates assets/cards/lore/<kind>-<id>.jpg for
every sect/path/profession/region/novel/store lore entry, reusing
the item-card renderer (tools/generate-item-art.py). Zero-token,
zero-network at runtime; the bot only reads the bundled JPEGs.
The provider photoreal door (.imagine) stays as the upgrade path.
Run: python3 tools/generate-lore-art.py
"""
import importlib.util, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('itemart', ROOT / 'tools/generate-item-art.py')
art = importlib.util.module_from_spec(spec); spec.loader.exec_module(art)
OUT = ROOT / 'assets/cards/lore'

art.PALETTE.update({
    'sect': ((8, 20, 44), (20, 52, 110), (120, 190, 255)),
    'path': ((24, 6, 36), (64, 18, 92), (210, 140, 255)),
    'prof': ((6, 30, 26), (14, 78, 64), (110, 240, 200)),
    'region': ((30, 18, 4), (88, 54, 14), (255, 200, 110)),
    'novel': ((28, 8, 26), (76, 20, 66), (255, 150, 220)),
    'store': ((32, 24, 4), (92, 70, 14), (255, 220, 120)),
})
EMOJI = {
    'sect-azure': '🗡️', 'sect-lotus': '🪷', 'sect-iron': '🥋', 'sect-shadow': '🌑',
    'sect-thunder': '⚒️', 'sect-flying': '⚔️', 'sect-blood': '🩸', 'sect-wanderer': '🍃',
    'path-cultivator': '🧘', 'path-swordsman': '🗡️', 'path-vampire': '🧛',
    'path-werewolf': '🐺', 'path-dragon': '🐉', 'path-warlock': '🔮',
    'path-healer': '🪷', 'path-merchant': '💰', 'path-assassin': '🌑', 'path-beastmaster': '🐾',
    'prof-healer': '💊', 'prof-scholar': '📚', 'prof-merchant': '💰', 'prof-assassin': '🥷',
    'prof-blacksmith': '⚒️', 'prof-alchemist': '⚗️', 'prof-arraymaster': '🔯',
    'prof-beastmaster': '🐾', 'prof-talisman': '🧧', 'prof-chef': '🍜',
    'prof-miner': '⛏️', 'prof-herbalist': '🌿',
    'region-qinghe': '🏞️', 'region-bamboo': '🎋', 'region-kaifeng': '🏯',
    'region-desert': '🏜️', 'region-ghost': '👻', 'region-abyss': '🕳️',
    'store-goldenpill': '💊', 'store-spiritblade': '🗡️', 'store-jadeslip': '📗',
}
NOVEL_EMOJI = '📖'

def lore_block(src, block):
    body = src.split(f'export const {block} = {{', 1)[1].split('\n};', 1)[0]
    return {m.group(1): m.group(2).replace("\\'", "'")
            for m in re.finditer(r"(\w+): \['((?:[^'\\]|\\.)*)',", body)}

def entries():
    j = (ROOT / 'src/jianghu.js').read_text()
    sect_names = dict(re.findall(r"(\w+):\s*\{ name:'([^']+)'",
                      j.split('export const SECTS = {',1)[1].split('\n};',1)[0]))
    region_names = dict(re.findall(r"(\w+):\s*\{ name:'([^']+)'",
                      j.split('export const REGIONS = {',1)[1].split('\n};',1)[0]))
    path_names = {k: re.sub(r'^[^A-Za-z]+', '', v).split(' —')[0]
                  for k, v in re.findall(r"(\w+):'([^']+)'",
                      j.split('export const PATHS = {',1)[1].split('\n};',1)[0])}
    out = []
    for kind, block, names in [('sect','SECT_LORE',sect_names), ('path','PATH_LORE',path_names),
                               ('prof','PROF_LORE',{}), ('region','REGION_LORE',region_names)]:
        for i, lore in lore_block(j, block).items():
            out.append((kind, i, names.get(i, i.title()), lore))
    n1 = (ROOT / 'src/novelgaps.js').read_text()
    store_names = dict(re.findall(r"(\w+): \['([^']+)', \d+\]",
                      n1.split('const STORE = {',1)[1].split('\n};',1)[0]))
    for i, lore in lore_block(n1, 'NOVEL_LORE').items():
        out.append(('novel', i, i.title(), lore))
    for i, lore in lore_block(n1, 'STORE_LORE').items():
        out.append(('store', i, store_names[i], lore))
    n2 = (ROOT / 'src/novelgaps2.js').read_text()
    for i, lore in lore_block(n2, 'NOVEL2_LORE').items():
        out.append(('novel', i, i.title(), lore))
    return out

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0; rows = entries()
    for kind, i, name, lore in rows:
        key = f'{kind}-{i}'
        art.EMOJI[key] = EMOJI.get(key, NOVEL_EMOJI)
        img = art.card(key, name, kind, lore)
        path = OUT / f'{key}.jpg'
        img.save(path, 'JPEG', quality=76, optimize=True)
        total += path.stat().st_size
        print(key, path.stat().st_size)
    print(f'{len(rows)} cards, {total} bytes total')

if __name__ == '__main__':
    main()
