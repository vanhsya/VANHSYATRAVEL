#!/usr/bin/env bash
# One-shot deploy for Vanhsya (Option D: backend on Railway + Vite frontend on Vercel).
#
# You only provide tokens once (they are secrets only you can authorize):
#   export VERCEL_TOKEN=...        # vercel.com/account/tokens
#   export RAILWAY_TOKEN=...       # railway.com/account/tokens
#   export GEMINI_API_KEY=...      # your Gemini key (powers the voice)
#
# Then run:  bash scripts/deploy.sh
#
# It will: deploy the backend (Dockerfile) to Railway, read its public URL,
# set VITE_API_BASE_URL in Vercel, and redeploy the frontend so voice works.
set -euo pipefail

: "${VERCEL_TOKEN:?set VERCEL_TOKEN}"
: "${RAILWAY_TOKEN:?set RAILWAY_TOKEN}"
: "${GEMINI_API_KEY:?set GEMINI_API_KEY}"

say(){ printf "\n\033[1;36m==> %s\033[0m\n" "$*"; }
need(){ command -v "$1" >/dev/null || { echo "Missing CLI: $1"; exit 1; }; }

need vercel
need railway
need node

say "1/4 Linking/creating Railway project (backend)"
export RAILWAY_TOKEN
railway up --ci --detach || railway up --detach
# Ensure a public HTTPS domain exists for the service
railway domain >/dev/null 2>&1 || true
BACKEND_URL="$(railway domain 2>/dev/null | grep -oE 'https://[^ ]+' | head -1 || true)"
if [ -z "${BACKEND_URL}" ]; then
  echo "Could not auto-read Railway domain. Open railway.app, copy the service URL," >&2
  echo "then re-run with:  BACKEND_URL=https://xxx.up.railway.app bash scripts/deploy.sh" >&2
  exit 1
fi
BACKEND_URL="${BACKEND_URL%/}"
say "Backend live at: ${BACKEND_URL}"

say "2/4 Waiting for backend health"
for i in $(seq 1 30); do
  code="$(curl -s -o /dev/null -w '%{http_code}' "${BACKEND_URL}/api/health" || true)"
  [ "$code" = "200" ] && break
  sleep 4
done
[ "$code" = "200" ] || { echo "Backend health did not turn 200 (last: $code). Check Railway logs." >&2; exit 1; }

say "3/4 Setting VITE_API_BASE_URL in Vercel"
printf '%s' "$BACKEND_URL" | vercel env add VITE_API_BASE_URL production --token "$VERCEL_TOKEN" --force >/dev/null
printf '%s' "$BACKEND_URL" | vercel env add VITE_API_BASE_URL preview   --token "$VERCEL_TOKEN" --force >/dev/null || true

say "4/4 Redeploying Vercel frontend"
vercel deploy --prod --yes --token "$VERCEL_TOKEN"

say "Done. Voice/concierge now target ${BACKEND_URL}"
echo "Open your Vercel URL and test Vanhsya Travels X."