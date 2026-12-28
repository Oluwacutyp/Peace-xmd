#!/usr/bin/env bash
# Peace-xmd Fly deploy — spends real money (~$3.84/mo). Guarded.
set -euo pipefail
if [ "${CONFIRM_SPEND:-}" != "1" ]; then
  echo "Refusing: this creates an always-on Machine (~\$3.84/mo, \$1 credit covers ~8 days)."
  echo "Owner must approve spend beyond credit, then: CONFIRM_SPEND=1 PEACE_OWNER=234...@s.whatsapp.net PEACE_PAIRING=234... $0"
  exit 1
fi
: "${PEACE_OWNER:?set PEACE_OWNER=<jid>}"
FLY="${FLYCTL:-flyctl}"
$FLY apps create peace-xmd --org personal 2>/dev/null || true
$FLY volumes list --app peace-xmd | grep -q peace_data || \
  $FLY volumes create peace_data --app peace-xmd --region iad --size 1 --yes
$FLY secrets set --app peace-xmd PEACE_OWNER="$PEACE_OWNER" \
  ${PEACE_PAIRING:+PEACE_PAIRING="$PEACE_PAIRING"} ${GROQ_API_KEY:+GROQ_API_KEY="$GROQ_API_KEY"}
$FLY deploy --app peace-xmd
echo "Pairing code / QR:  $FLY logs --app peace-xmd"
echo "Health:             curl https://peace-xmd.fly.dev/healthz"
