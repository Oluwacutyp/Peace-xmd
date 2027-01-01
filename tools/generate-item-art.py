#!/usr/bin/env python3
"""Bundled per-item card art for Peace Galaxy (build-time only).

Deterministically generates assets/cards/items/<id>.jpg for every
ITEM_LORE / UNIT_LORE entry in src/engine.js: own palette, seeded
galaxy scene, own glyph, name, category and lore line. Zero-token,
zero-network at runtime; the bot only reads the bundled JPEGs.
The provider photoreal door (.imagine) stays as the upgrade path.

Requires Pillow + DejaVu/Noto fonts on the build machine only.
Run: python3 tools/generate-item-art.py
"""
import hashlib, pathlib, random, re, textwrap
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
ENGINE = (ROOT / 'src/engine.js').read_text()
OUT = ROOT / 'assets/cards/items'
W, H = 1024, 640

EMOJI = {
    'pistol': '🔫', 'rifle': '🎯', 'odm': '⚔️', 'nichirin': '🗡️',
    'shadow': '🌑', 'vibranium': '🛡️', 'plasma': '🔮', 'sarmat': '🚀',
    'tsar': '💥', 'vest': '🦺', 'bunker': '🏰', 'insurance': '📜',
    'nukeshield': '🌐', 'pickaxe': '⛏️', 'rod': '🎣', 'drill': '🛢️',
    'ammo': '🧨', 'yaba': '🏙️', 'ikeja': '🏢', 'vi': '🌊',
    'banana': '🍌', 'camry': '🚗', 'benz': '⭐', 'range': '🏔️',
    'g63': '🖤', 'rolls': '👑', 'bugatti': '🏎️', 'bodyguard': '🕴️',
    'militant': '🎖️', 'pmc': '🪖', 'safecracker': '🔓',
    'mechpilot': '🤖', 'assassin': '🥷',
}
# category -> (top, bottom, accent)
PALETTE = {
    'weapons': ((26, 8, 18), (74, 14, 32), (255, 92, 92)),
    'defence': ((6, 26, 30), (10, 64, 70), (64, 224, 208)),
    'tools': ((30, 20, 6), (84, 52, 10), (255, 183, 77)),
    'land': ((8, 30, 16), (16, 78, 44), (105, 240, 150)),
    'cars': ((22, 10, 44), (62, 24, 96), (255, 213, 79)),
    'units': ((10, 14, 40), (34, 30, 92), (138, 180, 255)),
}


def parse():
    lore = {}
    for block in ('ITEM_LORE', 'UNIT_LORE'):
        body = ENGINE.split(f'export const {block} = {{', 1)[1].split('\n};', 1)[0]
        for m in re.finditer(r"(\w+): \['((?:[^'\\]|\\.)*)',", body):
            lore[m.group(1)] = m.group(2).replace("\\'", "'").replace('\\u2019', '’')
    names, cats = {}, {}
    shop = ENGINE.split('export const SHOP = {', 1)[1].split('\n};', 1)[0]
    cat = None
    for line in shop.splitlines():
        cm = re.match(r'\s{2}(\w+): \[', line)
        if cm: cat = cm.group(1)
        im = re.search(r"id: '(\w+)', name: '([^']+)'", line)
        if im: names[im.group(1)] = im.group(2); cats[im.group(1)] = cat
    cars = ENGINE.split('export const CARS=[', 1)[1].split('];', 1)[0]
    for m in re.finditer(r"\{id:'(\w+)',name:'([^']+)'", cars):
        names[m.group(1)] = m.group(2); cats[m.group(1)] = 'cars'
    units = ENGINE.split('export const UNITS = {', 1)[1].split('\n};', 1)[0]
    for m in re.finditer(r"(\w+): \{ name: '([^']+)'", units):
        names[m.group(1)] = m.group(2); cats[m.group(1)] = 'units'
    assert set(lore) == set(names) == set(EMOJI), (set(lore) ^ set(names), set(lore) ^ set(EMOJI))
    return lore, names, cats


def font(path, size):
    return ImageFont.truetype(path, size)


BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
SANS = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
EMOJI_FONT = '/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf'


def clean_name(name):
    return re.sub(r'[^\x00-\x7F]+', '', name).strip(' ()') or name


