# Peace-xmd 🥷🏼

WhatsApp economy & fun bot — Devon's Septorch-floor systems ported standalone:
wallet/bank, daily/weekly/work, rob, shop by category (weapons incl. anime &
big weapons, defence, tools, land), quantity buys with honest cap-fill,
land + rent + tax, military hire/train-all/HQ/clash, slots, math races,
heist, mine/fish/drill, leaderboard, levels. Next-action buttons on replies,
owner stop that sticks, atomic JSON persistence.

## Run

```bash
npm install
PEACE_OWNER=2348xxxxxxxxx@s.whatsapp.net npm start   # scan the QR
# or pairing code instead of QR:
PEACE_PAIRING=2348xxxxxxxxx PEACE_OWNER=2348xxxxxxxxx@s.whatsapp.net npm start
```

Session lives in `.creds/`, economy in `data/peace.json` — back both up,
never commit them. Commands start with `.` (also `!` `/` `#`): send `.help`.

## Test

```bash
npm test   # engine suite, offline, no WhatsApp needed
```

## Where to host

Any always-on box: Termux on a phone, a small VPS, a home machine.
WhatsApp bots must hold a live socket — sleeping/serverless hosts drop
messages. See `SPRITE_ASSESSMENT.md` for why the Hack-mas Sprite runs the
web Devon but not this.

Ported from nomorals-2.0 (Devon). Powered by peacethefirst.
