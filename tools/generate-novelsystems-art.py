#!/usr/bin/env python3
"""Bundled novelsystems family card art for Peace Galaxy (build-time).

The 3,049 novelsystems commands (2,835 generated delegating + 214
hand-written) carried no image — only the provider .imagine door.
Per-command JPEGs would add ~190MB, impossible on the 256MB host,
so commands map deterministically to their own family hall: the 18
generated roots (forgery/dissent/lock/…/buyback, ~158 commands
each) plus 21 hand-written themes (sect/pet/pill/guild/heir/…).
Each family ships its own bundled card (own palette/glyph/name/
lore); the reply caption carries the command's own title/story.
Runtime mapping lives in src/novelsystems.js (novelCardFile) and
must list the same family ids. Zero-token, zero-network at
runtime; the 🎨 photoreal provider door stays as upgrade path.
Run: python3 tools/generate-novelsystems-art.py
"""
import importlib.util, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location(
    'itemart', ROOT / 'tools/generate-item-art.py')
art = importlib.util.module_from_spec(spec); spec.loader.exec_module(art)
OUT = ROOT / 'assets/cards/novelsystems'

# id -> (emoji, palette(top, bottom, accent), lore line)
FAMILIES = {
    'forgery': ('🏺', ((30, 18, 6), (84, 52, 14), (255, 190, 90)),
        'Provenance is weighed here; every forged mark meets its ledger.'),
    'dissent': ('⚖️', ((10, 16, 38), (28, 44, 96), (140, 180, 255)),
        'Dissenting opinions are entered in full — the chain remembers.'),
    'lock': ('🔐', ((16, 10, 34), (44, 28, 92), (180, 150, 255)),
        'Locks upon locks; only the patient holder turns the last key.'),
    'forfeit': ('🏳️', ((34, 12, 12), (92, 32, 28), (255, 150, 120)),
        'What is forfeited here endows the next name in the register.'),
    'reprieve': ('🕊️', ((8, 30, 30), (18, 80, 76), (120, 240, 220)),
        'A reprieve is mercy with paperwork — sealed, witnessed, kept.'),
    'royalty': ('👑', ((32, 24, 4), (92, 70, 14), (255, 220, 120)),
        'Royalties flow to the patient; the crown audits every stone.'),
    'reunion': ('🤝', ((8, 28, 18), (20, 78, 48), (120, 240, 170)),
        'Split lines reunite here, and the syndicate drinks to it.'),
    'resonance': ('🔔', ((24, 8, 36), (64, 22, 92), (215, 150, 255)),
        'The hall bell answers every yield with a deeper resonance.'),
    'sunset': ('🌇', ((36, 14, 8), (96, 40, 20), (255, 170, 100)),
        'At sunset the heir-war pauses and the panels read the day.'),
    'claim': ('📜', ((28, 20, 8), (78, 58, 20), (245, 215, 150)),
        'Every claim is written twice: once in ink, once in stones.'),
    'ultimate': ('☠️', ((14, 6, 20), (40, 16, 58), (200, 120, 255)),
        'Ultimate combos are drafted under a skull-marked banner.'),
    'endowment': ('🏛️', ((10, 24, 34), (26, 62, 88), (130, 210, 255)),
        'Endowments outlive regents; the pillars keep the accounts.'),
    'release': ('🗝️', ((6, 30, 24), (14, 78, 62), (110, 240, 200)),
        'Release is granted in writing, and the dowry ledger closes.'),
    'graduation': ('🎓', ((12, 20, 44), (32, 52, 110), (150, 200, 255)),
        'Lineage schools graduate their masters under lantern light.'),
    'dividend': ('💎', ((8, 26, 36), (18, 70, 96), (110, 225, 255)),
        'Dividends sparkle where the syndicate pools its stones.'),
    'yield': ('🌾', ((24, 28, 6), (64, 76, 16), (215, 245, 130)),
        'Yields are harvested by those who underwrote the season.'),
    'panel': ('🪨', ((20, 20, 26), (52, 54, 70), (200, 210, 235)),
        'The panel sits in stone silence until the precedent is read.'),
    'buyback': ('🔨', ((30, 14, 6), (84, 40, 16), (255, 175, 105)),
        'The buyback gavel falls and the pool returns to its maker.'),
    'sect': ('🏯', ((8, 20, 44), (20, 52, 110), (120, 190, 255)),
        'Sect gates open for disciples who pass the three trials.'),
    'mission': ('🗺️', ((26, 20, 6), (72, 58, 16), (245, 205, 110)),
        'The mission hall posts its escrows where all can read them.'),
    'enlighten': ('🧘', ((20, 10, 38), (54, 28, 96), (195, 165, 255)),
        'Sit before the tablet; comprehension is its own breakthrough.'),
    'fame': ('🏆', ((34, 26, 6), (94, 72, 16), (255, 225, 130)),
        'Fame, bond and titles climb three ladders at once.'),
    'hunger': ('🍖', ((36, 16, 8), (96, 44, 20), (255, 180, 115)),
        'Hunger is the oldest upkeep; meat settles the account.'),
    'moon': ('🌙', ((10, 12, 40), (28, 34, 100), (170, 190, 255)),
        'The full moon calls every transformation by name.'),
    'vault': ('📚', ((18, 12, 34), (48, 34, 88), (185, 160, 255)),
        'A thousand locked skills wait for a protector to earn them.'),
    'blood': ('🩸', ((36, 6, 14), (96, 16, 34), (255, 110, 140)),
        'Unique donors are remembered in the blood ledger forever.'),
    'qi': ('🌀', ((6, 28, 32), (14, 74, 84), (105, 235, 235)),
        'Qi circulates, infuses, projects — the stages never lie.'),
    'pack': ('🐺', ((16, 18, 30), (42, 48, 82), (175, 195, 255)),
        'Five pack rules, supernaturally enforced, bond marks kept.'),
    'pet': ('🐾', ((10, 30, 20), (24, 82, 54), (135, 245, 185)),
        'From first adoption to origin beast, the lineage is tended.'),
    'pill': ('💊', ((8, 32, 26), (18, 84, 68), (125, 245, 210)),
        'Graded pills, Mortal to Saint, purity weighed to the grain.'),
    'guild': ('🛡️', ((22, 16, 8), (62, 46, 20), (240, 200, 130)),
        'Guild tags lag real power; the sash tells the truth.'),
    'heir': ('🧬', ((28, 8, 28), (76, 22, 72), (255, 155, 225)),
        'Heirs contest succession while past lives keep receipts.'),
    'regent': ('⚜️', ((26, 22, 8), (72, 62, 20), (250, 220, 145)),
        'Regents audit, decree and answer to the citizen ledger.'),
    'stable': ('🐴', ((28, 18, 8), (78, 52, 22), (250, 200, 135)),
        'Mounts race, households rank, and the stable keeps score.'),
    'patent': ('🧪', ((8, 30, 30), (18, 80, 78), (120, 240, 225)),
        'Patents, vaccines and royalties — brewed under seal.'),
    'hunter': ('🎯', ((30, 12, 10), (84, 34, 26), (255, 160, 130)),
        'Bounty hunters underwrite their bonds at the guild hall.'),
    'treaty': ('🕊️', ((12, 26, 30), (30, 70, 82), (150, 230, 245)),
        'Treaties are ratified, sunsetted and enforced in the open.'),
    'regalia': ('💠', ((14, 18, 42), (38, 50, 112), (160, 205, 255)),
        'Coronation regalia carries its provenance in every gem.'),
    'jianghu': ('🌌', ((16, 8, 36), (46, 24, 92), (200, 160, 255)),
        'The jianghu remembers every hand that touched the ledger.'),
}

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for fam, (emoji, palette, lore) in FAMILIES.items():
        art.PALETTE[fam] = palette
        art.EMOJI[fam] = emoji
        img = art.card(fam, f'{fam.title()} Hall', fam, lore)
        path = OUT / f'{fam}.jpg'
        img.save(path, 'JPEG', quality=76, optimize=True)
        total += path.stat().st_size
        print(fam, path.stat().st_size)
    print(f'{len(FAMILIES)} cards, {total} bytes total')

if __name__ == '__main__':
    main()
