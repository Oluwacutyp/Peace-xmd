# Peace-xmd on Fly.io — assessment & deploy

## Can Fly.io deploy it? Yes — Machines, not Sprites

Sprites pause when idle (billing model) → WhatsApp socket drops.
Fly **Machines** with `auto_stop_machines = "off"` + `min_machines_running = 1`
stay always-on and hold the socket 24/7. That is the correct Fly shape.

## Cost (list prices, iad = cheapest region)

| Item | Price |
|---|---|
| shared-cpu-1x, 512MB, always-on | $3.69/mo |
| Volume 1GB (creds + economy, survives redeploys) | $0.15/mo |
| Egress | $0.02/GB (media downloads) |
| **Total baseline** | **≈ $3.84/mo** |

Account state checked 2026-12-28: org `personal`, no apps yet, $1 Hack-mas
credit, no payment method. **$1 covers ~8 days.** After that Fly needs a
payment method or the Machine stops. Do not deploy until the owner approves
spend beyond the credit (or adds a card). 256MB ($2.19/mo) is too tight for
Baileys + yt-dlp + ffmpeg; 512MB is the honest floor.

## Deploy (owner-approved spend only)

```bash
flyctl apps create peace-xmd --org personal
flyctl volumes create peace_data --app peace-xmd --region iad --size 1
flyctl secrets set --app peace-xmd \
  PEACE_OWNER=2348xxxxxxxxx@s.whatsapp.net \
  PEACE_PAIRING=2348xxxxxxxxx          # pairing code in logs, no QR scan
# optional: GROQ_API_KEY=...           # lights .ai
flyctl deploy --app peace-xmd
flyctl logs --app peace-xmd            # read pairing code, enter on phone
curl https://peace-xmd.fly.dev/healthz # {"ok":true,"connected":true,...}
```

Or `./scripts/fly-deploy.sh` — refuses to run without `CONFIRM_SPEND=1`.

## Notes

- Session creds + economy live on the volume (`/data`), never in the image.
- `.restart` exits the process; Fly restarts the Machine, session survives.
- One Machine only: two instances on one WhatsApp session fight. Do not scale >1.
- WhatsApp automation can flag numbers — use a dedicated number, not a main SIM.
