# Can the Hack-mas Sprite run full Devon? (2026-12-28)

Measured on devon-canary: 8 vCPU, 8 GB RAM, 99 GB disk, Python 3.14,
Node 26, Go 1.27. Hardware is NOT the blocker — nomorals-2.0 (~495 MB tree,
8k Python files, Baileys bridge) fits easily.

The blockers are shape, not size:

1. **Sleep.** Sprites pause when idle and bill only while awake; that is
   their whole point. WhatsApp (Baileys) needs a socket held open 24/7 —
   a sleeping Sprite disconnects, misses/delays messages, and risks the
   session. Keep-awake holds exist but turn a cheap sleeping agent into
   an always-on VM bill (metered CPU+RAM+hot storage; roughly tens of
   dollars/month at Devon load) on an account with $1 starter credit and
   no payment method.
2. **Session safety.** The Sprite URL is public for judging; putting the
   owner's real WhatsApp session + full Devon credentials on a public
   demo box breaks the personal-surface live gate.
3. **One region, demo account.** Virginia-only, Fly account is the
   Hack-mas entry — production Devon shouldn't live or die by it.

Verdict: Sprite = web Devon (Hack-mas) ✅. Full Devon + WhatsApp = an
always-on home (phone Termux / VPS). Peace-xmd is that WhatsApp side,
standalone, ready for either.