def card(item_id, name, cat, lore):
    seed = int(hashlib.sha256(item_id.encode()).hexdigest()[:8], 16)
    rng = random.Random(seed)
    top, bottom, accent = PALETTE[cat]
    img = Image.new('RGB', (W, H))
    px = img.load()
    for y in range(H):
        t = y / H
        row = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
        for x in range(0, W, 4):
            for dx in range(4):
                px[x + dx, y] = row
    # nebula blobs
    neb = Image.new('RGB', (W, H), (0, 0, 0))
    nd = ImageDraw.Draw(neb)
    for _ in range(7):
        cx, cy, r = rng.randint(0, W), rng.randint(0, H - 160), rng.randint(90, 260)
        col = tuple(int(accent[i] * rng.uniform(0.10, 0.30)) for i in range(3))
        nd.ellipse([cx - r, cy - r // 2, cx + r, cy + r // 2], fill=col)
    img = Image.blend(img, Image.blend(img, neb, 0.55).filter(ImageFilter.GaussianBlur(60)), 0.8)
    d = ImageDraw.Draw(img, 'RGBA')
    for _ in range(220):  # stars
        x, y, r = rng.randint(0, W), rng.randint(0, H - 140), rng.choice([1, 1, 1, 2, 3])
        d.ellipse([x, y, x + r, y + r], fill=(255, 255, 255, rng.randint(90, 255)))
    # ringed planet, seeded corner
    px_, py_, pr = rng.randint(880, 940), rng.randint(64, 96), rng.randint(38, 52)
    d.ellipse([px_ - pr, py_ - pr, px_ + pr, py_ + pr], fill=accent + (235,))
    d.ellipse([px_ - pr, py_ - pr, px_ + pr, py_ + pr], outline=(255, 255, 255, 160), width=3)
    d.arc([px_ - pr * 1.9, py_ - pr * 0.55, px_ + pr * 1.9, py_ + pr * 0.55],
          start=15, end=165, fill=(255, 255, 255, 200), width=5)
    # skyline silhouette
    base = H - 118
    x = 0
    while x < W:
        bw, bh = rng.randint(38, 96), rng.randint(40, 150)
        d.rectangle([x, base - bh, x + bw, H], fill=(4, 6, 16, 235))
        for _ in range(bh // 22):
            wx, wy = x + rng.randint(6, max(7, bw - 12)), base - rng.randint(14, bh - 8)
            d.rectangle([wx, wy, wx + 5, wy + 7], fill=accent + (200,))
        x += bw + rng.randint(2, 14)
    d.rectangle([0, H - 80, W, H], fill=(3, 4, 12, 255))
    d.line([0, H - 80, W, H - 80], fill=accent + (255,), width=3)
    # glyph medallion
    cx, cy, r = 205, 255, 138
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse([cx - r - 26, cy - r - 26, cx + r + 26, cy + r + 26],
                                 fill=accent + (90,))
    img.paste(Image.alpha_composite(img.convert('RGBA'),
              glow.filter(ImageFilter.GaussianBlur(34))).convert('RGB'), (0, 0))
    d = ImageDraw.Draw(img, 'RGBA')
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(8, 10, 26, 225),
              outline=accent + (255,), width=6)
    glyph = Image.new('RGBA', (160, 160), (0, 0, 0, 0))
    ImageDraw.Draw(glyph).text((80, 80), EMOJI[item_id],
                               font=font(EMOJI_FONT, 109), embedded_color=True, anchor='mm')
    glyph = glyph.resize((210, 210), Image.LANCZOS)
    img.paste(glyph, (cx - 105, cy - 105), glyph)
    d = ImageDraw.Draw(img, 'RGBA')
    # text block
    tx = 400
    chip = cat.upper()
    cf = font(BOLD, 30)
    cw = d.textlength(chip, font=cf) + 44
    d.rounded_rectangle([tx, 96, tx + cw, 148], 26, fill=accent + (255,))
    d.text((tx + 22, 106), chip, font=cf, fill=(10, 10, 22))
    title = clean_name(name)
    size = 74
    while d.textlength(title, font=font(BOLD, size)) > W - tx - 210 and size > 40:
        size -= 4
    d.text((tx, 168), title, font=font(BOLD, size), fill=(255, 255, 255))
    d.line([tx, 168 + size + 26, tx + 180, 168 + size + 26], fill=accent + (255,), width=6)
    ly = 168 + size + 52
    for line in textwrap.wrap(lore, width=32)[:4]:
        d.text((tx, ly), line, font=font(SANS, 35), fill=(226, 232, 255))
        ly += 47
    d.text((48, H - 64), 'PEACE GALAXY', font=font(BOLD, 34), fill=(255, 255, 255))
    foot = 'bundled card art · zero-token'
    d.text((W - 48 - d.textlength(foot, font=font(SANS, 28)), H - 60),
           foot, font=font(SANS, 28), fill=accent + (255,))
    return img


def main():
    lore, names, cats = parse()
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for item_id in sorted(lore):
        img = card(item_id, names[item_id], cats[item_id], lore[item_id])
        path = OUT / f'{item_id}.jpg'
        img.save(path, 'JPEG', quality=76, optimize=True)
        total += path.stat().st_size
        print(item_id, path.stat().st_size)
    print(f'{len(lore)} cards, {total} bytes total')


if __name__ == '__main__':
    main()
